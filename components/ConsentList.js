'use client';
import { useOptimistic, useTransition } from 'react';
import { respondConsent } from '@/actions/consent';
import { Badge, Card, statusTone, fmtDate } from './ui';
// Unit III: Optimistic UI updates with useOptimistic + Server Actions.
export default function ConsentList({ items }) {
  const [list, setOpt] = useOptimistic(items, (cur, { id, status }) => cur.map((c) => (c.id === id ? { ...c, status } : c)));
  const [pending, start] = useTransition();
  const act = (id, status) => start(async () => { setOpt({ id, status }); await respondConsent(id, status); });
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {list.map((c) => (
        <Card key={c.id} className="p-4">
          <div className="flex items-start gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-100 text-2xl">🩺</div>
            <div className="min-w-0 flex-1"><div className="font-semibold text-slate-900">{c.doctor_name}</div><div className="text-xs text-slate-500">{c.inst} · {c.scope}</div>
              <div className="mt-1 flex flex-wrap gap-1.5"><Badge tone={statusTone[c.status]}>{c.status}</Badge>{c.emergency && <Badge tone="red">🚨 emergency</Badge>}{c.expires && <Badge>until {fmtDate(c.expires)}</Badge>}</div></div>
          </div>
          <div className="mt-3 flex gap-2">
            {c.status === 'pending' && <><button disabled={pending} onClick={() => act(c.id, 'active')} className="flex-1 rounded-xl bg-emerald-600 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 active:scale-95">Approve</button><button disabled={pending} onClick={() => act(c.id, 'denied')} className="flex-1 rounded-xl bg-slate-200 py-2 text-sm font-semibold hover:bg-slate-300 active:scale-95">Deny</button></>}
            {c.status === 'active' && <button disabled={pending} onClick={() => act(c.id, 'revoked')} className="flex-1 rounded-xl bg-rose-50 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100 active:scale-95">Revoke access</button>}
            {(c.status === 'revoked' || c.status === 'denied') && <button disabled={pending} onClick={() => act(c.id, 'active')} className="flex-1 rounded-xl bg-teal-50 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-100 active:scale-95">Re-grant</button>}
          </div>
        </Card>
      ))}
    </div>
  );
}
