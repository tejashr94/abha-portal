import { db } from '@/lib/db';
export const revalidate = 60; // cached + revalidated every minute
export async function GET(req) {
  const type = new URL(req.url).searchParams.get('type');
  const list = await db.list('institutions', type ? { type } : {});
  return Response.json({ count: list.length, data: list });
}
