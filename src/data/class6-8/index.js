// The Class 9-10 career paths that exist, and which button reaches one.
//
// Every package in this folder is registered: a file may hold one career (the
// doctor) or five (engineering), so the keys are read from the file rather than
// retyped here. The career id, its title and the interest tags it answers come
// FROM the package too, so a door can only open a path the file itself claims.
// Adding a career means dropping its JSON in this folder — a keyword no package
// answers returns "career mapping is pending".
import { buildCareerPath } from './buildCareerPath'
import biologistPackage from './biologist_class6-8.json'
import chemistPackage from './chemist_class6-8.json'
import dataScientistPackage from './data_scientist_class6-8.json'
import doctorPackage from './doctor_class6-8.json'
import engineeringPackage from './engineering_class10_multi_branch_class6-8.json'
import governmentOfficerPackage from './government_officer_class6-8.json'
import armyOfficerPackage from './army_class6-8.json'
import policeOfficerPackage from './police_officer_class6-8.json'
import teacherPackage from './teacher_class6-8.json'
import businessOwnerPackage from './business_owner_class6-8.json'
import caPackage from './ca_class6-8.json'
import architectPackage from './architect_class6-8.json'
import artistPackage from './artist_class6-8.json'
import pilotPackage from './pilot_class6-8.json'
import writerPackage from './writer_class6-8.json'
import designerPackage from './designer_class6-8.json'
import journalistPackage from './journalist_class6-8.json'
import filmmakerPackage from './filmmaker_class6-8.json'
import musicianPackage from './musician_class6-8.json'
import animatorPackage from './animator_class6-8.json'
import performerPackage from './performer_class6-8.json'
import sportsPackage from './sports_class6-8.json'
import athletePackage from './athlete_class6-8.json'
import agriculturePackage from './agronomist_class6-8.json'
import environmentPackage from './environment_class6-8.json'
import chefPackage from './chef_class6-8.json'
import hospitalityPackage from './hospitality_class6-8.json'
import psychologistPackage from './psychologist_class6-8.json'
import financePackage from './finance_class6-8.json'
import lawyerPackage from './lawyer_class6-8.json'
import physicistPackage from './physicist_class6-8.json'

const FILES = [
  doctorPackage,
  engineeringPackage,
  governmentOfficerPackage,
  armyOfficerPackage,
  policeOfficerPackage,
  teacherPackage,
  businessOwnerPackage,
  caPackage,
  architectPackage,
  artistPackage,
  pilotPackage,
  writerPackage,
  designerPackage,
  journalistPackage,
  filmmakerPackage,
  musicianPackage,
  animatorPackage,
  performerPackage,
  sportsPackage,
  athletePackage,
  agriculturePackage,
  environmentPackage,
  chefPackage,
  hospitalityPackage,
  psychologistPackage,
  financePackage,
  physicistPackage,
  biologistPackage,
  chemistPackage,
  dataScientistPackage,
  lawyerPackage,
]

export const PACKAGES_910 = FILES.flatMap((json) =>
  Object.keys(json)
    .filter((key) => json[key]?.pathway)
    .map((key) => {
      const built = buildCareerPath({ json, key })
      return {
        key,
        careerId: built.careerId,
        title: built.title,
        summary: built.summary,
        tags: built.tags,
        mapFor: built.mapFor,
      }
    }),
)

const words = (value) => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()

// A door opens the careers whose own name answers it. The interest presets a
// package carries are cross-career — "Scientist / Researcher" sits on the doctor
// and on every engineer too — so letting them decide turned the Scientist door
// into a list of six careers that are not scientists.
const nameAnswers = (title, keyword) => {
  const name = words(title)
  const asked = words(keyword)
  return Boolean(name && asked) && ` ${name} `.includes(` ${asked} `)
}

/**
 * Every package whose career name answers this keyword, as whole words:
 * "Scientist" opens the four research scientists, "Engineer" the five
 * engineering careers, "Doctor" the one doctor. A keyword no package is named
 * for ("Teacher", "Chef") stays pending until that career is written.
 */
