// Consent-based access: doctors only see a patient's data while an active, unexpired consent exists.
import { db } from './db';

export async function hasConsent(doctorId, patientId) {
  const cs = await db.list('consents', { doctor_id: doctorId, patient_id: patientId });
  return cs.some((c) => c.status === 'active' && (!c.expires || new Date(c.expires) > new Date()));
}
export async function canViewPatient(user, patientId) {
  if (user.role === 'patient') return user.id === patientId;
  if (user.role === 'doctor') return hasConsent(user.id, patientId);
  return false;
}
export async function canViewRecord(user, rec) {
  if (user.role === 'patient') return rec.patient_id === user.id;
  if (user.role === 'doctor') return rec.doctor_id === user.id || (await hasConsent(user.id, rec.patient_id));
  return false;
}
