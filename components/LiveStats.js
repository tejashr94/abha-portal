'use client';
import { useEffect, useState } from 'react';
import { Card } from './ui';
// Unit II: Client-side data fetching (fetch + polling) from our own REST Route Handler.
export default function LiveStats() {
  const [d, setD] = useState(null); const [err, setErr] = useState(false);
  useEffect(() => {
    let on = true;
    const load = () => fetch('/api/stats', { cache: 'no-store' }).then((r) => r.json()).then((j) => on && (setD(j), setErr(false))).catch(() => on && setErr(true));
    load(); const t = setInterval(load, 8000);
    return () => { on = false; clearInterval(t); };
  }, []);
  const tiles = d ? [['👥 Users', d.users], ['📄 Records', d.records], ['💊 Prescriptions', d.prescriptions], ['🔐 Active consents', d.consents]] : [];
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center gap-2 font-semibold text-slate-800"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ring" /> Live network stats <span className="ml-auto text-xs font-normal text-slate-400">auto-refresh 8s · source: {d?.mode || '…'}</span></div>
      {err && <div className="text-sm text-rose-600">Could not load stats.</div>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(d ? tiles : [1, 2, 3, 4]).map((t, i) => d ? <div key={i} className="rounded-xl bg-slate-50 p-3 text-center"><div className="text-2xl font-bold text-teal-700">{t[1]}</div><div className="text-xs text-slate-500">{t[0]}</div></div> : <div key={i} className="shimmer h-16 rounded-xl" />)}
      </div>
    </Card>
  );
}
