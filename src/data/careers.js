// Real career data from landscape files
import { CAREERS } from './careersData';

// Filter careers based on selected subjects (electives + additional)
// A career matches if ANY of its subjectRoutes can be satisfied
export const filterCareers = (selectedSubjectIds) => {
  const selectedSet = new Set(selectedSubjectIds);
  
  return CAREERS.filter(career => {
    if (!career.routes || career.routes.length === 0) return false;
    
    return career.routes.some(route => {
      // Check allOf (required subjects - ALL must be present)
      if (route.allOf && route.allOf.length > 0) {
        const allRequired = route.allOf.every(req => selectedSet.has(req));
        if (!allRequired) return false;
      }
      
      // Check anyOf with min (at least min subjects from anyOf must be present)
      if (route.anyOf && route.anyOf.length > 0) {
        const matched = route.anyOf.filter(opt => selectedSet.has(opt)).length;
        if (matched < route.min) return false;
      }
      
      return true;
    });
  });
};

// Get unique fields from careers
export const getFields = (careers) => {
  return [...new Set(careers.map(c => c.field))].sort();
};

// Get unique categories
export const getCategories = (careers) => {
  return [...new Set(careers.map(c => c.category).filter(Boolean))].sort();
};

// Get all careers count
export const getTotalCareers = () => CAREERS.length;