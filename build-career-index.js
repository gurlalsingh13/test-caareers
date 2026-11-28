const fs = require('fs');
const path = require('path');

// Subject combinations that can lead to careers
// Based on the subjectRoutes electives in each landscape file

const SUBJECT_COMBOS = [
  { subjects: ['SUB_MATH', 'SUB_PHYSICS', 'SUB_CHEMISTRY'], label: 'PCM', category: 'engineering' },
  { subjects: ['SUB_MATH', 'SUB_PHYSICS', 'SUB_CHEMISTRY', 'SUB_CS'], label: 'PCM+CS', category: 'engineering' },
  { subjects: ['SUB_MATH', 'SUB_APP_MATH', 'SUB_PHYSICS', 'SUB_CHEMISTRY'], label: 'PCM (Applied Math)', category: 'engineering' },
  { subjects: ['SUB_MATH', 'SUB_PHYSICS', 'SUB_ENG_GRAPHICS'], label: 'PCM+Graphics', category: 'engineering' },
  { subjects: ['SUB_MATH', 'SUB_PHYSICS', 'SUB_BIOTECH'], label: 'PCM+Bio', category: 'engineering' },
  { subjects: ['SUB_PHYSICS', 'SUB_CHEMISTRY', 'SUB_BIOLOGY'], label: 'PCB', category: 'health' },
  { subjects: ['SUB_PHYSICS', 'SUB_CHEMISTRY', 'SUB_BIOLOGY', 'SUB_HEALTHCARE'], label: 'PCB+Healthcare', category: 'health' },
  { subjects: ['SUB_PHYSICS', 'SUB_CHEMISTRY', 'SUB_BIOLOGY', 'SUB_BIOTECH'], label: 'PCB+Biotech', category: 'health' },
  { subjects: ['SUB_PHYSICS', 'SUB_CHEMISTRY', 'SUB_BIOLOGY', 'SUB_FOOD_NUTRITION'], label: 'PCB+Nutrition', category: 'health' },
  { subjects: ['SUB_PHYSICS', 'SUB_CHEMISTRY', 'SUB_BIOLOGY', 'SUB_PSYCHOLOGY'], label: 'PCB+Psychology', category: 'health' },
  { subjects: ['SUB_PHYSICS', 'SUB_CHEMISTRY', 'SUB_BIOLOGY', 'SUB_SOCIOLOGY'], label: 'PCB+Sociology', category: 'health' },
  { subjects: ['SUB_MATH', 'SUB_PHYSICS', 'SUB_CS'], label: 'PCM+CS', category: 'technology' },
  { subjects: ['SUB_MATH', 'SUB_CS', 'SUB_DATA_SCIENCE'], label: 'Math+CS+Data', category: 'technology' },
  { subjects: ['SUB_MATH', 'SUB_CS', 'SUB_IP'], label: 'Math+CS+IP', category: 'technology' },
  { subjects: ['SUB_MATH', 'SUB_APP_MATH', 'SUB_CS'], label: 'Math+CS', category: 'technology' },
  { subjects: ['SUB_ACCOUNTANCY', 'SUB_BUSINESS_STUDIES', 'SUB_ECONOMICS'], label: 'Commerce', category: 'finance' },
  { subjects: ['SUB_ACCOUNTANCY', 'SUB_BUSINESS_STUDIES', 'SUB_FINANCIAL_MARKETS'], label: 'Commerce+Finance', category: 'finance' },
  { subjects: ['SUB_ACCOUNTANCY', 'SUB_BUSINESS_STUDIES', 'SUB_BANKING'], label: 'Commerce+Banking', category: 'finance' },
  { subjects: ['SUB_ECONOMICS', 'SUB_MATH', 'SUB_BUSINESS_STUDIES'], label: 'Eco+Math+Business', category: 'finance' },
  { subjects: ['SUB_ECONOMICS', 'SUB_HISTORY', 'SUB_POLITICAL_SCIENCE'], label: 'PolSci+Eco+History', category: 'humanities' },
  { subjects: ['SUB_ECONOMICS', 'SUB_POLITICAL_SCIENCE', 'SUB_GEOGRAPHY'], label: 'PolSci+Eco+Geo', category: 'humanities' },
  { subjects: ['SUB_HISTORY', 'SUB_POLITICAL_SCIENCE', 'SUB_GEOGRAPHY'], label: 'History+PolSci+Geo', category: 'humanities' },
  { subjects: ['SUB_HISTORY', 'SUB_PSYCHOLOGY', 'SUB_SOCIOLOGY'], label: 'History+Psych+Socio', category: 'humanities' },
  { subjects: ['SUB_PSYCHOLOGY', 'SUB_SOCIOLOGY', 'SUB_ECONOMICS'], label: 'Psych+Socio+Eco', category: 'humanities' },
  { subjects: ['SUB_FINE_ARTS', 'SUB_DESIGN', 'SUB_MASS_MEDIA'], label: 'Fine Arts+Design', category: 'design' },
  { subjects: ['SUB_FINE_ARTS', 'SUB_MASS_MEDIA', 'SUB_MULTIMEDIA'], label: 'Fine Arts+Media', category: 'media' },
  { subjects: ['SUB_FINE_ARTS', 'SUB_HISTORY', 'SUB_POLITICAL_SCIENCE'], label: 'Fine Arts+History+PolSci', category: 'humanities' },
  { subjects: ['SUB_FINE_ARTS', 'SUB_HISTORY', 'SUB_GEOGRAPHY'], label: 'Fine Arts+History+Geo', category: 'humanities' },
  { subjects: ['SUB_BUSINESS_STUDIES', 'SUB_ENTREPRENEURSHIP', 'SUB_MARKETING'], label: 'Business+Ent+Marketing', category: 'business' },
  { subjects: ['SUB_BUSINESS_STUDIES', 'SUB_ACCOUNTANCY', 'SUB_ECONOMICS'], label: 'Business+Acct+Eco', category: 'business' },
  { subjects: ['SUB_BUSINESS_ADMIN', 'SUB_BUSINESS_STUDIES', 'SUB_ECONOMICS'], label: 'BusAdmin+Bus+Eco', category: 'business' },
  { subjects: ['SUB_LEGAL_STUDIES', 'SUB_POLITICAL_SCIENCE', 'SUB_HISTORY'], label: 'Legal+PolSci+History', category: 'law' },
  { subjects: ['SUB_LEGAL_STUDIES', 'SUB_ECONOMICS', 'SUB_ACCOUNTANCY'], label: 'Legal+Eco+Acct', category: 'law' },
  { subjects: ['SUB_LEGAL_STUDIES', 'SUB_CS', 'SUB_DATA_SCIENCE'], label: 'Legal+CS+Data', category: 'law' },
  { subjects: ['SUB_LEGAL_STUDIES', 'SUB_PSYCHOLOGY', 'SUB_SOCIOLOGY'], label: 'Legal+Psych+Socio', category: 'law' },
  { subjects: ['SUB_TOURISM', 'SUB_HISTORY', 'SUB_GEOGRAPHY'], label: 'Tourism+History+Geo', category: 'hospitality' },
  { subjects: ['SUB_HOME_SCIENCE', 'SUB_FOOD_PRODUCTION', 'SUB_FOOD_NUTRITION'], label: 'HomeSci+Food', category: 'hospitality' },
  { subjects: ['SUB_HOME_SCIENCE', 'SUB_FOOD_NUTRITION', 'SUB_HEALTHCARE'], label: 'HomeSci+Nutrition+Health', category: 'hospitality' },
  { subjects: ['SUB_AGRICULTURE', 'SUB_BIOLOGY', 'SUB_CHEMISTRY'], label: 'Ag+Bio+Chem', category: 'agriculture' },
  { subjects: ['SUB_AGRICULTURE', 'SUB_BIOLOGY', 'SUB_GEOGRAPHY'], label: 'Ag+Bio+Geo', category: 'agriculture' },
  { subjects: ['SUB_AGRICULTURE', 'SUB_BIOLOGY', 'SUB_BIOTECH'], label: 'Ag+Bio+Biotech', category: 'agriculture' },
  { subjects: ['SUB_AGRICULTURE', 'SUB_MATH', 'SUB_ECONOMICS'], label: 'Ag+Math+Eco', category: 'agriculture' },
  { subjects: ['SUB_AGRICULTURE', 'SUB_CHEMISTRY', 'SUB_GEOSPATIAL_TECH'], label: 'Ag+Chem+GIS', category: 'agriculture' },
  { subjects: ['SUB_PE', 'SUB_PSYCHOLOGY', 'SUB_ECONOMICS'], label: 'PE+Psych+Eco', category: 'sports' },
  { subjects: ['SUB_PE', 'SUB_BIOLOGY', 'SUB_PSYCHOLOGY'], label: 'PE+Bio+Psych', category: 'sports' },
  { subjects: ['SUB_PE', 'SUB_MATH', 'SUB_PHYSICS'], label: 'PE+Math+Phys', category: 'sports' },
  { subjects: ['SUB_PE', 'SUB_ACCOUNTANCY', 'SUB_BUSINESS_STUDIES'], label: 'PE+Acct+Bus', category: 'sports' },
  { subjects: ['SUB_ECCE', 'SUB_HOME_SCIENCE', 'SUB_PSYCHOLOGY'], label: 'ECCE+Home+Psych', category: 'psychology' },
  { subjects: ['SUB_ECCE', 'SUB_ECONOMICS', 'SUB_SOCIOLOGY'], label: 'ECCE+Eco+Socio', category: 'psychology' },
];

