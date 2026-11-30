'use server';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth';

const days = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

/** Doctor asks a patient for access (pending until the patient approves). */
export async function requestAccess(patientId) {
  const u = await requireUser(['doctor']);
  const ex = (await db.list('consents', { doctor_id: u.id, patient_id: patientId })).find((c) => ['pending', 'active'].includes(c.status));
  if (!ex) { await db.insert('consents', { patient_id: patientId, doctor_id: u.id, scope: 'Full record', status: 'pending', expires: null, emergency: false }); await db.log(u, 'REQUEST_ACCESS', patientId, patientId); }
  revalidatePath('/dashboard/patients');
}
/** Break-glass: time-boxed (24 h) access with a mandatory reason; fully audited and visible to the patient. */
export async function emergencyAccess(patientId, prev, fd) {
  const u = await requireUser(['doctor']);
  const reason = String(fd.get('reason') || '').trim();
  if (reason.length < 10) return { error: 'Please give a clear clinical reason (min 10 characters).' };
  await db.insert('consents', { patient_id: patientId, doctor_id: u.id, scope: `Emergency: ${reason}`, status: 'active', expires: days(1), emergency: true });
  await db.log(u, 'EMERGENCY_ACCESS', reason, patientId);
  revalidatePath(`/dashboard/patients/${patientId}`);
  return { ok: 'Emergency access granted for 24 hours and logged.' };
}
/** Patient approves / denies / revokes. */
export async function respondConsent(id, status) {
  const u = await requireUser(['patient']);
  const c = await db.get('consents', id);
  if (!c || c.patient_id !== u.id || !['active', 'denied', 'revoked'].includes(status)) return;
  await db.update('consents', id, { status, expires: status === 'active' ? days(365) : c.expires });
  await db.log(u, `CONSENT_${status.toUpperCase()}`, c.doctor_id, u.id);
  revalidatePath('/dashboard/consents'); revalidatePath('/dashboard');
}
/** Patient proactively grants a doctor access. */
export async function grantConsent(prev, fd) {
  const u = await requireUser(['patient']);
  const doctor_id = String(fd.get('doctor_id') || '');
  const d = await db.get('users', doctor_id);
  if (!d || d.role !== 'doctor') return { error: 'Choose a doctor.' };
  const ex = (await db.list('consents', { doctor_id, patient_id: u.id })).find((c) => ['pending', 'active'].includes(c.status));
  if (ex) return { error: 'This doctor already has (or has requested) access.' };
  await db.insert('consents', { patient_id: u.id, doctor_id, scope: String(fd.get('scope') || 'Full record'), status: 'active', expires: days(Number(fd.get('days')) || 90), emergency: false });
  await db.log(u, 'CONSENT_GRANTED', d.name, u.id);
  revalidatePath('/dashboard/consents');
  return { ok: `Access granted to ${d.name}.` };
}
