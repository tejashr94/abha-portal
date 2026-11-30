import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge, Empty, fmtDate, statusTone } from '@/components/ui';
export const metadata = { title: 'Prescriptions' };
export default async function Rx() {
  const u = await requireUser(['patient', 'doctor']);
  const [list, users] = await Promise.all([db.list('prescriptions', u.role === 'patient' ? { patient_id: u.id } : { doctor_id: u.id }), db.list('users')]);
  const n = (id) => users.find((x) => x.id === id)?.name || '—';
  return (
    <>
      <PageHeader title="Prescriptions" sub="Digitally issued · dispensable at any ABHA-linked pharmacy" />
      <div className="grid gap-4 md:grid-cols-2">{list.map((r) => <Card key={r.id} className="tilt p-5"><div className="flex items-center justify-between"><div className="font-semibold">{u.role === 'patient' ? `Dr. ${n(r.doctor_id).replace('Dr. ', '')}` : n(r.patient_id)}</div><Badge tone={statusTone[r.status]}>{r.status}</Badge></div><div className="text-xs text-slate-500">{fmtDate(r.date)}{r.pharmacy_id && ` · dispensed by ${n(r.pharmacy_id)}`}</div>
        <div className="mt-3 space-y-2">{r.items.map((i, k) => <div key={k} className="flex items-center gap-3 rounded-xl bg-violet-50 p-3"><span className="text-xl">💊</span><div><div className="font-semibold text-slate-800">{i.drug}</div><div className="text-xs text-slate-500">{i.dose} · {i.freq} · {i.days} days</div></div></div>)}</div></Card>)}</div>
      {!list.length && <Empty icon="💊" title="No prescriptions" />}
    </>
  );
}
