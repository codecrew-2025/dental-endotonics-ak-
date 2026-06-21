import { dirname } from 'path';
import { fileURLToPath } from 'url';
const __dirname = dirname(fileURLToPath(import.meta.url));
const reports = await import('./routes/reports.js');
const normalizeDepartment = (value) => String(value || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
const testDepartments = [
  'Endodontics',
  'Endodontic',
  'Endotonics',
  'Conservative Dentistry and Endodontics',
  'conservativedentistry',
  'Periodontics',
  'ORAL MEDICINE AND RADIOLOGY'
];
for (const dept of testDepartments) {
  const normalized = normalizeDepartment(dept);
  const allowed = reports.getAllowedDepartmentKeysForUser({ role: 'chief-doctor', department: dept });
  console.log({ dept, normalized, allowed });
}
