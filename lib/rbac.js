// Unit IV: Role-based access control - single source of truth for navigation, routes and permissions.
export const ROLES = ['patient', 'doctor', 'pharmacy', 'lab', 'admin'];
export const ROLE_META = {
  patient: { label: 'Patient', icon: '🧑‍🦱', tone: 'teal', color: 'from-teal-500 to-emerald-500', desc: 'Owns the record. Grants & revokes consent, uploads documents, views the access log.' },
  doctor: { label: 'Doctor', icon: '🩺', tone: 'blue', color: 'from-sky-500 to-indigo-500', desc: 'Searches patients by ABHA, reads records with consent, adds notes, prescribes and orders labs.' },
  pharmacy: { label: 'Pharmacy', icon: '💊', tone: 'violet', color: 'from-violet-500 to-fuchsia-500', desc: 'Sees only prescriptions to dispense. No access to clinical notes.' },
  lab: { label: 'Laboratory', icon: '🧪', tone: 'amber', color: 'from-amber-500 to-orange-500', desc: 'Receives lab orders and uploads results & report files.' },
  admin: { label: 'Administrator', icon: '🛡️', tone: 'red', color: 'from-rose-500 to-red-600', desc: 'Manages users, institutions and audits. Cannot read clinical content.' },
};

const home = { href: '/dashboard', label: 'Overview', icon: '🏠' };
const audit = { href: '/dashboard/audit', label: 'Access Log', icon: '🕵️' };
const profile = { href: '/dashboard/profile', label: 'Profile', icon: '🪪' };
export const NAV = {
  patient: [home, { href: '/dashboard/records', label: 'My Records', icon: '📄' }, { href: '/dashboard/prescriptions', label: 'Prescriptions', icon: '💊' }, { href: '/dashboard/labs', label: 'Lab Reports', icon: '🧪' }, { href: '/dashboard/consents', label: 'Consents', icon: '🔐' }, { href: '/dashboard/records/new', label: 'Upload Record', icon: '⬆️' }, audit, profile],
  doctor: [home, { href: '/dashboard/patients', label: 'Find Patient', icon: '🔎' }, { href: '/dashboard/records', label: 'My Records', icon: '📄' }, { href: '/dashboard/prescriptions', label: 'Prescriptions', icon: '💊' }, { href: '/dashboard/labs', label: 'Lab Orders', icon: '🧪' }, { href: '/dashboard/staff', label: 'Manage Staff', icon: '👥' }, audit, profile],
  pharmacy: [home, { href: '/dashboard/dispense', label: 'Dispense', icon: '💊' }, { href: '/dashboard/staff', label: 'Manage Staff', icon: '👥' }, audit, profile],
  lab: [home, { href: '/dashboard/lab-orders', label: 'Lab Orders', icon: '🧪' }, { href: '/dashboard/staff', label: 'Manage Staff', icon: '👥' }, audit, profile],
  admin: [home, { href: '/dashboard/admin/users', label: 'Users', icon: '👥' }, { href: '/dashboard/admin/institutions', label: 'Institutions', icon: '🏥' }, { href: '/dashboard/admin/roles', label: 'Role Matrix', icon: '🧩' }, audit, profile],
};

// Longest/most specific prefix first.
export const ROUTE_RULES = [
  ['/dashboard/admin', ['admin']],
  ['/dashboard/staff', ['doctor', 'pharmacy', 'lab']],
  ['/dashboard/patients', ['doctor']],
  ['/dashboard/dispense', ['pharmacy']],
  ['/dashboard/lab-orders', ['lab']],
  ['/dashboard/consents', ['patient']],
  ['/dashboard/records/new', ['patient']],
  ['/dashboard/records', ['patient', 'doctor']],
  ['/dashboard/prescriptions', ['patient', 'doctor']],
  ['/dashboard/labs', ['patient', 'doctor']],
];
export function allowed(role, path) {
  const rule = ROUTE_RULES.find(([p]) => path === p || path.startsWith(p + '/'));
  return !rule || rule[1].includes(role);
}

// columns: patient, doctor, pharmacy, lab, admin
export const MATRIX = [
  ['Own demographics / ABHA profile', 'RW', 'RW', 'RW', 'RW', 'RW'],
  ['Clinical records', 'R · upload', 'R · W (with consent)', '—', '—', '—'],
  ['Prescriptions', 'R', 'R · W', 'R · dispense', '—', '—'],
  ['Lab orders & reports', 'R', 'R · order', '—', 'R · upload result', '—'],
  ['Consent management', 'Grant / revoke', 'Request / emergency', '—', '—', '—'],
  ['Access log (audit)', 'Own record', 'Own actions', 'Own actions', 'Own actions', 'All'],
  ['User & institution management', '—', '—', '—', '—', 'CRUD'],
];