// Map each subject combo to career IDs by reading landscape files
const FIELD_FILES = ['agriculture', 'health', 'finance', 'hospitality', 'humanities', 'technology', 'psychology', 'sports', 'law', 'business', 'media', 'engineering', 'design'];
const dataDir = path.join(__dirname, '..', 'frontend', 'src', 'data_new');

const parseLandscape = (content, fieldName) => {
  const lines = content.split('\n');
  let inExport = false;
  let braceCount = 0;
  let landscapeStr = '';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!inExport && (line.includes('export const') || line.includes('export default')) && line.includes('Landscape')) inExport = true;
    if (inExport) {
      landscapeStr += line + '\n';
      for (const char of line) { if (char === '{') braceCount++; else if (char === '}') braceCount--; }
      if (braceCount === 0 && inExport) break;
    }
  }
  let jsonStr;
  if (fieldName === 'engineering') {
    jsonStr = content.split('export const engineeringLandscape = ')[1]?.trim().replace(/;\s*$/, '');
    if (jsonStr) jsonStr = jsonStr.replace(/FIT\.\w+/g, '{}').replace(/ROUTE/g, '[]').replace(/\"route\":\s*\[\]/g, '\"route\": []');
  } else {
    jsonStr = landscapeStr.replace(/^export (const|default) \w+ = /, '').trim().replace(/;\s*$/, '');
  }
  if (!jsonStr) return [];
  try {
    const landscape = eval('(' + jsonStr + ')');
    const careers = [];
    const collect = (node) => {
      const hasCareer = node.career || (node.kind === 'career' && node.career);
      if (hasCareer) {
        const c = node.career || node.career;
        careers.push({ id: c.id, title: c.title, field: fieldName, subjectRoutes: c.subjectRoutes || [] });
      }
      if (node.children) node.children.forEach(collect);
    };
    if (landscape.children) landscape.children.forEach(collect);
    return careers;
  } catch (e) { return []; }
};

