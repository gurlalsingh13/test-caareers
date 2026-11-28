import React, { useState, useMemo } from 'react';
import {
  SUBJECTS,
  SLOT_RULES,
  getSubjectName,
  validateSelection,
  validateElectives,
  validateAdditional,
  checkExclusiveGroups,
} from './data/subjects';
import { filterCareers, getFields, getCategories, getTotalCareers } from './data/careers';
import './App.css';

function SubjectCard({ subject, selected, onToggle, disabled, type }) {
  const isSkill = subject.category === 'skill' || type === 'skill';
  return (
    <div className={`subject-card ${selected ? 'selected' : ''} ${disabled ? 'disabled' : ''} ${isSkill ? 'skill' : 'academic'}`}>
      <label>
        <input
          type="checkbox"
          checked={selected}
          onChange={() => !disabled && onToggle(subject.id)}
          disabled={disabled}
        />
        <span className="subject-name">{subject.name}</span>
        <span className="subject-code">Code: {subject.code}</span>
        {isSkill && <span className="subject-category">Skill</span>}
      </label>
    </div>
  );
}

function LanguageCard({ language, selected, onSelect }) {
  return (
    <div className={`subject-card ${selected ? 'selected' : ''} language`}>
      <label>
        <input
          type="radio"
          name="language"
          checked={selected}
          onChange={() => onSelect(language.id)}
        />
        <span className="subject-name">{language.name}</span>
        <span className="subject-code">Code: {language.code}</span>
        <span className="subject-category">Language</span>
      </label>
    </div>
  );
}

function CareerCard({ career, onClick }) {
  return (
    <div className="career-card" onClick={() => onClick(career)}>
      <div className="career-header">
        <h3>{career.title}</h3>
        <span className="career-field">{career.field}</span>
      </div>
      {career.category && <span className="career-category">{career.category}</span>}
      {career.summary && <p className="career-summary">{career.summary}</p>}
      <div className="career-meta">
        {career.exams && <div className="meta-item"><strong>Exams:</strong> {career.exams}</div>}
        {career.salary && <div className="meta-item"><strong>Salary:</strong> ₹{career.salary} LPA</div>}
      </div>
      <div className="career-hint">Click to see subject routes →</div>
    </div>
  );
}

