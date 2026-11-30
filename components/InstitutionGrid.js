'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Badge, Card } from './ui';
const icon = { Hospital: '🏥', Pharmacy: '💊', Laboratory: '🧪', Authority: '🏛️' };
export default function InstitutionGrid({ items }) {
  const [f, setF] = useState('All'); const [q, setQ] = useState('');
  const types = ['All', ...new Set(items.map((i) => i.type))];
  const shown = items.filter((i) => (f === 'All' || i.type === f) && (i.name + i.city).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {types.map((t) => <button key={t} onClick={() => setF(t)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition active:scale-95 ${f === t ? 'bg-teal-600 text-white shadow' : 'bg-white text-slate-600 hover:bg-teal-50'}`}>{t}</button>)}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or city…" className="ml-auto w-full rounded-full border border-slate-300 px-4 py-2 text-sm outline-none focus:border-teal-500 sm:w-64" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <Link key={i.id} href={`/institutions/${i.id}`}><Card className="tilt h-full p-5"><div className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-2xl">{icon[i.type]}</div><div><div className="font-semibold text-slate-900">{i.name}</div><div className="text-xs text-slate-500">{i.city}, {i.state}</div></div></div><div className="mt-3 flex gap-2"><Badge tone="blue">{i.type}</Badge>{i.verified && <Badge tone="green">✔ ABDM verified</Badge>}</div></Card></Link>
        ))}
        {!shown.length && <div className="col-span-full py-10 text-center text-slate-500">No institutions match.</div>}
      </div>
    </>
  );
}
