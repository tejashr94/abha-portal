import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge, Empty, fmtDate, statusTone } from '@/components/ui';
import LabResultForm from '@/components/LabResultForm';
export const metadata = { title: 'Lab orders' };
export default async function LabOrders() {
  const u = await requireUser(['lab']);
  const [list, users] = await Promise.all([db.list('lab_reports', { lab_id: u.id }), db.list('users')]);
  const n = (id) => users.find((x) => x.id === id)?.name || '—';
  const pending = list.filter((l) => l.status === 'ordered');
  return (
    <>
      <PageHeader title="Lab orders" sub="Publish results straight into the patient's ABHA record" />
      <h2 className="mb-3 font-bold text-slate-700">⏳ Awaiting results ({pending.length})</h2>
      <div className="mb-8 grid gap-4 lg:grid-cols-2">{pending.map((l) => <Card key={l.id} className="p-5"><div className="flex justify-between"><div><div className="font-bold">🧪 {l.test}</div><div className="text-xs text-slate-500">{n(l.patient_id)} · ordered by {n(l.doctor_id)} · {fmtDate(l.date)}</div></div><Badge tone="amber">ordered</Badge></div><div className="mt-4"><LabResultForm id={l.id} /></div></Card>)}</div>
      {!pending.length && <Empty icon="🎉" title="No pending orders" />}
      <h2 className="mb-3 font-bold text-slate-700">✅ Completed</h2>
      <div className="grid gap-4 lg:grid-cols-2">{list.filter((l) => l.status === 'completed').map((l) => <Card key={l.id} className="p-5"><div className="flex justify-between"><div className="font-bold">🧪 {l.test}</div><Badge tone={statusTone[l.flag]}>{l.flag}</Badge></div><div className="text-xs text-slate-500">{n(l.patient_id)} · {fmtDate(l.date)}</div><p className="mt-2 text-sm">{l.result}</p></Card>)}</div>
    </>
  );
}
