// Unit IV: Authentication helpers used by Server Components, Actions and Route Handlers.
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verify, COOKIE } from './session';
import { db } from './db';

export async function getSession() {
  return verify((await cookies()).get(COOKIE)?.value);
}
export const getUser = cache(async () => {
  const s = await getSession();
  if (!s) return null;
  const u = await db.get('users', s.id);
  return u && u.active ? u : null;
});
/** Protected-route guard + RBAC check. */
export async function requireUser(roles) {
  const u = await getUser();
  if (!u) redirect('/login');
  if (roles && !roles.includes(u.role)) redirect('/dashboard?denied=1');
  return u;
}
