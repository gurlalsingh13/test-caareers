// One Class 9-10 career package → the map the goal renderer draws.
//
// A package is generated per career, so the shape is not perfectly uniform, and
// this module is where the differences stop:
//
//   front chain   — some files list it at the route level as `chain` (the
//                   engineering umbrella), others mark those edges `common` in
//                   the graph (the doctor). Both describe the same thing: the
//                   steps every road shares before it forks.
//   micro-path    — nested under the career id in one file, flat in the other.
//   combinations  — only the doctor file carries four of them on its choice
//                   node; a package without them gets no fan, because nothing
//                   was written to fan out.
//
// What comes back is the object the renderer already knows: `nodes`, `chains`,
// `pathways`, `roads`, `destination`, `labels`, `microPath`.
import { subjectNames } from '../../lib/subjectFilter.js'

// Mirrors careerKeyOf in services/microPath.js. Copied rather than imported:
// that module pulls in the API client, and a data file must not.
const careerKeyOf = (title) => String(title ?? '').replace(/\s+/g, ' ').trim().toLowerCase()

// Generated data names some subjects with codes this catalogue does not use.
// The fix lives at the door, not in the file.
const CODE_FIXES = { SUB_PHYSICAL_EDUCATION: 'SUB_PE' }
export const subjectCode = (code) => CODE_FIXES[code] ?? code
export const subjectNamesFor = (codes) => subjectNames((codes ?? []).map(subjectCode))

const copyNode = (node) => ({
  title: node.title,
  icon: node.icon,
  why: node.why,
  tryThis: node.tryThis,
  develops: node.develops ?? [],
  time: node.time ?? '',
  cost: node.cost ?? '',
  stage: node.stage ?? '',
  resources: node.resources ?? [],
})

// A legend chip needs a short name that tells two roads apart. The file offers
// several: what the student becomes ("… → Doctor"), the exam that opens the road
// ("JEE Advanced"), the degree, the id. The reading with the fewest repeated
// names wins; whatever still repeats is split by the next reading that separates
// it. Seven engineering roads all end in "Software Engineer", so there the exam
// names them, while the doctor's three roads end in three different professions.
const arrowTail = (title) => {
  const tail = title.split('→').pop().trim()
  return tail === title ? '' : tail
}

const dashHead = (title) => (title.includes('—') ? title.split('—')[0].trim() : '')

const chipName = (name) => {
  // A degree string sometimes carries an explanatory clause ("Chartered
  // Accountancy (ICAI) — equivalence for UPSC to be verified") or a whole compound
  // path ("Bachelor's degree + State service + promotion/induction"). A legend
  // chip is a label, not a sentence: keep the head, drop the aside, and let a long
  // compound be named by the part that tells it apart from the other roads.
  let trimmed = name.split(' — ')[0].trim()
  trimmed = trimmed.replace(/\s*\([^()]*\)\s*$/, '').trim()
  if (trimmed.length > 30 && trimmed.includes(' + ')) trimmed = trimmed.split(' + ').pop().trim()
  return trimmed.length > 2 ? trimmed : name
}

const legendNames = (pathways) => {
  const candidates = [
    pathways.map((route) => arrowTail(String(route.title ?? ''))),
    pathways.map((route) => String(route.exam ?? '').trim()),
    pathways.map((route) => dashHead(String(route.title ?? ''))),
    pathways.map((route) => String(route.degree ?? '').trim()),
    pathways.map((route) => String(route.id ?? '').split('-').pop()),
  ]
  const byId = candidates[candidates.length - 1]
  const usable = candidates.filter((names) => names.every(Boolean))
  if (!usable.length) return pathways.map((route) => String(route.id))

  // The id suffix always separates the roads, but "pvt" tells a student nothing.
  // It is the last resort, never the name a road is given while a real one fits.
  const readable = usable.filter((names) => names !== byId)
  const pool = readable.length ? readable : usable
  const repeated = (names) => names.length - new Set(names).size
  const primary = pool.reduce((best, names) => (repeated(names) < repeated(best) ? names : best))
  const names = primary.slice()

  const groups = new Map()
  names.forEach((name, index) => groups.set(name, [...(groups.get(name) ?? []), index]))
  for (const indexes of groups.values()) {
    if (indexes.length < 2) continue
    for (const alternative of usable) {
      if (alternative === primary) continue
      const values = indexes.map((index) => alternative[index])
      if (new Set(values).size === values.length) {
        indexes.forEach((index, i) => {
          names[index] = values[i]
        })
        break
      }
    }
  }

  const seen = new Set()
  return names.map((name, index) => {
    let chip = chipName(name)
    while (seen.has(chip)) chip = `${chip} · ${String(pathways[index].id).split('-').pop()}`
    seen.add(chip)
    return chip
  })
}

