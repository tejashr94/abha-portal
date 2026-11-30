// Dynamic Route Handler: GET / PATCH / DELETE /api/records/:id
import { db } from '@/lib/db';
import { getUser } from '@/lib/auth';
import { canViewRecord } from '@/lib/access';

export const dynamic = 'force-dynamic';
const deny = (s, m) => Response.json({ error: m }, { status: s });
async function load(id) {
  const u = await getUser(); if (!u) return { r: deny(401, 'Unauthenticated') };
  const rec = await db.get('records', id); if (!rec) return { r: deny(404, 'Not found') };
  if (!(await canViewRecord(u, rec))) return { r: deny(403, 'Forbidden') };
  return { u, rec };
}
export async function GET(_, { params }) {
  const { id } = await params; const x = await load(id); if (x.r) return x.r;
  await db.log(x.u, 'VIEW_RECORD_API', x.rec.title, x.rec.patient_id);
  return Response.json(x.rec);
}
export async function PATCH(req, { params }) {
  const { id } = await params; const x = await load(id); if (x.r) return x.r;
  if (x.u.role !== 'doctor' || x.rec.doctor_id !== x.u.id) return deny(403, 'Only the authoring doctor can edit');
  const b = await req.json().catch(() => ({}));
  const patch = Object.fromEntries(['title', 'diagnosis', 'notes'].filter((k) => typeof b[k] === 'string').map((k) => [k, b[k]]));
  return Response.json(await db.update('records', id, patch));
}
export async function DELETE(_, { params }) {
  const { id } = await params; const x = await load(id); if (x.r) return x.r;
  if (x.u.role !== 'patient' || x.rec.source !== 'patient') return deny(403, 'Only self-uploaded records can be deleted by the patient');
  await db.remove('records', id);
  return new Response(null, { status: 204 });
}
