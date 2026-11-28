// Subject Master Data - NEP 2020 Class 11-12 structure
// Slot 1: Language | Slots 3-5: 3 Electives | Slot 6: 1 Additional

export const SUBJECTS = {
  // Slot 1: Languages (CBSE Class 11-12 roster)
  languages: [
    { id: 'LANG_ENGLISH_CORE', name: 'English Core', code: '301' },
    { id: 'LANG_ENGLISH_ELECTIVE', name: 'English Elective', code: '001' },
    { id: 'LANG_HINDI_CORE', name: 'Hindi Core', code: '302' },
    { id: 'LANG_HINDI_ELECTIVE', name: 'Hindi Elective', code: '002' },
    { id: 'LANG_SANSKRIT', name: 'Sanskrit', code: '303' },
    { id: 'LANG_TAMIL', name: 'Tamil', code: '304' },
    { id: 'LANG_TELUGU', name: 'Telugu', code: '305' },
    { id: 'LANG_BENGALI', name: 'Bengali', code: '306' },
    { id: 'LANG_MARATHI', name: 'Marathi', code: '307' },
    { id: 'LANG_GUJARATI', name: 'Gujarati', code: '308' },
    { id: 'LANG_KANNADA', name: 'Kannada', code: '309' },
    { id: 'LANG_MALAYALAM', name: 'Malayalam', code: '310' },
    { id: 'LANG_PUNJABI', name: 'Punjabi', code: '311' },
    { id: 'LANG_URDU', name: 'Urdu', code: '312' },
    { id: 'LANG_ASSAMESE', name: 'Assamese', code: '313' },
    { id: 'LANG_ODIA', name: 'Odia', code: '314' },
  ],

  // Academic Electives (for slots 3-5)
  academic: [
    { id: 'SUB_MATH', name: 'Mathematics', code: '041', category: 'academic' },
    { id: 'SUB_APP_MATH', name: 'Applied Mathematics', code: '241', category: 'academic' },
    { id: 'SUB_PHYSICS', name: 'Physics', code: '042', category: 'academic' },
    { id: 'SUB_CHEMISTRY', name: 'Chemistry', code: '043', category: 'academic' },
    { id: 'SUB_BIOLOGY', name: 'Biology', code: '044', category: 'academic' },
    { id: 'SUB_BIOTECH', name: 'Biotechnology', code: '045', category: 'academic' },
    { id: 'SUB_ENG_GRAPHICS', name: 'Engineering Graphics', code: '046', category: 'academic' },
    { id: 'SUB_PE', name: 'Physical Education', code: '048', category: 'academic' },
    { id: 'SUB_FINE_ARTS', name: 'Fine Arts / Painting', code: '049', category: 'academic' },
    { id: 'SUB_ECONOMICS', name: 'Economics', code: '030', category: 'academic' },
    { id: 'SUB_HISTORY', name: 'History', code: '027', category: 'academic' },
    { id: 'SUB_POLITICAL_SCIENCE', name: 'Political Science', code: '028', category: 'academic' },
    { id: 'SUB_GEOGRAPHY', name: 'Geography', code: '029', category: 'academic' },
    { id: 'SUB_ACCOUNTANCY', name: 'Accountancy', code: '055', category: 'academic' },
    { id: 'SUB_BUSINESS_STUDIES', name: 'Business Studies', code: '054', category: 'academic' },
    { id: 'SUB_ENTREPRENEURSHIP', name: 'Entrepreneurship', code: '066', category: 'academic' },
    { id: 'SUB_PSYCHOLOGY', name: 'Psychology', code: '037', category: 'academic' },
    { id: 'SUB_SOCIOLOGY', name: 'Sociology', code: '039', category: 'academic' },
    { id: 'SUB_HOME_SCIENCE', name: 'Home Science', code: '064', category: 'academic' },
    { id: 'SUB_CS', name: 'Computer Science', code: '083', category: 'academic' },
    { id: 'SUB_IP', name: 'Informatics Practices', code: '065', category: 'academic' },
    { id: 'SUB_LEGAL_STUDIES', name: 'Legal Studies', code: '074', category: 'academic' },
  ],

  // Skill Subjects (for slot 6 - additional)
  skill: [
    { id: 'SUB_AI', name: 'Artificial Intelligence', code: '843', category: 'skill' },
    { id: 'SUB_DATA_SCIENCE', name: 'Data Science', code: '844', category: 'skill' },
    { id: 'SUB_FINANCIAL_MARKETS', name: 'Financial Markets Management', code: '805', category: 'skill' },
    { id: 'SUB_MARKETING', name: 'Marketing', code: '812', category: 'skill' },
    { id: 'SUB_BANKING', name: 'Banking', code: '811', category: 'skill' },
    { id: 'SUB_INSURANCE', name: 'Insurance', code: '814', category: 'skill' },
    { id: 'SUB_TAXATION', name: 'Taxation', code: '822', category: 'skill' },
    { id: 'SUB_COST_ACCOUNTING', name: 'Cost Accounting', code: '823', category: 'skill' },
    { id: 'SUB_BUSINESS_ADMIN', name: 'Business Administration', code: '833', category: 'skill' },
    { id: 'SUB_DESIGN', name: 'Design', code: '830', category: 'skill' },
    { id: 'SUB_FASHION_STUDIES', name: 'Fashion Studies', code: '837', category: 'skill' },
    { id: 'SUB_MASS_MEDIA', name: 'Mass Media Studies', code: '835', category: 'skill' },
    { id: 'SUB_MULTIMEDIA', name: 'Multimedia', code: '821', category: 'skill' },
    { id: 'SUB_TOURISM', name: 'Tourism', code: '806', category: 'skill' },
    { id: 'SUB_HEALTHCARE', name: 'Healthcare', code: '813', category: 'skill' },
    { id: 'SUB_FOOD_PRODUCTION', name: 'Food Production', code: '809', category: 'skill' },
    { id: 'SUB_FOOD_NUTRITION', name: 'Food Nutrition & Dietetics', code: '834', category: 'skill' },
    { id: 'SUB_GEOSPATIAL_TECH', name: 'Geospatial Technology', code: '818', category: 'skill' },
    { id: 'SUB_WEB_APPS', name: 'Web Applications', code: '803', category: 'skill' },
    { id: 'SUB_ELECTRONICS_TECH', name: 'Electronics Technology', code: '820', category: 'skill' },
    { id: 'SUB_ELECTRICAL_TECH', name: 'Electrical Technology', code: '819', category: 'skill' },
    { id: 'SUB_AGRICULTURE', name: 'Agriculture', code: '808', category: 'skill' },
    { id: 'SUB_YOGA', name: 'Yoga', code: '841', category: 'skill' },
    { id: 'SUB_ECCE', name: 'Early Childhood Care & Education', code: '842', category: 'skill' },
    { id: 'SUB_DESIGN_THINKING', name: 'Design Thinking & Innovation', code: '848', category: 'skill' },
  ]
};

