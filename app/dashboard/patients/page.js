import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge, Empty, fmtAbha, input, btn, btn2 } from '@/components/ui';
import { requestAccess } from '@/actions/consent';
import SubmitButton from '@/components/SubmitButton';
export const metadata = { title: 'Find patient' };
export default async function Patients({ searchParams }) {
  const u = await requireUser(['doctor']); const { q = '' } = await searchParams;
  const [pts, cons] = await Promise.all([db.list('users', { role: 'patient' }), db.list('consents', { doctor_id: u.id })]);
  const s = q.toLowerCase().replace(/[\s-]/g, '');
  const list = pts.filter((p) => !s || (p.name + p.abha_address + p.abha_number).toLowerCase().replace(/[\s-]/g, '').includes(s));
  const st = (id) => { const c = cons.filter((x) => x.patient_id === id); return c.find((x) => x.status === 'active')?.status || c.find((x) => x.status === 'pending')?.status || c[0]?.status || 'none'; };
  return (
    <>
      <PageHeader title="Find a patient" sub="Search by name, ABHA number or ABHA address" />
      <form className="mb-6 flex gap-2"><input name="q" defaultValue={q} placeholder="e.g. 91123456789012 or kapil.gupta@abdm" className={input} /><button className={btn}>🔎 Search</button></form>
      <div className="grid gap-4 md:grid-cols-2">{list.map((p) => { const s2 = st(p.id); return (
        <Card key={p.id} className="tilt p-5"><div className="flex items-center gap-4"><div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-xl font-bold text-white">{p.name[0]}</div><div className="min-w-0 flex-1"><div className="font-bold">{p.name}</div><div className="font-mono text-xs text-slate-500">{fmtAbha(p.abha_number)}</div><div className="text-xs text-slate-500">{p.gender} · {p.blood_group}</div></div><Badge tone={{ active: 'green', pending: 'amber', revoked: 'red', denied: 'red', none: 'slate' }[s2]}>{s2 === 'none' ? 'no consent' : s2}</Badge></div>
          <div className="mt-4 flex gap-2"><Link href={`/dashboard/patients/${p.id}`} className={`${btn} flex-1`}>{s2 === 'active' ? 'Open records' : 'View'}</Link>{!['active', 'pending'].includes(s2) && <form action={requestAccess.bind(null, p.id)}><SubmitButton className={btn2} busy="…">Request access</SubmitButton></form>}</div></Card>); })}</div>
      {!list.length && <Empty icon="🔎" title="No patient matches" />}
    </>
  );
}