// Build subject combo index
const subjectCombos = {};
SUBJECT_COMBOS.forEach(combo => {
  const key = combo.subjects.sort().join(',');
  subjectCombos[key] = combo;
});

// For each career, find which subject combos match
const careers = [];
FIELD_FILES.forEach(field => {
  const filePath = path.join(dataDir, field, 'landscape.js');
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    const fieldCareers = parseLandscape(content, field);
    careers.push(...fieldCareers);
  }
});

console.log(`Total careers: ${careers.length}`);

// Build index: subject combo -> career IDs
const index = {};
Object.entries(subjectCombos).forEach(([key, combo]) => {
  index[key] = [];
  careers.forEach(career => {
    const routes = career.subjectRoutes;
    const hasMatch = routes.some(route => {
      const electives = route.electives;
      if (!electives) return false;
      // Check if this combo satisfies the route
      const required = electives.allOf || [];
      const anyOf = electives.anyOf || [];
      const min = electives.min || 0;
      
      // All required must be in combo
      const allRequired = required.every(req => combo.subjects.includes(req));
      if (!allRequired) return false;
      
      // At least min from anyOf must be in combo
      const matched = anyOf.filter(opt => combo.subjects.includes(opt)).length;
      return matched >= min;
    });
    if (hasMatch) {
      index[key].push({ id: career.id, title: career.title, field: career.field });
    }
  });
});

