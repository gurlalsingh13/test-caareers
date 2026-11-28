// The Class 9-10 doctor package, through the shared package builder.
//
// One career, one forward line: the generated file already carries the Class-10
// front (boards → the Class 11 subject choice → Class 11 → Class 12) and forks
// only at the degree, so the map component itself is reused instead of a second
// renderer. Everything structural lives in buildCareerPath.js; this file keeps
// the doctor's own names and its validation report.
import doctorPackage from './doctor_pathway.json'
import validationReport from './doctor_validation_report.json'
import { buildCareerPath } from './buildCareerPath'

export { CLASS910_GOAL_STYLE, subjectCode, subjectNamesFor } from './buildCareerPath'

export const DOCTOR_CAREER_ID = 'med-career-0-0-0'

const built = buildCareerPath({ json: doctorPackage, key: DOCTOR_CAREER_ID })

export const CLASS9_NODE_ID = `${DOCTOR_CAREER_ID}-class9`

export const routes = built.routes
export const nodes = built.nodes
export const chains = built.chains
export const combinations = built.combinations
export const combinationNodes = built.combinationNodes
export const variantLanes = built.variantLanes
export const mapNodes = built.mapNodes
export const mapChains = built.mapChains
export const mapBranches = built.mapBranches
export const microPathRecord = built.microPathRecord
export const doctorMap = built.map

/** The doctor map for a class: Class 9 walks one card further back. */
export const doctorGoalMapFor = built.mapFor

export const validation = validationReport
export const validationNotes = validationReport.limitations ?? []
export const microPathWeeks = microPathRecord.weeks ?? []
export const microPathSummary = {
  taskCount: microPathWeeks.reduce((count, week) => count + (week.tasks?.length ?? 0), 0),
  longTermGoal: microPathRecord.longTermGoal,
  goalKey: microPathRecord.goalKey,
  monthId: microPathRecord.monthId,
}
