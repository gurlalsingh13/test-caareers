const fs = require('fs');
const path = require('path');

// All possible subjects a student can pick
const ALL_SUBJECTS = [
  'SUB_MATH', 'SUB_APP_MATH', 'SUB_PHYSICS', 'SUB_CHEMISTRY', 'SUB_BIOLOGY',
  'SUB_BIOTECH', 'SUB_ENG_GRAPHICS', 'SUB_PE', 'SUB_FINE_ARTS', 'SUB_ECONOMICS',
  'SUB_HISTORY', 'SUB_POLITICAL_SCIENCE', 'SUB_GEOGRAPHY', 'SUB_ACCOUNTANCY',
  'SUB_BUSINESS_STUDIES', 'SUB_ENTREPRENEURSHIP', 'SUB_PSYCHOLOGY', 'SUB_SOCIOLOGY',
  'SUB_HOME_SCIENCE', 'SUB_CS', 'SUB_IP', 'SUB_LEGAL_STUDIES', 'SUB_AI',
  'SUB_DATA_SCIENCE', 'SUB_FINANCIAL_MARKETS', 'SUB_MARKETING', 'SUB_BANKING',
  'SUB_INSURANCE', 'SUB_TAXATION', 'SUB_COST_ACCOUNTING', 'SUB_BUSINESS_ADMIN',
  'SUB_DESIGN', 'SUB_FASHION_STUDIES', 'SUB_MASS_MEDIA', 'SUB_MULTIMEDIA',
  'SUB_TOURISM', 'SUB_HEALTHCARE', 'SUB_FOOD_PRODUCTION', 'SUB_FOOD_NUTRITION',
  'SUB_GEOSPATIAL_TECH', 'SUB_WEB_APPS', 'SUB_ELECTRONICS_TECH',
  'SUB_ELECTRICAL_TECH', 'SUB_AGRICULTURE', 'SUB_YOGA', 'SUB_ECCE',
  'SUB_DESIGN_THINKING',
];

