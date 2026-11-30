import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { hasConsent } from '@/lib/access';
import { Card, PageHeader, Badge, Empty, fmtDate, fmtAbha, statusTone } from '@/components/ui';
import { AddRecordForm, PrescribeForm, OrderLabForm } from '@/components/DoctorForms';
import AbhaCard from '@/components/AbhaCard';
import LazyChart from '@/components/LazyChart';
import EmergencyForm from '@/components/EmergencyForm';

export async function generateMetadata({ params }) { const { id } = await params; const p = await db.get('users', id); return { title: p ? p.name : 'Patient' }; }
export default async function PatientPage({ params }) {
  const { id } = await params; const u = await requireUser(['doctor']);
  const p = await db.get('users', id); if (!p || p.role !== 'patient') notFound();
  if (!(await hasConsent(u.id, id))) return (
    <div className="mx-auto max-w-xl"><Card className="p-8 text-center"><div className="text-6xl animate-float">🔒</div><h1 className="mt-3 text-2xl font-bold">{p.name}</h1><div className="font-mono text-sm text-slate-500">{fmtAbha(p.abha_number)}</div><p className="mt-3 text-slate-600">You do not have active consent to view this patient's record. Request access from the <Link className="font-semibold text-teal-700" href="/dashboard/patients">patient list</Link>, or use emergency access if this is a life-threatening situation.</p><div className="mt-6 border-t pt-6 text-left"><h3 className="mb-2 font-bold text-rose-700">🚨 Emergency (break-glass) access</h3><EmergencyForm patientId={id} /></div></Card></div>
  );
  await db.log(u, 'VIEW_PATIENT', p.name, id);
  const [recs, rx, labs, labUsers] = await Promise.all([db.list('records', { patient_id: id }), db.list('prescriptions', { patient_id: id }), db.list('lab_reports', { patient_id: id }), db.list('users', { role: 'lab' })]);
  const series = recs.filter((r) => r.vitals?.hr).slice(0, 8).reverse().map((r) => ({ label: fmtDate(r.date).slice(0, 6), hr: r.vitals.hr, sys: r.vitals.sys }));
  const Sec = ({ t, children }) => <Card className="p-5 sm:p-6"><h3 className="mb-4 text-lg font-bold">{t}</h3>{children}</Card>;
  return (
    <>
      <Link href="/dashboard/patients" className="mb-4 inline-block text-sm font-semibold text-teal-700">← Patients</Link>
      <div className="grid gap-6 lg:grid-cols-3"><AbhaCard user={p} /><Card className="p-5 lg:col-span-2"><h3 className="mb-3 font-bold">📈 Vitals trend</h3><LazyChart data={series} /></Card></div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Sec t="🗂️ Timeline">{recs.length ? <div className="relative space-y-3 pl-6 before:absolute before:bottom-2 before:left-2 before:top-2 before:w-0.5 before:bg-teal-200">{recs.map((r) => <Link key={r.id} href={`/dashboard/records/${r.id}`} className="relative block rounded-xl bg-slate-50 p-3 transition hover:bg-teal-50"><span className="absolute -left-[22px] top-4 h-3 w-3 rounded-full bg-teal-500 ring-4 ring-white" /><div className="flex items-center justify-between gap-2"><span className="font-semibold">{r.title}</span><Badge tone="teal">{r.type}</Badge></div><div className="text-xs text-slate-500">{fmtDate(r.date)} · {r.diagnosis}</div></Link>)}</div> : <Empty title="No records" />}</Sec>
        <div className="space-y-6">
          <Sec t="➕ Add clinical record"><AddRecordForm patientId={id} /></Sec>
          <Sec t="💊 Prescribe"><PrescribeForm patientId={id} /></Sec>
          <Sec t="🧪 Order lab test"><OrderLabForm patientId={id} labs={labUsers} /></Sec>
        </div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Sec t="Prescriptions">{rx.map((r) => <div key={r.id} className="mb-2 rounded-xl bg-violet-50 p-3 text-sm"><div className="flex justify-between"><b>{r.items.map((i) => i.drug).join(', ')}</b><Badge tone={statusTone[r.status]}>{r.status}</Badge></div><div className="text-xs text-slate-500">{fmtDate(r.date)}</div></div>)}{!rx.length && <Empty title="None" />}</Sec>
        <Sec t="Lab reports">{labs.map((l) => <div key={l.id} className="mb-2 rounded-xl bg-amber-50 p-3 text-sm"><div className="flex justify-between"><b>{l.test}</b><Badge tone={statusTone[l.flag || l.status]}>{l.flag || l.status}</Badge></div><div className="text-xs text-slate-600">{l.result || 'Awaiting result'}</div></div>)}{!labs.length && <Empty title="None" />}</Sec>
      </div>
    </>
  );
}
