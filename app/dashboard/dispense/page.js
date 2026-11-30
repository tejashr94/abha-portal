import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge, Empty, fmtDate, fmtAbha, input, btn, statusTone } from '@/components/ui';
import { dispense } from '@/actions/clinical';
import SubmitButton from '@/components/SubmitButton';
export const metadata = { title: 'Dispense' };
export default async function Dispense({ searchParams }) {
  const u = await requireUser(['pharmacy']); const { q = '' } = await searchParams;
  const [rx, users] = await Promise.all([db.list('prescriptions'), db.list('users')]);
  const s = q.toLowerCase().replace(/[\s-]/g, '');
  const rows = rx.map((r) => ({ ...r, p: users.find((x) => x.id === r.patient_id), d: users.find((x) => x.id === r.doctor_id) })).filter((r) => !s || (r.p.name + r.p.abha_number + r.p.abha_address).toLowerCase().replace(/[\s-]/g, '').includes(s));
  const pending = rows.filter((r) => r.status === 'pending'), done = rows.filter((r) => r.status === 'dispensed');
  const Rx = ({ r }) => <Card className="p-5"><div className="flex items-start justify-between gap-2"><div><div className="font-bold">{r.p.name}</div><div className="font-mono text-xs text-slate-500">{fmtAbha(r.p.abha_number)}</div><div className="text-xs text-slate-500">by {r.d.name} · {fmtDate(r.date)}</div></div><Badge tone={statusTone[r.status]}>{r.status}</Badge></div><ul className="mt-3 space-y-1.5 text-sm">{r.items.map((i, k) => <li key={k} className="flex gap-2 rounded-lg bg-violet-50 px-3 py-2">💊 <b>{i.drug}</b><span className="text-slate-500">{i.dose} · {i.freq} · {i.days}d</span></li>)}</ul>{r.status === 'pending' && <form action={dispense.bind(null, r.id)} className="mt-4"><SubmitButton className={`${btn} w-full`} busy="Dispensing…">✅ Mark dispensed</SubmitButton></form>}</Card>;
  return (
    <>
      <PageHeader title="Dispense queue" sub="Prescription data only — no clinical notes are visible to pharmacies." />
      <form className="mb-6 flex gap-2"><input name="q" defaultValue={q} placeholder="Search patient name / ABHA number" className={input} /><button className={btn}>🔎</button></form>
      <h2 className="mb-3 font-bold text-slate-700">⏳ Pending ({pending.length})</h2><div className="mb-8 grid gap-4 md:grid-cols-2">{pending.map((r) => <Rx key={r.id} r={r} />)}</div>{!pending.length && <Empty icon="🎉" title="All caught up" />}
      <h2 className="mb-3 font-bold text-slate-700">✅ Dispensed ({done.length})</h2><div className="grid gap-4 md:grid-cols-2">{done.map((r) => <Rx key={r.id} r={r} />)}</div>
    </>
  );
}