// Predefined subject combinations that map to degrees
const SUBJECT_COMBOS = [
  { subjects: ['SUB_MATH','SUB_PHYSICS','SUB_CHEMISTRY'], label: 'PCM' },
  { subjects: ['SUB_MATH','SUB_PHYSICS','SUB_CHEMISTRY','SUB_CS'], label: 'PCM+CS' },
  { subjects: ['SUB_MATH','SUB_APP_MATH','SUB_PHYSICS','SUB_CHEMISTRY'], label: 'PCM(Applied)' },
  { subjects: ['SUB_MATH','SUB_PHYSICS','SUB_ENG_GRAPHICS'], label: 'PCM+Graphics' },
  { subjects: ['SUB_MATH','SUB_PHYSICS','SUB_BIOTECH'], label: 'PCM+Bio' },
  { subjects: ['SUB_PHYSICS','SUB_CHEMISTRY','SUB_BIOLOGY'], label: 'PCB' },
  { subjects: ['SUB_PHYSICS','SUB_CHEMISTRY','SUB_BIOLOGY','SUB_HEALTHCARE'], label: 'PCB+Health' },
  { subjects: ['SUB_PHYSICS','SUB_CHEMISTRY','SUB_BIOLOGY','SUB_BIOTECH'], label: 'PCB+Biotech' },
  { subjects: ['SUB_PHYSICS','SUB_CHEMISTRY','SUB_BIOLOGY','SUB_FOOD_NUTRITION'], label: 'PCB+Nutrition' },
  { subjects: ['SUB_PHYSICS','SUB_CHEMISTRY','SUB_BIOLOGY','SUB_PSYCHOLOGY'], label: 'PCB+Psych' },
  { subjects: ['SUB_PHYSICS','SUB_CHEMISTRY','SUB_BIOLOGY','SUB_SOCIOLOGY'], label: 'PCB+Socio' },
  { subjects: ['SUB_MATH','SUB_CS','SUB_DATA_SCIENCE'], label: 'Math+CS+Data' },
  { subjects: ['SUB_MATH','SUB_CS','SUB_IP'], label: 'Math+CS+IP' },
  { subjects: ['SUB_MATH','SUB_APP_MATH','SUB_CS'], label: 'Math+CS(Applied)' },
  { subjects: ['SUB_ACCOUNTANCY','SUB_BUSINESS_STUDIES','SUB_ECONOMICS'], label: 'Commerce' },
  { subjects: ['SUB_ACCOUNTANCY','SUB_BUSINESS_STUDIES','SUB_FINANCIAL_MARKETS'], label: 'Commerce+Fin' },
  { subjects: ['SUB_ACCOUNTANCY','SUB_BUSINESS_STUDIES','SUB_BANKING'], label: 'Commerce+Bank' },
  { subjects: ['SUB_ECONOMICS','SUB_MATH','SUB_BUSINESS_STUDIES'], label: 'Eco+Math+Bus' },
  { subjects: ['SUB_ECONOMICS','SUB_HISTORY','SUB_POLITICAL_SCIENCE'], label: 'PolSci+Eco+Hist' },
  { subjects: ['SUB_ECONOMICS','SUB_POLITICAL_SCIENCE','SUB_GEOGRAPHY'], label: 'PolSci+Eco+Geo' },
  { subjects: ['SUB_HISTORY','SUB_POLITICAL_SCIENCE','SUB_GEOGRAPHY'], label: 'Hist+PolSci+Geo' },
  { subjects: ['SUB_HISTORY','SUB_PSYCHOLOGY','SUB_SOCIOLOGY'], label: 'Hist+Psych+Socio' },
  { subjects: ['SUB_PSYCHOLOGY','SUB_SOCIOLOGY','SUB_ECONOMICS'], label: 'Psych+Socio+Eco' },
  { subjects: ['SUB_FINE_ARTS','SUB_DESIGN','SUB_MASS_MEDIA'], label: 'FineArts+Design' },
  { subjects: ['SUB_FINE_ARTS','SUB_MASS_MEDIA','SUB_MULTIMEDIA'], label: 'FineArts+Media' },
  { subjects: ['SUB_FINE_ARTS','SUB_HISTORY','SUB_POLITICAL_SCIENCE'], label: 'FineArts+Hist+PolSci' },
  { subjects: ['SUB_FINE_ARTS','SUB_HISTORY','SUB_GEOGRAPHY'], label: 'FineArts+Hist+Geo' },
  { subjects: ['SUB_BUSINESS_STUDIES','SUB_ENTREPRENEURSHIP','SUB_MARKETING'], label: 'Bus+Ent+Mktg' },
  { subjects: ['SUB_BUSINESS_STUDIES','SUB_ACCOUNTANCY','SUB_ECONOMICS'], label: 'Bus+Acct+Eco' },
  { subjects: ['SUB_BUSINESS_ADMIN','SUB_BUSINESS_STUDIES','SUB_ECONOMICS'], label: 'BusAdmin+Bus+Eco' },
  { subjects: ['SUB_LEGAL_STUDIES','SUB_POLITICAL_SCIENCE','SUB_HISTORY'], label: 'Legal+PolSci+Hist' },
  { subjects: ['SUB_LEGAL_STUDIES','SUB_ECONOMICS','SUB_ACCOUNTANCY'], label: 'Legal+Eco+Acct' },
  { subjects: ['SUB_LEGAL_STUDIES','SUB_CS','SUB_DATA_SCIENCE'], label: 'Legal+CS+Data' },
  { subjects: ['SUB_LEGAL_STUDIES','SUB_PSYCHOLOGY','SUB_SOCIOLOGY'], label: 'Legal+Psych+Socio' },
  { subjects: ['SUB_TOURISM','SUB_HISTORY','SUB_GEOGRAPHY'], label: 'Tourism+Hist+Geo' },
  { subjects: ['SUB_HOME_SCIENCE','SUB_FOOD_PRODUCTION','SUB_FOOD_NUTRITION'], label: 'HomeSci+Food' },
  { subjects: ['SUB_HOME_SCIENCE','SUB_FOOD_NUTRITION','SUB_HEALTHCARE'], label: 'HomeSci+Nutr+Health' },
  { subjects: ['SUB_AGRICULTURE','SUB_BIOLOGY','SUB_CHEMISTRY'], label: 'Ag+Bio+Chem' },
  { subjects: ['SUB_AGRICULTURE','SUB_BIOLOGY','SUB_GEOGRAPHY'], label: 'Ag+Bio+Geo' },
  { subjects: ['SUB_AGRICULTURE','SUB_BIOLOGY','SUB_BIOTECH'], label: 'Ag+Bio+Biotech' },
  { subjects: ['SUB_AGRICULTURE','SUB_MATH','SUB_ECONOMICS'], label: 'Ag+Math+Eco' },
  { subjects: ['SUB_AGRICULTURE','SUB_CHEMISTRY','SUB_GEOSPATIAL_TECH'], label: 'Ag+Chem+GIS' },
  { subjects: ['SUB_PE','SUB_PSYCHOLOGY','SUB_ECONOMICS'], label: 'PE+Psych+Eco' },
  { subjects: ['SUB_PE','SUB_BIOLOGY','SUB_PSYCHOLOGY'], label: 'PE+Bio+Psych' },
  { subjects: ['SUB_PE','SUB_MATH','SUB_PHYSICS'], label: 'PE+Math+Phys' },
  { subjects: ['SUB_PE','SUB_ACCOUNTANCY','SUB_BUSINESS_STUDIES'], label: 'PE+Acct+Bus' },
  { subjects: ['SUB_ECCE','SUB_HOME_SCIENCE','SUB_PSYCHOLOGY'], label: 'ECCE+Home+Psych' },
  { subjects: ['SUB_ECCE','SUB_ECONOMICS','SUB_SOCIOLOGY'], label: 'ECCE+Eco+Socio' },
  { subjects: ['SUB_DESIGN_THINKING','SUB_BUSINESS_STUDIES','SUB_MARKETING'], label: 'DesThink+Bus+Mktg' },
  { subjects: ['SUB_DESIGN_THINKING','SUB_FINE_ARTS','SUB_DESIGN'], label: 'DesThink+Fine+Des' },
  { subjects: ['SUB_WEB_APPS','SUB_CS','SUB_DATA_SCIENCE'], label: 'Web+CS+Data' },
  { subjects: ['SUB_YOGA','SUB_PE','SUB_PSYCHOLOGY'], label: 'Yoga+PE+Psych' },
];