function CareerDetail({ career, onClose, selectedSubjects }) {
  const selectedSet = new Set(selectedSubjects);
  
  // Check which routes match the selected subjects
  const routeMatches = (career.routes || []).map(route => {
    let matches = true;
    if (route.allOf && route.allOf.length > 0) {
      matches = route.allOf.every(req => selectedSet.has(req));
    }
    if (matches && route.anyOf && route.anyOf.length > 0) {
      const matched = route.anyOf.filter(opt => selectedSet.has(opt)).length;
      matches = matched >= route.min;
    }
    return { ...route, matches };
  });
  
  const matchingRoutes = routeMatches.filter(r => r.matches);
  const otherRoutes = routeMatches.filter(r => !r.matches);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-header">
          <h2>{career.title}</h2>
          <div className="modal-tags">
            <span className="career-field">{career.field}</span>
            {career.category && <span className="career-category">{career.category}</span>}
          </div>
        </div>

        {career.summary && <p className="modal-summary">{career.summary}</p>}
        
        <div className="modal-meta">
          {career.exams && <div><strong>Exams:</strong> {career.exams}</div>}
          {career.salary && <div><strong>Salary:</strong> ₹{career.salary} LPA</div>}
          {career.skills && <div><strong>Skills:</strong> {career.skills}</div>}
        </div>

        {/* Matching Routes */}
        <div className="routes-section">
          <h3>✅ Your Routes ({matchingRoutes.length})</h3>
          <p className="route-hint">These routes are open to you based on your selected subjects:</p>
          {matchingRoutes.map((route, i) => (
            <div key={i} className="route-card matching">
              <div className="route-label">{route.label}</div>
              <div className="route-subjects">
                {route.allOf && route.allOf.length > 0 && (
                  <div><strong>Required (all):</strong> {route.allOf.map(s => getSubjectName(s)).join(', ')}</div>
                )}
                {route.anyOf && route.anyOf.length > 0 && (
                  <div><strong>Any {route.min} of:</strong> {route.anyOf.map(s => getSubjectName(s)).join(', ')}</div>
                )}
                {(!route.allOf || route.allOf.length === 0) && (!route.anyOf || route.anyOf.length === 0) && (
                  <div className="no-requirements">No specific subject requirements</div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Other Routes */}
        {otherRoutes.length > 0 && (
          <div className="routes-section other-routes">
            <h3>Other Routes ({otherRoutes.length})</h3>
            <p className="route-hint">These routes require different subjects:</p>
            {otherRoutes.map((route, i) => (
              <div key={i} className="route-card">
                <div className="route-label">{route.label}</div>
                <div className="route-subjects">
                  {route.allOf && route.allOf.length > 0 && (
                    <div><strong>Required (all):</strong> {route.allOf.map(s => getSubjectName(s)).join(', ')}</div>
                  )}
                  {route.anyOf && route.anyOf.length > 0 && (
                    <div><strong>Any {route.min} of:</strong> {route.anyOf.map(s => getSubjectName(s)).join(', ')}</div>
                  )}
                  {(!route.allOf || route.allOf.length === 0) && (!route.anyOf || route.anyOf.length === 0) && (
                    <div className="no-requirements">No specific subject requirements</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  // Step 1: Language
  const [language, setLanguage] = useState('');
  // Step 2: 3 Electives
  const [electives, setElectives] = useState([]);
  // Step 3: 1 Additional
  const [additional, setAdditional] = useState('');
  // Navigation
  const [step, setStep] = useState(1);
  const [showViolations, setShowViolations] = useState(false);
  // Results
  const [fieldFilter, setFieldFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [selectedCareer, setSelectedCareer] = useState(null);

  // Validation
  const electiveValidation = useMemo(() => validateElectives(electives), [electives]);
  const additionalValidation = useMemo(() => validateAdditional(additional, electives), [additional, electives]);
  const fullValidation = useMemo(() => validateSelection(language, electives, additional), [language, electives, additional]);

  // Careers
  const allSubjects = useMemo(() => {
    const subjects = [...electives];
    if (additional) subjects.push(additional);
    return subjects;
  }, [electives, additional]);

  const allCareers = useMemo(() => {
    if (allSubjects.length === 0) return [];
    return filterCareers(allSubjects);
  }, [allSubjects]);

  const displayedCareers = useMemo(() => {
    let filtered = allCareers;
    if (fieldFilter) filtered = filtered.filter(c => c.field === fieldFilter);
    if (categoryFilter) filtered = filtered.filter(c => c.category === categoryFilter);
    return filtered;
  }, [allCareers, fieldFilter, categoryFilter]);

  // Handlers
  const handleLanguageSelect = (langId) => setLanguage(langId);

  const handleElectiveToggle = (subjectId) => {
    setElectives(prev => {
      if (prev.includes(subjectId)) {
        return prev.filter(s => s !== subjectId);
      }
      if (prev.length >= SLOT_RULES.electiveCount) {
        return prev; // max reached
      }
      return [...prev, subjectId];
    });
  };

  const handleAdditionalSelect = (subjectId) => {
    setAdditional(subjectId === additional ? '' : subjectId);
  };

  const handleNext = () => {
    setShowViolations(false);
    if (step === 1 && language) setStep(2);
    else if (step === 2 && electiveValidation.valid) setStep(3);
    else if (step === 3 && fullValidation.valid) setStep(4);
    else setShowViolations(true);
  };

  const handleBack = () => {
    setShowViolations(false);
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleRestart = () => {
    setLanguage('');
    setElectives([]);
    setAdditional('');
    setStep(1);
    setShowViolations(false);
    setFieldFilter('');
    setCategoryFilter('');
  };

  // Check if additional subject is already in electives
  const additionalOptions = useMemo(() => {
    const all = [...SUBJECTS.academic, ...SUBJECTS.skill];
    return all.filter(s => !electives.includes(s.id));
  }, [electives]);

  const electiveConflicts = useMemo(() => checkExclusiveGroups(electives), [electives]);

  return (
    <div className="app">
      <header className="header">
        <h1>Career Path Finder</h1>
        <p className="subtitle">Select your Class 11-12 subjects (NEP 2020) to find matching careers from {getTotalCareers().toLocaleString()} total</p>
      </header>

      <main className="main">
        {/* Progress */}
        <div className="progress-bar">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <span className="step-num">1</span> Language
          </div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <span className="step-num">2</span> 3 Electives
          </div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <span className="step-num">3</span> 1 Additional
          </div>
          <div className={`step ${step >= 4 ? 'active' : ''}`}>
            <span className="step-num">4</span> Careers
          </div>
        </div>

        {/* Step 1: Language */}
        {step === 1 && (
          <div className="step-container">
            <h2>Step 1: Choose First Language</h2>
            <p className="hint">Select ONE language. This fills NEP Slot 1.</p>
            <div className="subject-grid">
              {SUBJECTS.languages.map(lang => (
                <LanguageCard
                  key={lang.id}
                  language={lang}
                  selected={language === lang.id}
                  onSelect={handleLanguageSelect}
                />
              ))}
            </div>
            <div className="actions">
              <button className="btn-primary" onClick={handleNext} disabled={!language}>
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: 3 Electives */}
        {step === 2 && (
          <div className="step-container">
            <h2>Step 2: Choose 3 Electives</h2>
            <p className="hint">
              First Language: <strong>{getSubjectName(language)}</strong>. 
              Now pick exactly <strong>{SLOT_RULES.electiveCount} elective subjects</strong> (NEP Slots 3, 4, 5).
            </p>

            {(showViolations || (electives.length > 0 && !electiveValidation.valid)) && electiveValidation.violations.length > 0 && (
              <div className="violations">
                <h4>⚠ Please fix:</h4>
                <ul>{electiveValidation.violations.map((v, i) => <li key={i}>{v}</li>)}</ul>
              </div>
            )}

            {electiveConflicts.length > 0 && (
              <div className="exclusive-warning">
                <strong>⚠ Conflicts:</strong>
                <ul>{electiveConflicts.map((v, i) => <li key={i}>{v}</li>)}</ul>
              </div>
            )}

            <div className="selection-summary">
              <div className="summary-item">
                <span className="label">Electives selected:</span>
                <span className="value">{electives.length} / {SLOT_RULES.electiveCount}</span>
              </div>
            </div>

            <div className="subject-grid">
              {SUBJECTS.academic.map(sub => (
                <SubjectCard
                  key={sub.id}
                  subject={sub}
                  selected={electives.includes(sub.id)}
                  onToggle={handleElectiveToggle}
                  disabled={electives.length >= SLOT_RULES.electiveCount && !electives.includes(sub.id)}
                  type="academic"
                />
              ))}
            </div>

            <div className="actions">
              <button className="btn-secondary" onClick={handleBack}>← Back</button>
              <button className="btn-primary" onClick={handleNext} disabled={!electiveValidation.valid}>
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: 1 Additional */}
        {step === 3 && (
          <div className="step-container">
            <h2>Step 3: Choose 1 Additional Subject</h2>
            <p className="hint">
              Pick ONE additional subject (NEP Slot 6). This can be academic or skill-based.
            </p>

            {(showViolations || (additional && !additionalValidation.valid)) && additionalValidation.violations.length > 0 && (
              <div className="violations">
                <h4>⚠ Please fix:</h4>
                <ul>{additionalValidation.violations.map((v, i) => <li key={i}>{v}</li>)}</ul>
              </div>
            )}

            <div className="selection-summary">
              <div className="summary-item">
                <span className="label">Your 3 Electives:</span>
                <span className="value">{electives.map(getSubjectName).join(', ')}</span>
              </div>
            </div>

            {/* Academic additional options */}
            <div className="subject-section">
              <h3>Academic Subjects</h3>
              <div className="subject-grid">
                {SUBJECTS.academic.filter(s => !electives.includes(s.id)).map(sub => (
                  <SubjectCard
                    key={sub.id}
                    subject={sub}
                    selected={additional === sub.id}
                    onToggle={handleAdditionalSelect}
                    disabled={false}
                    type="academic"
                  />
                ))}
              </div>
            </div>

            {/* Skill additional options */}
            <div className="subject-section">
              <h3>Skill Subjects</h3>
              <div className="subject-grid">
                {SUBJECTS.skill.map(sub => (
                  <SubjectCard
                    key={sub.id}
                    subject={sub}
                    selected={additional === sub.id}
                    onToggle={handleAdditionalSelect}
                    disabled={false}
                    type="skill"
                  />
                ))}
              </div>
            </div>

            <div className="actions">
              <button className="btn-secondary" onClick={handleBack}>← Back</button>
              <button className="btn-primary" onClick={handleNext} disabled={!fullValidation.valid}>
                Find Careers →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Results */}
        {step === 4 && (
          <div className="step-container results">
            <div className="results-header">
              <h2>Matching Careers</h2>
              <p className="result-count">
                Found <strong>{allCareers.length}</strong> careers matching your subjects
              </p>
              <button className="btn-secondary restart" onClick={handleRestart}>
                ← Start Over
              </button>
            </div>

            {/* Subject Summary */}
            <div className="stream-info">
              <strong>Your Subjects:</strong> {getSubjectName(language)}
              {electives.length > 0 && ` + ${electives.map(getSubjectName).join(', ')}`}
              {additional && ` + ${getSubjectName(additional)} (Additional)`}
            </div>

            {/* Filters */}
            <div className="filters">
              <select className="filter-select" value={fieldFilter} onChange={(e) => setFieldFilter(e.target.value)}>
                <option value="">All Fields</option>
                {[...new Set(allCareers.map(c => c.field))].sort().map(f => (
                  <option key={f} value={f}>{f.charAt(0).toUpperCase() + f.slice(1)}</option>
                ))}
              </select>
              <select className="filter-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="">All Categories</option>
                {[...new Set(allCareers.map(c => c.category))].sort().map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Career List */}
            {displayedCareers.length === 0 ? (
              <div className="no-results">
                <p>No careers found for your subject combination.</p>
                <p className="hint">Try changing your electives or additional subject.</p>
              </div>
            ) : (
              <div className="career-list">
                {displayedCareers.map(career => (
                  <CareerCard key={career.id} career={career} onClick={setSelectedCareer} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Career Detail Modal */}
        {selectedCareer && (
          <CareerDetail
            career={selectedCareer}
            onClose={() => setSelectedCareer(null)}
            selectedSubjects={allSubjects}
          />
        )}
      </main>
    </div>
  );
}

export default App;