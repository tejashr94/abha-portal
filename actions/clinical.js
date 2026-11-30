'use server';
// Unit III: Forms, validation, file upload, data mutations
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { hasConsent } from '@/lib/access';
import { saveFile } from '@/lib/upload';
import { validateRecord, parseDrugs } from '@/lib/validate';

const s = (fd, k) => String(fd.get(k) ?? '').trim();
const num = (v) => (v === '' ? undefined : Number(v));
function build(fd) {
  const d = { title: s(fd, 'title'), type: s(fd, 'type'), diagnosis: s(fd, 'diagnosis'), notes: s(fd, 'notes') };
  const v = Object.fromEntries(['sys', 'dia', 'hr', 'temp', 'spo2', 'weight'].map((k) => [k, s(fd, k)]));
  return { d, v };
}
const clean = (v) => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, num(x)]).filter(([, x]) => x !== undefined));

export async function addRecord(prev, fd) {
  const u = await requireUser(['doctor']);
  const patient_id = s(fd, 'patient_id');
  if (!(await hasConsent(u.id, patient_id))) return { error: 'No active patient consent.' };
  const { d, v } = build(fd);
  const err = validateRecord({ ...d, ...v }); if (err) return { error: err };
  let f; try { f = await saveFile(fd.get('file')); } catch (e) { return { error: e.message }; }
  await db.insert('records', { patient_id, doctor_id: u.id, institution_id: u.institution_id, ...d, vitals: clean(v), date: new Date().toISOString().slice(0, 10), source: 'doctor', ...(f || {}) });
  await db.log(u, 'ADD_RECORD', d.title, patient_id);
  revalidatePath(`/dashboard/patients/${patient_id}`); revalidatePath('/dashboard/records');
  return { ok: 'Record saved to the patient\'s ABHA timeline.' };
}
export async function uploadOwnRecord(prev, fd) {
  const u = await requireUser(['patient']);
  const { d } = build(fd);
  const err = validateRecord(d); if (err) return { error: err };
  let f = null;
  try { f = await saveFile(fd.get('file')); } catch (e) { return { error: e.message }; }
  await db.insert('records', {
    patient_id: u.id,
    doctor_id: null,
    institution_id: null,
    ...d,
    vitals: {},
    date: s(fd, 'date') || new Date().toISOString().slice(0, 10),
    source: 'patient',
    ...(f || {}),
  });
  await db.log(u, 'UPLOAD_RECORD', d.title, u.id);
  revalidatePath('/dashboard/records'); revalidatePath('/dashboard');
  return { ok: f ? 'Document uploaded to your health locker.' : 'Record saved to your health locker.' };
}
export async function deleteRecord(id) {
  const u = await requireUser(['patient']);
  const r = await db.get('records', id);
  if (!r || r.patient_id !== u.id || r.source !== 'patient') return;
  await db.remove('records', id); await db.log(u, 'DELETE_RECORD', r.title, u.id);
  revalidatePath('/dashboard/records');
}
export async function prescribe(prev, fd) {
  const u = await requireUser(['doctor']);
  const patient_id = s(fd, 'patient_id');
  if (!(await hasConsent(u.id, patient_id))) return { error: 'No active patient consent.' };
  const p = parseDrugs(fd.get('drugs')); if (p.error) return { error: p.error };
  await db.insert('prescriptions', { patient_id, doctor_id: u.id, record_id: null, items: p.items, status: 'pending', pharmacy_id: null, date: new Date().toISOString().slice(0, 10) });
  await db.log(u, 'PRESCRIBE', `${p.items.length} item(s)`, patient_id);
  revalidatePath(`/dashboard/patients/${patient_id}`); revalidatePath('/dashboard/prescriptions');
  return { ok: 'Prescription issued. Any ABHA-linked pharmacy can now dispense it.' };
}
export async function orderLab(prev, fd) {
  const u = await requireUser(['doctor']);
  const patient_id = s(fd, 'patient_id');
  if (!(await hasConsent(u.id, patient_id))) return { error: 'No active patient consent.' };
  const test = s(fd, 'test'); if (test.length < 2) return { error: 'Enter a test name.' };
  await db.insert('lab_reports', { patient_id, doctor_id: u.id, lab_id: s(fd, 'lab_id'), test, status: 'ordered', result: null, flag: null, file_name: null, date: new Date().toISOString().slice(0, 10) });
  await db.log(u, 'ORDER_LAB', test, patient_id);
  revalidatePath(`/dashboard/patients/${patient_id}`); revalidatePath('/dashboard/labs');
  return { ok: `${test} ordered.` };
}
export async function dispense(id) {
  const u = await requireUser(['pharmacy']);
  const rx = await db.get('prescriptions', id);
  if (!rx || rx.status !== 'pending') return;
  await db.update('prescriptions', id, { status: 'dispensed', pharmacy_id: u.id });
  await db.log(u, 'DISPENSE', id, rx.patient_id);
  revalidatePath('/dashboard/dispense'); revalidatePath('/dashboard');
}
export async function submitLabResult(prev, fd) {
  const u = await requireUser(['lab']);
  const id = s(fd, 'id'); const rep = await db.get('lab_reports', id);
  if (!rep || rep.lab_id !== u.id) return { error: 'Order not found.' };
  const result = s(fd, 'result'); if (result.length < 3) return { error: 'Enter the result summary.' };
  let f; try { f = await saveFile(fd.get('file')); } catch (e) { return { error: e.message }; }
  await db.update('lab_reports', id, { status: 'completed', result, flag: s(fd, 'flag') || 'normal', ...(f ? { file_name: f.file_name, file_url: f.file_url } : {}) });
  await db.log(u, 'LAB_RESULT', rep.test, rep.patient_id);
  revalidatePath('/dashboard/lab-orders'); revalidatePath('/dashboard');
  return { ok: 'Result published to the patient record.' };
}
