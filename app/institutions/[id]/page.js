import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { Badge } from '@/components/ui';
// Unit II: SSG for dynamic routes (generateStaticParams) + ISR.
export const revalidate = 60;
export async function generateStaticParams() { return (await db.list('institutions')).map((i) => ({ id: i.id })); }
export async function generateMetadata({ params }) { const { id } = await params; const i = await db.get('institutions', id); return { title: i?.name || 'Institution', description: i ? `${i.type} in ${i.city}, ${i.state} on the ABHA network` : undefined }; }
export default async function Inst({ params }) {
  const { id } = await params; const i = await db.get('institutions', id); if (!i) notFound();
  const staff = (await db.list('users')).filter((u) => u.institution_id === id);
  return (
    <div className="min-h-screen w-full bg-slate-50 px-4 py-10 sm:px-6"><div className="mx-auto max-w-3xl">
      <Link href="/institutions" className="text-sm font-semibold text-teal-700">← All institutions</Link>
      <div className="mt-4 rounded-3xl bg-white p-6 shadow-lg sm:p-10"><Badge tone="blue">{i.type}</Badge><h1 className="mt-3 text-3xl font-extrabold">{i.name}</h1><p className="text-slate-500">{i.city}, {i.state}</p>
        <div className="mt-6 grid grid-cols-3 gap-3 text-center"><div className="rounded-2xl bg-teal-50 p-4"><div className="text-2xl font-bold">{i.verified ? '✔' : '—'}</div><div className="text-xs text-slate-500">ABDM verified</div></div><div className="rounded-2xl bg-sky-50 p-4"><div className="text-2xl font-bold">{i.beds || '—'}</div><div className="text-xs text-slate-500">Beds</div></div><div className="rounded-2xl bg-violet-50 p-4"><div className="text-2xl font-bold">{staff.length}</div><div className="text-xs text-slate-500">Registered staff</div></div></div>
        {staff.length > 0 && <div className="mt-6"><h2 className="mb-2 font-bold">Staff</h2>{staff.map((s) => <div key={s.id} className="border-b py-2 text-sm">{s.name} <span className="text-slate-400">· {s.specialty || s.role}</span></div>)}</div>}</div>
    </div></div>
  );
}
