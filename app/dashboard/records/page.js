import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge, Empty, fmtDate, btn } from '@/components/ui';
import { deleteRecord } from '@/actions/clinical';
import { RECORD_TYPES } from '@/lib/validate';
import Reveal from '@/components/Reveal';
export const metadata = { title: 'Records' };
export default async function Records({ searchParams }) {
  const u = await requireUser(['patient', 'doctor']); const { type } = await searchParams;
  let list = await db.list('records', u.role === 'patient' ? { patient_id: u.id } : { doctor_id: u.id });
  const all = list.length; if (type) list = list.filter((r) => r.type === type);
  const names = Object.fromEntries((await db.list('users')).map((x) => [x.id, x.name]));
  return (
    <>
      <PageHeader title={u.role === 'patient' ? 'My Health Records' : 'Records I authored'} sub={`${all} record(s) across all institutions`}>{u.role === 'patient' && <Link href="/dashboard/records/new" className={btn}>⬆️ Upload record</Link>}</PageHeader>
      <div className="scroll-thin mb-5 flex gap-2 overflow-x-auto pb-1">{['All', ...RECORD_TYPES].map((t) => <Link key={t} href={t === 'All' ? '/dashboard/records' : `/dashboard/records?type=${encodeURIComponent(t)}`} className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition active:scale-95 ${(type || 'All') === t ? 'bg-teal-600 text-white shadow' : 'bg-white text-slate-600 hover:bg-teal-50'}`}>{t}</Link>)}</div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((r, i) => (
          <Reveal key={r.id} delay={(i % 3) * 70}><Card className="tilt h-full p-5">
            <Link href={`/dashboard/records/${r.id}`} className="block"><div className="flex items-start justify-between gap-2"><Badge tone="teal">{r.type}</Badge><span className="text-xs text-slate-400">{fmtDate(r.date)}</span></div><h3 className="mt-3 font-bold text-slate-900">{r.title}</h3><p className="mt-1 line-clamp-2 text-sm text-slate-600">{r.diagnosis || r.notes}</p><div className="mt-3 text-xs text-slate-500">{u.role === 'doctor' ? `👤 ${names[r.patient_id]}` : `🩺 ${names[r.doctor_id] || 'Self-uploaded'}`}{r.file_name && ' · 📎'}</div></Link>
            {u.role === 'patient' && r.source === 'patient' && <form action={deleteRecord.bind(null, r.id)} className="mt-3"><button className="text-xs font-semibold text-rose-600 hover:underline">🗑 Delete upload</button></form>}
          </Card></Reveal>
        ))}
      </div>
      {!list.length && <Empty title="No records found" sub="Try another filter." />}
    </>
  );
}