/** The pathway-map style: one forward line that splits only where the data forks. */
export const CLASS910_GOAL_STYLE = {
  id: 'pathway',
  pathwayLabel: 'Route',
  pathwayLabelPlural: 'Routes',
  stages: null,
  minPathways: 2,
  maxPathways: 12,
  exactSteps: null,
  // Where a package fans one decision out and rejoins it, the road that names
  // its next step straight after the choice card must not draw a line over the
  // fan or open the landing card early.
  skipColumnLeap: true,
  // Seven combinations share one column. Clamping each card to ±550 on its own
  // stacked three of them on the same row; the column is squeezed as a whole.
  fitColumns: true,
}

export const CLASS9_CARD = (prefix) => ({
  title: 'Currently in Class 9',
  icon: '🚪',
  why: 'Class 9 is where your choices are made, not where you are examined: the languages, the vocational subject and the optional subject you pick carry into Class 10, while Mathematics, Science and Social Science stay compulsory in both. Class 10 is the board year.',
  tryThis:
    'Fix your three languages, your vocational subject and your optional subject now — and keep the subjects the route below needs strong by Class 11.',
  time: 'Current academic year',
  cost: 'Free',
  stage: 'start',
  resources: [],
  id: `${prefix}-class9`,
})

export function buildCareerPath({ json, key }) {
  const record = json[key]
  if (!record?.pathway) throw new Error(`Class 9-10 package "${key}" has no pathway`)

  const pathway = record.pathway
  const careerId = pathway.careerId
  const micro = record.microPath?.[careerId] ?? record.microPath ?? {}

  // ── the steps every road shares
  const edges = pathway.graph.edges
  const commonNext = new Map(edges.filter((e) => e.pathway === 'common').map((e) => [e.from, e.to]))
  const frontFromEdges = () => {
    const list = [pathway.graph.start]
    for (let id = commonNext.get(pathway.graph.start); id; id = commonNext.get(id)) list.push(id)
    return list
  }
  const front = Array.isArray(pathway.chain) && pathway.chain.length ? pathway.chain : frontFromEdges()

  // Some packages write the Class 9 year into the front themselves ("Build Class
  // IX–X foundations"); others start at Class 10 and leave that year to the map.
  const walksClass9 = front.some((id) => {
    const node = pathway.graph.nodes.find((item) => item.id === id)
    return /class[-_]?9|class[-_]?ix\b/i.test(id) || /Class 9|Class IX\b/i.test(String(node?.title ?? ''))
  })

  // ── the combinations a choice card offers, when the file lists any
  const choiceNode = pathway.graph.nodes.find(
    (node) => node.stage === 'subject-choice' || node.stage === 'subject-selection',
  )
  const combinations = choiceNode?.subjectCombinations ?? []
  const letterOf = (combo, index) =>
    String(combo.label ?? '').match(/Route\s+([A-Z])\b/)?.[1]?.toLowerCase() ?? String.fromCharCode(97 + index)

  // A combination does not always name a compulsory trio: the BCA roads drop
  // Physics, and the file leaves `essential` empty rather than inventing one.
  const subjectLine = (combo) => {
    const parts = [`Take ${(combo.subjects ?? []).join(' + ')}`]
    if (combo.essential?.length) parts.push(`essential ${combo.essential.join(', ')}`)
    if (combo.optional?.length) parts.push(`optional ${combo.optional.join(', ')}`)
    return parts.join(' — ')
  }

  const combinationsAsTryThis = combinations.length
    ? combinations
        .map((combo) => `${combo.label}: ${subjectLine(combo)}. ${combo.reason}`)
        .join('\n\n')
    : null

  const roadNames = legendNames(pathway.pathways)
  const roadTitle = new Map(pathway.pathways.map((route, index) => [route.id, roadNames[index]]))

  const combinationNodes = Object.fromEntries(
    combinations.map((combo, index) => [
      `${careerId}-combo-${letterOf(combo, index)}`,
      {
        title: combo.label,
        icon: choiceNode?.icon ?? '🧪',
        why: [combo.reason, combo.restrictions].filter(Boolean).join('\n\n'),
        tryThis: [
          `${subjectLine(combo)}.`,
          combo.supportsRoutes?.length
            ? `Keeps open: ${combo.supportsRoutes.map((id) => roadTitle.get(id) ?? id).join(', ')}.`
            : '',
          combo.verification || 'Confirm the school offers them together.',
        ]
          .filter(Boolean)
          .join(' '),
        develops: combo.subjects ?? [],
        time: choiceNode?.time ?? '',
        cost: choiceNode?.cost ?? '',
        stage: 'subject-combination',
        resources: [],
      },
    ]),
  )

  const lanes = combinations.map((combo, index) => {
    const letter = letterOf(combo, index)
    return {
      id: `${careerId}-lane-${letter}`,
      title: combo.label,
      summary: combo.reason,
      subjects: (combo.subjects ?? []).join(' + '),
      icon: choiceNode?.icon ?? '🧪',
      variant: true,
      nodeId: `${careerId}-combo-${letter}`,
    }
  })

  const routes = pathway.pathways.map((route, index) => ({
    id: route.id,
    title: roadNames[index],
    summary: route.summary,
    subjects: route.subjects,
    subjectNames: subjectNamesFor(route.subjectIds),
    optionalNames: subjectNamesFor(route.subjectChoiceIds),
    icon: route.icon,
    degree: route.degree,
    chain: route.title,
    exam: route.exam,
    examPresets: route.examPresets ?? [],
    type: route.type,
    fit: route.fit,
    fitReason: route.fitReason,
    difficulty: route.difficulty,
    duration: route.duration,
    totalCost: route.totalCost,
    topics: route.topics,
  }))

  const chains = Object.fromEntries(
    pathway.pathways.map((route) => [route.id, [...front, ...route.chain]]),
  )
  // A lane is the shared front up to the choice card, its own combination card,
  // then the rest of the front — so the fan leaves and rejoins the same line.
  const choiceIndex = choiceNode ? front.indexOf(choiceNode.id) : -1
  const fanChains =
    choiceIndex >= 0
      ? Object.fromEntries(
          lanes.map((lane) => [
            lane.id,
            [...front.slice(0, choiceIndex + 1), lane.nodeId, ...front.slice(choiceIndex + 1)],
          ]),
        )
      : {}
  const graphNodes = Object.fromEntries(
    pathway.graph.nodes.map((node) => [
      node.id,
      {
        ...copyNode(node),
        // The map has one place for this advice — the card's "Try this" — so the
        // combinations are written onto the choice card rather than shown in a
        // second panel. A card that already has its own advice keeps it.
        tryThis: node.tryThis ?? (node === choiceNode ? combinationsAsTryThis : undefined),
      },
    ]),
  )
  const nodes = { ...graphNodes, ...combinationNodes }

  // Lanes and roads take alternating rows: stacked in one block, the column's
  // ±550px clamp squeezes the outer combination cards onto each other.
  const mapBranches = []
  for (let i = 0; i < Math.max(lanes.length, routes.length); i++) {
    if (lanes[i]) mapBranches.push(lanes[i])
    if (routes[i]) mapBranches.push(routes[i])
  }

  const monthId = new Date().toISOString().slice(0, 7)
  const microPathRecord = {
    ...micro,
    monthId,
    id: `${micro.goalKey}:${monthId}`,
    careerKey: careerKeyOf(micro.careerTitle ?? pathway.title),
  }

  const base = {
    careerId,
    careerTitle: pathway.title,
    title: pathway.title,
    family: pathway.family,
    specialization: pathway.specialization,
    categoryLabel: pathway.categoryLabel,
    summary: pathway.summary,
    exams: pathway.exams ?? [],
    degrees: pathway.degrees ?? [],
    timeToCareer: pathway.timeToCareer,
    grade: 'Class 10',
    startId: pathway.graph.start,
    commonChain: front,
    nodes,
    chains: { ...chains, ...fanChains },
    pathways: mapBranches,
    roads: routes,
    routeId: routes[0]?.id ?? null,
    microPath: microPathRecord,
    destination: {
      icon: pathway.destination?.icon ?? '💼',
      title: pathway.destination?.title ?? pathway.title,
      subtitle: pathway.destination?.timeToCareer ?? pathway.timeToCareer,
      detail: pathway.destination?.detail ?? pathway.summary,
      time: pathway.destination?.timeToCareer ?? pathway.timeToCareer,
    },
    labels: { destination: 'Career destination', milestoneCount: 'steps' },
  }

  // A Class 9 student is one year behind the year the package was written from,
  // so the front grows by one card and the file's own opening card becomes a
  // step — two cards both claiming "currently in" would contradict each other.
  // A package that already walks Class IX → Class X needs no extra card: only
  // its opening wording follows the class the student answered.
  const mapFor = (grade) => {
    const nine = /Class 9/.test(String(grade ?? ''))
    const opening = base.nodes[base.startId] ?? {}
    const claimsCurrent = /^currently in/i.test(String(opening.title))

    if (walksClass9) {
      if (!claimsCurrent) return nine ? { ...base, grade: 'Class 9' } : base
      return {
        ...base,
        grade: nine ? 'Class 9' : 'Class 10',
        nodes: {
          ...base.nodes,
          [base.startId]: { ...opening, title: nine ? 'Currently in Class 9' : 'Currently in Class 10' },
        },
      }
    }

    // Class 11–12 students get the same road, but the opening card should
    // say the class they are actually in — not "Currently in Class 10".
    if (!nine) {
      const eleven = /Class 11/.test(String(grade ?? ''))
      const twelve = /Class 12/.test(String(grade ?? ''))
      if ((eleven || twelve) && claimsCurrent) {
        return {
          ...base,
          grade: eleven ? 'Class 11' : 'Class 12',
          nodes: {
            ...base.nodes,
            [base.startId]: {
              ...opening,
              title: eleven ? 'Currently in Class 11' : 'Currently in Class 12',
            },
          },
        }
      }
      return base
    }
    const class9 = CLASS9_CARD(careerId)
    return {
      ...base,
      grade: 'Class 9',
      nodes: {
        ...base.nodes,
        [class9.id]: class9,
        [base.startId]: claimsCurrent
          ? { ...opening, title: 'Begin Class 10', icon: '📘', time: 'Next academic year' }
          : opening,
      },
      chains: Object.fromEntries(
        Object.entries(base.chains).map(([id, ids]) => [id, [class9.id, ...ids]]),
      ),
    }
  }

  const tags = [...new Set([].concat(pathway.interests ?? [], pathway.pathways.flatMap((r) => r.interestPresets ?? [])))]

  return {
    mapFor,
    map: base,
    tags,
    careerId,
    title: pathway.title,
    summary: pathway.summary,
    walksClass9,
    combinations,
    combinationNodes,
    variantLanes: lanes,
    routes,
    chains,
    mapChains: base.chains,
    mapNodes: base.nodes,
    mapBranches: base.pathways,
    nodes,
    microPathRecord,
  }
}
