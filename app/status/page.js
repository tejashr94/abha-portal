import Link from 'next/link';
import { headers } from 'next/headers';
import { db } from '@/lib/db';
// Unit II: SSR + server-side Fetch API (no-store) against our own Edge route handler. Unit V: performance monitoring.
export const dynamic = 'force-dynamic';
export const metadata = { title: 'System status' };
export default async function Status() {
  const h = await headers(); const host = h.get('host'); const proto = h.get('x-forwarded-proto') || 'http';
  const t0 = performance.now(); let health = null;
  try { health = await (await fetch(`${proto}://${host}/api/health`, { cache: 'no-store' })).json(); } catch {}
  const ms = Math.round(performance.now() - t0);
  const rows = [['Web app', 'Operational', true], ['Edge API (/api/health)', health ? `OK · ${ms} ms` : 'Unreachable', !!health], ['Data layer', `${db.mode === 'supabase' ? 'Supabase (Postgres)' : 'Mock in-memory store'}`, true], ['Auth / session', 'Signed cookies · HMAC-SHA256', true]];
  return (
    <div className="grid min-h-screen w-full place-items-center bg-gradient-to-br from-teal-950 to-cyan-900 p-4"><div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8"><Link href="/" className="text-sm text-teal-700">← Home</Link><h1 className="mt-2 text-2xl font-bold">System status</h1><p className="text-sm text-slate-500">Server-rendered at {new Date().toLocaleTimeString('en-IN')}</p>
      <div className="mt-5 space-y-3">{rows.map(([n, v, ok]) => <div key={n} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"><span className={`h-3 w-3 rounded-full ${ok ? 'bg-emerald-500 animate-ring' : 'bg-rose-500'}`} /><span className="flex-1 font-medium">{n}</span><span className="text-sm text-slate-500">{v}</span></div>)}</div></div></div>
  );
}
