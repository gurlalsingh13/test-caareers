const fs = require('fs');
const path = require('path');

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
        // Full route info including label and electives
        const routes = (c.subjectRoutes || []).map(r => {
          const e = r.electives || {};
          return {
            id: r.id,
            label: r.label || r.id,
            allOf: e.allOf || [],
            anyOf: e.anyOf || [],
            min: e.min || 0,
          };
        });
        careers.push({
          id: c.id,
          title: c.title,
          field: fieldName,
          category: c.category || '',
          summary: (c.summary || '').substring(0, 200),
          exams: (c.exams || []).slice(0, 4).join(', '),
          salary: c.salaries?.[0] ? `${c.salaries[0].min}-${c.salaries[0].max}` : '',
          skills: (c.skills || []).slice(0, 6).join(', '),
          routes: routes,
        });
      }
      if (node.children) node.children.forEach(collect);
    };
    if (landscape.children) landscape.children.forEach(collect);
    return careers;
  } catch (e) { return []; }
};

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

const outputPath = path.join(__dirname, '..', 'test-careers', 'src', 'data');
const content = `// Auto-generated from landscape files - ${allCareers.length} careers with full route info
export const CAREERS = ${JSON.stringify(allCareers)};
`;

const filePath = path.join(outputPath, 'careersData.js');
fs.writeFileSync(filePath, content);

const stats = fs.statSync(filePath);
console.log(`Written: ${filePath}`);
console.log(`Size: ${(stats.size / 1024).toFixed(1)} KB`);