// Write index to a single JS file (much smaller than full career data)
const outputPath = path.join(__dirname, '..', 'test-careers', 'src', 'data');
const indexContent = `// Auto-generated subject-to-career index
// Generated at build time for fast client-side filtering
export const SUBJECT_COMBOS = ${JSON.stringify(SUBJECT_COMBOS.map(c => ({ subjects: c.subjects, label: c.label, category: c.category })), null, 2)};

export const CAREER_INDEX = ${JSON.stringify(index, null, 2)};
`;
fs.writeFileSync(path.join(outputPath, 'careerIndex.js'), indexContent);

// Also write summary stats
const stats = {};
Object.entries(index).forEach(([key, careers]) => {
  stats[key] = careers.length;
});
console.log('Subject combo index built:');
Object.entries(stats).forEach(([k, v]) => console.log(`  ${k}: ${v} careers`));

// Total unique careers covered
const uniqueCareerIds = new Set();
Object.values(index).forEach(arr => arr.forEach(c => uniqueCareerIds.add(c.id)));
console.log(`\nTotal unique careers covered: ${uniqueCareerIds.size}`);

// Write careers metadata (id -> {title, field, category, salary, exams, summary}) - without subjectRoutes to keep small
const careerMeta = {};
careers.forEach(c => {
  // Get category from original - need to re-read
});

// Build career metadata from full parse
const careerMetaMap = {};
FIELD_FILES.forEach(field => {
  const filePath = path.join(dataDir, field, 'landscape.js');
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    let inExport = false;
    let braceCount = 0;
    let landscapeStr = '';
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!inExport && (line.includes('export const') || line.includes('export default')) && line.includes('Landscape')) inExport = true;
      if (inExport) {
        landscapeStr += line + '\n';
        for (const char of line) { if (char === '{') braceCount++; else if (char === '}') braceCount--; }
        if (braceCount === 0 && inExport) break;
      }
    }
    let jsonStr;
    if (field === 'engineering') {
      jsonStr = content.split('export const engineeringLandscape = ')[1]?.trim().replace(/;\s*$/, '');
      if (jsonStr) jsonStr = jsonStr.replace(/FIT\.\w+/g, '{}').replace(/ROUTE/g, '[]').replace(/\"route\":\s*\[\]/g, '\"route\": []');
    } else {
      jsonStr = landscapeStr.replace(/^export (const|default) \w+ = /, '').trim().replace(/;\s*$/, '');
    }
    if (!jsonStr) return;
    try {
      const landscape = eval('(' + jsonStr + ')');
      const collect = (node) => {
        const hasCareer = node.career || (node.kind === 'career' && node.career);
        if (hasCareer) {
          const c = node.career || node.career;
          careerMetaMap[c.id] = {
            title: c.title,
            field: field,
            category: c.category || '',
            summary: (c.summary || '').substring(0, 200),
            exams: c.exams || [],
            salaries: c.salaries || [],
            routeLabels: (c.subjectRoutes || []).map(r => r.label || r.id).join('; ')
          };
        }
        if (node.children) node.children.forEach(collect);
      };
      if (landscape.children) landscape.children.forEach(collect);
    } catch (e) {}
  }
});

const metaContent = `// Auto-generated career metadata (without subjectRoutes)
export const CAREER_META = ${JSON.stringify(careerMetaMap, null, 2)};
`;
fs.writeFileSync(path.join(outputPath, 'careerMeta.js'), metaContent);

console.log(`\nFiles written:`);
console.log(`  careerIndex.js - ${Object.keys(index).length} subject combos, ${uniqueCareerIds.size} unique careers`);
console.log(`  careerMeta.js - ${Object.keys(careerMetaMap).length} career metadata entries`);

const fs2 = require('fs');
console.log(`  careerIndex.js size: ${(fs2.statSync(path.join(outputPath, 'careerIndex.js')).size / 1024).toFixed(1)} KB`);
console.log(`  careerMeta.js size: ${(fs2.statSync(path.join(outputPath, 'careerMeta.js')).size / 1024).toFixed(1)} KB`);