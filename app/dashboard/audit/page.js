import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge, Empty, fmtTime } from '@/components/ui';
import { ROLE_META } from '@/lib/rbac';
export const metadata = { title: 'Access log' };
export default async function Audit() {
  const u = await requireUser();
  let logs = await db.list('audit_logs');
  if (u.role === 'patient') logs = logs.filter((l) => l.patient_id === u.id);
  else if (u.role !== 'admin') logs = logs.filter((l) => l.actor_id === u.id);
  const tone = (a) => (a.includes('EMERGENCY') || a.includes('DELETE') || a.includes('REVOKED') ? 'red' : a.includes('VIEW') ? 'blue' : a.includes('LOGIN') ? 'slate' : 'teal');
  return (
    <>
      <PageHeader title="Access Log" sub={u.role === 'patient' ? 'Everyone who touched your record' : u.role === 'admin' ? 'All system activity' : 'Your own activity'} />
      <Card className="relative p-4 sm:p-6"><div className="absolute bottom-6 left-9 top-6 w-0.5 bg-slate-200 sm:left-11" />
        <div className="space-y-4">{logs.map((l) => <div key={l.id} className="relative flex gap-4"><div className="z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-lg shadow ring-2 ring-slate-100">{ROLE_META[l.role]?.icon}</div><div className="min-w-0 flex-1 rounded-xl bg-slate-50 p-3"><div className="flex flex-wrap items-center gap-2"><Badge tone={tone(l.action)}>{l.action.replaceAll('_', ' ')}</Badge><span className="text-sm font-semibold">{l.actor_name}</span></div><div className="mt-1 truncate text-xs text-slate-500">{l.target} · {fmtTime(l.created_at)}</div></div></div>)}</div>
        {!logs.length && <Empty icon="🕵️" title="No activity yet" />}</Card>
    </>
  );
}
