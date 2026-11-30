import { fmtAbha } from './ui';
import { ROLE_META } from '@/lib/rbac';
function cells(seed) {
  let s = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); const out = [];
  for (let i = 0; i < 169; i++) { s = (s * 1664525 + 1013904223) >>> 0; out.push(s % 100 < 48); }
  return out;
}
export default function AbhaCard({ user, className = '' }) {
  const n = 13, c = cells(user.abha_address || user.id);
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-cyan-700 to-sky-800 bg-animated p-5 text-white shadow-xl sm:p-6 ${className}`}>
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 animate-float-slow" />
      <div className="absolute inset-x-0 top-0 flex h-1.5"><i className="flex-1 bg-orange-400" /><i className="flex-1 bg-white" /><i className="flex-1 bg-green-500" /></div>
      <div className="flex items-start justify-between gap-3">
        <div><div className="text-[10px] font-semibold uppercase tracking-[.2em] text-teal-100">Ayushman Bharat Health Account</div><div className="mt-3 text-xl font-bold sm:text-2xl">{user.name}</div><div className="text-sm text-teal-100">{ROLE_META[user.role].label} · {user.gender || '—'}{user.blood_group ? ` · ${user.blood_group}` : ''}</div></div>
        <svg viewBox="0 0 13 13" className="h-20 w-20 shrink-0 rounded-lg bg-white p-1.5 sm:h-24 sm:w-24" shapeRendering="crispEdges">{c.map((on, i) => on && <rect key={i} x={i % n} y={Math.floor(i / n)} width="1" height="1" fill="#0f172a" />)}</svg>
      </div>
      <div className="mt-5 font-mono text-lg tracking-widest sm:text-xl">{user.abha_number ? fmtAbha(user.abha_number) : '—— —— —— ——'}</div>
      <div className="mt-1 flex flex-wrap justify-between gap-2 text-xs text-teal-100"><span>{user.abha_address}</span><span>DOB {user.dob || '—'}</span></div>
    </div>
  );
}