// Read all landscape files
const FIELD_FILES = ['agriculture','health','finance','hospitality','humanities','technology','psychology','sports','law','business','media','engineering','design'];
const dataDir = path.join(__dirname, '..', 'frontend', 'src', 'data_new');

const parseLandscape = (content, fieldName) => {
  const lines = content.split('\n');
  let inExport = false, braceCount = 0, landscapeStr = '';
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
        careers.push({
          id: c.id, title: c.title, field: fieldName,
          category: c.category || '',
          summary: (c.summary || '').substring(0, 180),
          exams: (c.exams || []).join(', '),
          salary: c.salaries?.[0] ? `₹${c.salaries[0].min}-${c.salaries[0].max}LPA` : '',
          routeLabels: (c.subjectRoutes || []).map(r => r.label || r.id).join('; '),
          skills: (c.skills || []).join(', '),
        });
      }
      if (node.children) node.children.forEach(collect);
    };
    if (landscape.children) landscape.children.forEach(collect);
    return careers;
  } catch (e) { return []; }
};

// Build career list
const allCareers = [];
FIELD_FILES.forEach(field => {
  const filePath = path.join(dataDir, field, 'landscape.js');
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    const careers = parseLandscape(content, field);
    allCareers.push(...careers);
  }
});

console.log(`Total careers: ${allCareers.length}`);