export function packagesForKeyword910(keyword) {
  const asked = words(keyword)
  // The government careers are stored under service titles ("Indian
  // Administrative Service (IAS) Officer", ...), none of which literally
  // contains "Government Officer"; match the interest tag they all carry.
  if (asked.includes('government officer') || asked.includes('govt officer')) {
    return PACKAGES_910.filter((item) =>
      (item.tags ?? []).some((tag) => /government officer/i.test(String(tag))),
    )
  }
  // Business-owner entries are titled "Independent Retail Store Owner",
  // "Tech Startup Founder / SaaS Entrepreneur", etc.; match those keywords
  // rather than the literal phrase "Business owner".
  if (asked.includes('business owner') || asked.includes('entrepreneur')) {
    return PACKAGES_910.filter((item) =>
      /owner|founder|entrepreneur/i.test(String(item.title)),
    )
  }
  // Journalist-package titles use roles (Reporter, Correspondent, Writer) that
  // do not literally contain the keyword "Journalist".
  if (asked.includes('journalist')) {
    return PACKAGES_910.filter((item) =>
      /journalist|reporter|correspondent/i.test(String(item.title)),
    )
  }
  // Film packages are keyed film-media-* and titled by role, so the
  // "Filmmaker" keyword does not match by name alone.
  if (asked.includes('filmmaker') || asked.includes('film')) {
    return PACKAGES_910.filter((item) => String(item.careerId ?? '').startsWith('film-media'))
  }
  // Music careers use varied titles (Musician, Singer, Producer, Composer)
  // rather than the "Musician" keyword alone.
  if (asked.includes('music') || asked.includes('musician')) {
    return PACKAGES_910.filter((item) => String(item.careerId ?? '').startsWith('mus-career'))
  }
  // Performer careers vary in title (Actor, Dancer, Comedian, Magician,
  // Circus/Acrobatic); match by career-id prefix instead.
  if (asked.includes('performer') || asked.includes('actor') || asked.includes('dancer') || asked.includes('comedian') || asked.includes('magician') || asked.includes('circus')) {
    return PACKAGES_910.filter((item) => String(item.careerId ?? '').startsWith('per-career'))
  }
  // Sports packages use varied titles (Cricketer, Footballer, ...). Match
  // by career-id prefix instead.
  if (asked.includes('sport') || asked.includes('athlete') || asked.includes('cricket') || asked.includes('football')) {
    return PACKAGES_910.filter((item) =>
      String(item.careerId ?? '').startsWith('sp-career') ||
      String(item.careerId ?? '').startsWith('spt-career'),
    )
  }
  // Agriculture packages use the title "Agronomist / Agricultural Scientist",
  // which does not literally contain "Agriculture"; match by career-id prefix.
  if (asked.includes('agriculture') || asked.includes('agronomist')) {
    return PACKAGES_910.filter((item) => String(item.careerId ?? '').startsWith('agr-career'))
  }
  // Environment packages use varied titles (Engineer, Scientist, Consultant,
  // Biologist, Analyst) that do not all contain "Environment"; match by id.
  if (asked.includes('environment')) {
    return PACKAGES_910.filter((item) => String(item.careerId ?? '').startsWith('env-career'))
  }
  // Chef packages are keyed chf-career and titled "Professional / Executive Chef",
  // which does not always match "Chef" beyond the prefix; match by id.
  if (asked.includes('chef')) {
    return PACKAGES_910.filter((item) => String(item.careerId ?? '').startsWith('chf-career'))
  }
  if (asked.includes('hospitality') || asked.includes('hotel')) {
    return PACKAGES_910.filter((item) => String(item.careerId ?? '').startsWith('hos-career'))
  }
  // Psychologist packages all use psy-career IDs; "Psychologist" also
  // matches by name, but counsellor-related doors need the alias.
  if (asked.includes('psychologist') || asked.includes('counsellor') || asked.includes('counselor')) {
    return PACKAGES_910.filter((item) => String(item.careerId ?? '').startsWith('psy-career'))
  }
  if (asked.includes('finance') || asked.includes('financial')) {
    return PACKAGES_910.filter((item) => String(item.careerId ?? '').startsWith('fin-career'))
  }
  return PACKAGES_910.filter((item) => nameAnswers(item.title, keyword))
}

export const mappedKeyword910 = (keyword) => packagesForKeyword910(keyword)[0] ?? null

export const isMapped910 = (keyword) => packagesForKeyword910(keyword).length > 0

export const packageById910 = (careerId) =>
  PACKAGES_910.find((item) => item.careerId === careerId) ?? null

/**
 * @returns {{status: 'ready', keyword, title, map}
 *   | {status: 'choose', keyword, options: Array<{careerId, title, summary}>}
 *   | {status: 'pending', keyword, mapped: number}}
 *   `pending` carries nothing to draw — the page says the mapping is pending
 *   instead of opening an exploration map a Class 9 student cannot use.
 */
export function careerPath910(keyword, grade, careerId = null) {
  const hits = packagesForKeyword910(keyword)
  const picked = careerId ? packageById910(careerId) : null
  if (picked) return { status: 'ready', keyword, title: picked.title, map: picked.mapFor(grade) }
  if (!hits.length) return { status: 'pending', keyword, mapped: PACKAGES_910.length }
  if (hits.length > 1) {
    return {
      status: 'choose',
      keyword,
      options: hits.map((item) => ({
        careerId: item.careerId,
        title: item.title,
        summary: item.summary,
      })),
    }
  }
  return { status: 'ready', keyword, title: hits[0].title, map: hits[0].mapFor(grade) }
}

export const packagedCareers910 = PACKAGES_910.map((item) => ({
  careerId: item.careerId,
  title: item.title,
}))

// The middle-stage entry point. It reads only this folder's packages, so a
// Class 6-8 door can never open a Class 9-10 path (and vice versa) once the two
// folders stop being copies.
export const careerPath68 = careerPath910