// Allowed departments list - add/remove departments as needed
const ALLOWED_DEPARTMENTS = [
  'pedodontics',
  'periodontics',
  'oral',
  'general',
  'generaldentistry',
  'publichealthdentistry',
  'dentalassistant',
  'internaldepartment',
];

export const isDepartmentAllowed = (deptKey) => {
  if (!deptKey) return true;
  const normalized = String(deptKey).trim().toLowerCase().replace(/[\s_-]+/g, '');
  return ALLOWED_DEPARTMENTS.some(
    (allowed) => normalized === String(allowed).toLowerCase().replace(/[\s_-]+/g, '')
  );
};
