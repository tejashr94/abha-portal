// REST: GET /api/records?type=  |  POST /api/records  (JSON)
import { db } from '@/lib/db';
import { getUser } from '@/lib/auth';
import { hasConsent } from '@/lib/access';
import { validateRecord } from '@/lib/validate';

export const dynamic = 'force-dynamic';
const deny = (s, m) => Response.json({ error: m }, { status: s });

export async function GET(req) {
  const u = await getUser(); if (!u) return deny(401, 'Unauthenticated');
  if (!['patient', 'doctor'].includes(u.role)) return deny(403, 'Role not permitted');
  const sp = new URL(req.url).searchParams;
  let list = await db.list('records', u.role === 'patient' ? { patient_id: u.id } : { doctor_id: u.id });
  if (sp.get('type')) list = list.filter((r) => r.type === sp.get('type'));
  return Response.json({ count: list.length, data: list });
}
export async function POST(req) {
  const u = await getUser(); if (!u) return deny(401, 'Unauthenticated');
  if (u.role !== 'doctor') return deny(403, 'Only doctors can create clinical records');
  let b; try { b = await req.json(); } catch { return deny(400, 'Invalid JSON'); }
  if (!(await hasConsent(u.id, b.patient_id))) return deny(403, 'No active patient consent');
  const err = validateRecord({ ...b, ...(b.vitals || {}) }); if (err) return deny(422, err);
  const rec = await db.insert('records', { patient_id: b.patient_id, doctor_id: u.id, institution_id: u.institution_id, type: b.type, title: b.title, diagnosis: b.diagnosis || '', notes: b.notes || '', vitals: b.vitals || {}, date: new Date().toISOString().slice(0, 10), source: 'doctor' });
  await db.log(u, 'ADD_RECORD_API', b.title, b.patient_id);
  return Response.json(rec, { status: 201 });
}
