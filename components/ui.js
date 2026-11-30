import Counter from './Counter';
import Reveal from './Reveal';

export const btn = 'inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition disabled:opacity-60 disabled:pointer-events-none';
export const btn2 = 'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:-translate-y-0.5 active:scale-95 transition';
export const btnDanger = 'inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-700 active:scale-95 transition';
export const input = 'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100';
export const label = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500';
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—');
export const fmtTime = (d) => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
export const fmtAbha = (n) => (n ? `${n.slice(0, 2)}-${n.slice(2, 6)}-${n.slice(6, 10)}-${n.slice(10)}` : '—');

export function Card({ children, className = '' }) {
  return <div className={`rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-shadow hover:shadow-md ${className}`}>{children}</div>;
}
const tones = { slate: 'bg-slate-100 text-slate-700', green: 'bg-emerald-100 text-emerald-700', amber: 'bg-amber-100 text-amber-700', red: 'bg-rose-100 text-rose-700', blue: 'bg-sky-100 text-sky-700', teal: 'bg-teal-100 text-teal-700', violet: 'bg-violet-100 text-violet-700' };
export function Badge({ children, tone = 'slate' }) {
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}
export const statusTone = { active: 'green', pending: 'amber', revoked: 'red', denied: 'red', dispensed: 'green', ordered: 'amber', completed: 'green', normal: 'green', abnormal: 'amber', critical: 'red' };

export function PageHeader({ title, sub, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 animate-fade-up">
      <div><h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>{sub && <p className="mt-1 text-sm text-slate-500">{sub}</p>}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
export function Stat({ icon, label: l, value, tone = 'teal', delay = 0 }) {
  const g = { teal: 'from-teal-500 to-cyan-500', blue: 'from-sky-500 to-indigo-500', amber: 'from-amber-400 to-orange-500', violet: 'from-violet-500 to-fuchsia-500', red: 'from-rose-500 to-red-500', green: 'from-emerald-500 to-green-500' };
  return (
    <Reveal delay={delay}>
      <Card className="tilt flex items-center gap-4 p-4 sm:p-5">
        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${g[tone]} text-2xl shadow-lg`}>{icon}</div>
        <div><div className="text-2xl font-bold text-slate-900">{typeof value === 'number' ? <Counter to={value} /> : value}</div><div className="text-xs font-medium text-slate-500">{l}</div></div>
      </Card>
    </Reveal>
  );
}
export function Empty({ icon = '📭', title, sub }) {
  return <div className="grid place-items-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center"><div className="animate-float text-5xl">{icon}</div><div className="mt-3 font-semibold text-slate-700">{title}</div>{sub && <div className="mt-1 text-sm text-slate-500">{sub}</div>}</div>;
}
export function Flash({ state }) {
  if (!state) return null;
  if (state.error) return <div className="animate-pop rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">⚠️ {state.error}</div>;
  if (state.ok) return <div className="animate-pop rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">✅ {state.ok}</div>;
  return null;
}
