import Link from 'next/link';
import { getUser } from '@/lib/auth';
import { db } from '@/lib/db';
export default async function AlertsBar() {
  const u = await getUser(); if (!u) return null;
  const a = [];
  if (u.role === 'patient') { const n = (await db.list('consents', { patient_id: u.id })).filter((c) => c.status === 'pending').length; if (n) a.push([`${n} doctor${n > 1 ? 's are' : ' is'} waiting for your consent`, '/dashboard/consents', 'Review']); }
  if (u.role === 'pharmacy') { const n = (await db.list('prescriptions', { status: 'pending' })).length; if (n) a.push([`${n} prescription${n > 1 ? 's' : ''} ready to dispense`, '/dashboard/dispense', 'Open']); }
  if (u.role === 'lab') { const n = (await db.list('lab_reports', { lab_id: u.id, status: 'ordered' })).length; if (n) a.push([`${n} lab order${n > 1 ? 's' : ''} awaiting results`, '/dashboard/lab-orders', 'Open']); }
  if (u.role === 'doctor') { const n = (await db.list('lab_reports', { doctor_id: u.id, status: 'completed' })).filter((l) => l.flag && l.flag !== 'normal').length; if (n) a.push([`${n} abnormal lab result${n > 1 ? 's' : ''} need review`, '/dashboard/labs', 'View']); }
  if (!a.length) return null;
  return <div className="mb-5 space-y-2">{a.map(([t, h, c]) => <div key={t} className="animate-pop flex items-center gap-3 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3 text-sm"><span className="animate-heart text-xl">🔔</span><span className="flex-1 font-medium text-amber-900">{t}</span><Link href={h} className="rounded-lg bg-amber-500 px-3 py-1.5 font-semibold text-white active:scale-95">{c}</Link></div>)}</div>;
}
