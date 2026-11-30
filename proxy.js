// Unit VI: Proxy (Next.js 16 replacement for middleware.js). Runs before every matched request:
// protects /dashboard, enforces RBAC per route, and redirects logged-in users away from /login.
import { NextResponse } from 'next/server';
import { verify, COOKIE } from './lib/session';
import { allowed } from './lib/rbac';

export async function proxy(req) {
  const { pathname } = req.nextUrl;
  const session = await verify(req.cookies.get(COOKIE)?.value);

  if (pathname.startsWith('/dashboard')) {
    if (!session) {
      const url = new URL('/login', req.url);
      url.searchParams.set('next', pathname);
      return NextResponse.redirect(url);
    }
    if (!allowed(session.role, pathname)) return NextResponse.redirect(new URL('/dashboard?denied=1', req.url));
  }
  if (pathname === '/login' && session) return NextResponse.redirect(new URL('/dashboard', req.url));
  return NextResponse.next();
}
export const config = { matcher: ['/dashboard/:path*', '/login'] };
