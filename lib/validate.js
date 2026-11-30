// Unit IV/III: Data validation (shared by Server Actions and Route Handlers).
export const RECORD_TYPES = ['Consultation', 'Discharge Summary', 'Imaging', 'Vaccination', 'Procedure', 'Lab Document'];
export const FILE_MAX = 5 * 1024 * 1024;
export const FILE_TYPES = ['application/pdf', 'image/png', 'image/jpeg'];

export function validateLogin({ identifier, otp }) {
  if (identifier.length < 3) return 'Enter your ABHA number, ABHA address or user ID.';
  if (!/^\d{6}$/.test(otp)) return 'OTP must be exactly 6 digits.';
  return null;
}
export function validateRecord(d) {
  if (!d.title || d.title.trim().length < 3) return 'Title must be at least 3 characters.';
  if (!RECORD_TYPES.includes(d.type)) return 'Invalid record type.';
  const n = (v) => (v === '' || v == null ? null : Number(v));
  const rules = [['hr', 20, 250, 'Heart rate'], ['sys', 50, 260, 'Systolic BP'], ['dia', 30, 160, 'Diastolic BP'], ['temp', 90, 110, 'Temperature (°F)'], ['spo2', 50, 100, 'SpO2'], ['weight', 2, 400, 'Weight']];
  for (const [k, lo, hi, label] of rules) {
    const v = n(d[k]);
    if (v !== null && (Number.isNaN(v) || v < lo || v > hi)) return `${label} must be between ${lo} and ${hi}.`;
  }
  return null;
}
export function validateUser(d) {
  if (!d.name || d.name.trim().length < 3) return 'Name must be at least 3 characters.';
  if (!['patient', 'doctor', 'pharmacy', 'lab', 'admin'].includes(d.role)) return 'Select a valid role.';
  if (!/^[a-z0-9._-]{3,30}$/.test(d.username)) return 'Username: 3-30 chars, lowercase letters, digits, . _ -';
  if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return 'Enter a valid email address.';
  if (d.phone && !/^[6-9]\d{9}$/.test(d.phone)) return 'Phone must be a valid 10-digit Indian mobile number.';
  return null;
}
export function parseDrugs(text) {
  const items = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const [drug, dose, freq, days] = l.split(',').map((s) => s.trim());
    return { drug, dose: dose || '1 unit', freq: freq || 'OD', days: Number(days) || 5 };
  });
  if (!items.length) return { error: 'Add at least one drug (format: Drug, dose, frequency, days).' };
  if (items.some((i) => !i.drug || i.drug.length < 2)) return { error: 'Each line must start with a drug name.' };
  return { items };
}
