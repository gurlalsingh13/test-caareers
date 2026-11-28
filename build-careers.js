const fs = require('fs');
const path = require('path');

// Field landscape files to load
const FIELD_FILES = [
  'agriculture',
  'health', 
  'finance',
  'hospitality',
  'humanities',
  'technology',
  'psychology',
  'sports',
  'law',
  'business',
  'media',
  'engineering',
  'design'
];

const dataDir = path.join(__dirname, '..', 'frontend', 'src', 'data_new');
const outputDir = path.join(__dirname, '..', 'test-careers', 'src', 'data');

// Parse a landscape file and extract careers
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
    if (jsonStr) {
      jsonStr = jsonStr.replace(/FIT\.\w+/g, '{}').replace(/ROUTE/g, '[]').replace(/\"route\":\s*\[\]/g, '\"route\": []');
    }
  } else if (fieldName === 'design') {
    jsonStr = landscapeStr.replace(/^export (const|default) \w+ = /, '').trim().replace(/;\s*$/, '');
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
        const career = node.career || node.career;
        careers.push({
          id: career.id,
          title: career.title,
          field: fieldName,
          category: career.category,
          subjectRoutes: career.subjectRoutes || [],
          summary: career.summary,
          skills: career.skills,
          salaries: career.salaries,
          exams: career.exams,
        });
      }
      if (node.children) node.children.forEach(collect);
    };
    
    if (landscape.children) landscape.children.forEach(collect);
    return careers;
  } catch (e) {
    console.warn(`Failed to parse ${fieldName}:`, e.message);
    return [];
  }
};

// Main
const allCareers = [];

FIELD_FILES.forEach(field => {
  const filePath = path.join(dataDir, field, 'landscape.js');
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8');
    const careers = parseLandscape(content, field);
    allCareers.push(...careers);
    console.log(`${field}: ${careers.length} careers`);
  } else {
    console.warn(`File not found: ${filePath}`);
  }
});

console.log(`\nTotal careers extracted: ${allCareers.length}`);

// Write to JSON file
const outputPath = path.join(outputDir, 'careers.json');
fs.writeFileSync(outputPath, JSON.stringify(allCareers, null, 2));
console.log(`Written to ${outputPath}`);

// Also create a JS module export
const jsOutputPath = path.join(outputDir, 'careersData.js');
const jsContent = `// Auto-generated career data\nexport const CAREERS_DATA = ${JSON.stringify(allCareers, null, 2)};\n`;
fs.writeFileSync(jsOutputPath, jsContent);
console.log(`Written to ${jsOutputPath}`);