// For each combo, find matching careers (by checking if career's subjectRoutes can be satisfied)
// We simplify: a career matches if its route's electives (anyOf) overlap sufficiently with the combo subjects
const comboIndex = {};
SUBJECT_COMBOS.forEach(combo => {
  const comboSet = new Set(combo.subjects);
  const matches = [];
  allCareers.forEach(career => {
    // We stored routeLabels but not the actual electives. 
    // For simplicity, we use a heuristic: check if career.field matches expected category
    // Actually, let's re-read with full subjectRoutes to check electives
  });
});

// Better approach: store each career's required subject combinations
const careersWithElectives = [];
FIELD_FILES.forEach(field => {
  const filePath = path.join(dataDir, field, 'landscape.js');
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    let inExport = false, braceCount = 0, landscapeStr = '';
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
          // Extract elective subject codes from each route
          const routeElectives = (c.subjectRoutes || []).map(r => {
            const e = r.electives || {};
            return {
              allOf: e.allOf || [],
              anyOf: e.anyOf || [],
              min: e.min || 0,
            };
          });
          careersWithElectives.push({
            id: c.id, title: c.title, field: field,
            category: c.category || '',
            summary: (c.summary || '').substring(0, 180),
            exams: (c.exams || []).join(', '),
            salary: c.salaries?.[0] ? `₹${c.salaries[0].min}-${c.salaries[0].max}LPA` : '',
            routeLabels: (c.subjectRoutes || []).map(r => r.label || r.id).join('; '),
            skills: (c.skills || []).join(', '),
            routeElectives: routeElectives,
          });
        }
        if (node.children) node.children.forEach(collect);
      };
      if (landscape.children) landscape.children.forEach(collect);
    } catch (e) {}
  }
});

console.log(`Careers with electives: ${careersWithElectives.length}`);

// Build combo -> career IDs mapping
const comboCareers = {};
SUBJECT_COMBOS.forEach(combo => {
  const comboSet = new Set(combo.subjects);
  const matchedIds = [];
  careersWithElectives.forEach(career => {
    const hasMatch = career.routeElectives.some(route => {
      // All required subjects must be in combo
      if (route.allOf && route.allOf.length > 0) {
        const allRequired = route.allOf.every(req => comboSet.has(req));
        if (!allRequired) return false;
      }
      // At least min subjects from anyOf must be in combo
      if (route.anyOf && route.anyOf.length > 0) {
        const matched = route.anyOf.filter(opt => comboSet.has(opt)).length;
        if (matched < route.min) return false;
      }
      return true;
    });
    if (hasMatch) matchedIds.push(career.id);
  });
  comboCareers[combo.label] = matchedIds;
});

// Build career lookup (id -> metadata without electives)
const careerLookup = {};
careersWithElectives.forEach(c => {
  careerLookup[c.id] = {
    t: c.title, f: c.field, cat: c.category,
    s: c.summary, e: c.exams, sal: c.salary,
    r: c.routeLabels, sk: c.skills,
  };
});

// Write compact JS file
const outputPath = path.join(__dirname, '..', 'test-careers', 'src', 'data');
const content = `// Auto-generated compact career index
// Generated: ${new Date().toISOString()}

export const COMBO_CAREERS = ${JSON.stringify(comboCareers)};

export const CAREER_LOOKUP = ${JSON.stringify(careerLookup)};

export const SUBJECT_COMBOS = ${JSON.stringify(SUBJECT_COMBOS.map(c => ({ subjects: c.subjects, label: c.label })))};
`;

const filePath = path.join(outputPath, 'careerData.js');
fs.writeFileSync(filePath, content);

const stats = fs.statSync(filePath);
console.log(`\nWritten: ${filePath}`);
console.log(`Size: ${(stats.size / 1024).toFixed(1)} KB`);
console.log(`Combos: ${Object.keys(comboCareers).length}`);
console.log(`Unique careers indexed: ${new Set(Object.values(comboCareers).flat()).size}`);

// Print combo summary
Object.entries(comboCareers).forEach(([label, ids]) => {
  console.log(`  ${label}: ${ids.length} careers`);
});