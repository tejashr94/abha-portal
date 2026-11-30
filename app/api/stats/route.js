import { db } from '@/lib/db';
import { getUser } from '@/lib/auth';
export const dynamic = 'force-dynamic';
export async function GET() {
  const u = await getUser();
  if (!u) return Response.json({ error: 'Unauthenticated' }, { status: 401 });
  const [users, records, prescriptions, consents] = await Promise.all(['users', 'records', 'prescriptions', 'consents'].map((t) => db.list(t)));
  return Response.json({ mode: db.mode, users: users.length, records: records.length, prescriptions: prescriptions.length, consents: consents.filter((c) => c.status === 'active').length, at: new Date().toISOString() });
}