// Exclusive Groups (cannot pick both)
export const EXCLUSIVE_GROUPS = [
  { subjects: ['SUB_MATH', 'SUB_APP_MATH'], label: 'Mathematics vs Applied Mathematics' },
  { subjects: ['SUB_CS', 'SUB_IP'], label: 'Computer Science vs Informatics Practices' },
  { subjects: ['SUB_BUSINESS_STUDIES', 'SUB_BUSINESS_ADMIN'], label: 'Business Studies vs Business Administration' },
];

// NEP 2020 Slot Rules
export const SLOT_RULES = {
  electiveCount: 3,      // slots 3, 4, 5
  additionalCount: 1,    // slot 6
};

// Helper to get subject name
export const getSubjectName = (id) => {
  const all = [...SUBJECTS.academic, ...SUBJECTS.skill];
  const found = all.find(s => s.id === id);
  if (found) return found.name;
  const lang = SUBJECTS.languages.find(l => l.id === id);
  return lang ? lang.name : id;
};

// Check if selection violates exclusive groups
export const checkExclusiveGroups = (selected) => {
  const violations = [];
  EXCLUSIVE_GROUPS.forEach(group => {
    const picked = group.subjects.filter(s => selected.includes(s));
    if (picked.length > 1) {
      violations.push(`${group.label}: cannot select both ${picked.map(getSubjectName).join(' & ')}`);
    }
  });
  return violations;
};

// Validate 3 electives
export const validateElectives = (electives) => {
  const violations = [];
  
  if (electives.length !== SLOT_RULES.electiveCount) {
    violations.push(`Select exactly ${SLOT_RULES.electiveCount} electives (currently ${electives.length})`);
  }
  
  violations.push(...checkExclusiveGroups(electives));
  
  return { valid: violations.length === 0, violations };
};

// Validate additional subject
export const validateAdditional = (additional, electives) => {
  const violations = [];
  
  if (!additional) {
    violations.push('Select 1 additional subject');
  }
  
  // Additional can't duplicate an elective
  if (additional && electives.includes(additional)) {
    violations.push(`${getSubjectName(additional)} is already selected as an elective`);
  }
  
  // Check exclusive groups with additional included
  const allSelected = [...electives, additional].filter(Boolean);
  violations.push(...checkExclusiveGroups(allSelected));
  
  return { valid: violations.length === 0, violations };
};

// Validate full selection
export const validateSelection = (language, electives, additional) => {
  const violations = [];
  
  if (!language) violations.push('Select a first language');
  
  const electiveCheck = validateElectives(electives);
  violations.push(...electiveCheck.violations);
  
  const additionalCheck = validateAdditional(additional, electives);
  violations.push(...additionalCheck.violations);
  
  return { valid: violations.length === 0, violations };
};