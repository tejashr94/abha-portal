import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge, Empty, fmtDate, statusTone } from '@/components/ui';
export const metadata = { title: 'Lab reports' };
export default async function Labs() {
  const u = await requireUser(['patient', 'doctor']);
  const [list, users] = await Promise.all([db.list('lab_reports', u.role === 'patient' ? { patient_id: u.id } : { doctor_id: u.id }), db.list('users')]);
  const n = (id) => users.find((x) => x.id === id)?.name || '—';
  return (
    <>
      <PageHeader title={u.role === 'patient' ? 'Lab Reports' : 'Lab orders I placed'} sub="Results flow in directly from accredited laboratories" />
      <div className="grid gap-4 md:grid-cols-2">{list.map((l) => <Card key={l.id} className="tilt p-5"><div className="flex items-start justify-between gap-2"><div><div className="font-bold text-slate-900">🧪 {l.test}</div><div className="text-xs text-slate-500">{u.role === 'doctor' && `${n(l.patient_id)} · `}{n(l.lab_id)} · {fmtDate(l.date)}</div></div><div className="flex flex-col items-end gap-1"><Badge tone={statusTone[l.status]}>{l.status}</Badge>{l.flag && <Badge tone={statusTone[l.flag]}>{l.flag}</Badge>}</div></div>{l.result ? <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-slate-700">{l.result}</p> : <p className="mt-3 text-sm italic text-slate-400">Awaiting result…</p>}{l.file_name && <a href={l.file_url || '#'} target="_blank" className="mt-3 inline-block text-sm font-semibold text-teal-700">📎 {l.file_name}</a>}</Card>)}</div>
      {!list.length && <Empty icon="🧪" title="No lab reports" />}
    </>
  );
}
