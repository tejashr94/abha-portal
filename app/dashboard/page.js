import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { ROLE_META } from '@/lib/rbac';
import { Card, PageHeader, Stat, Badge, Empty, fmtDate, fmtTime, btn, btn2, statusTone } from '@/components/ui';
import AbhaCard from '@/components/AbhaCard';
import LazyChart from '@/components/LazyChart';
import LiveStats from '@/components/LiveStats';
import Reveal from '@/components/Reveal';

export const metadata = { title: 'Overview' };
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };

export default async function Dashboard({ searchParams }) {
  const user = await requireUser(); const sp = await searchParams;
  const View = { patient: Patient, doctor: Doctor, pharmacy: Pharmacy, lab: Lab, admin: Admin }[user.role];
  return (
    <>
      {sp.denied && <div className="animate-pop mb-5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">🚫 Access denied — your role ({ROLE_META[user.role].label}) is not permitted to open that page.</div>}
      <PageHeader title={`${greet()}, ${user.name.split(' ')[0]} 👋`} sub={`${ROLE_META[user.role].icon} ${ROLE_META[user.role].label} workspace · ${new Date().toLocaleDateString('en-IN', { dateStyle: 'full' })}`} />
      <View user={user} />
    </>
  );
}
const Quick = ({ items }) => <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{items.map(([i, l, h]) => <Link key={h} href={h}><Card className="tilt p-4 text-center"><div className="text-3xl">{i}</div><div className="mt-1 text-sm font-semibold">{l}</div></Card></Link>)}</div>;
const RecordRow = ({ r }) => <Link href={`/dashboard/records/${r.id}`} className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-teal-50"><div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-100">📄</div><div className="min-w-0 flex-1"><div className="truncate font-semibold text-slate-800">{r.title}</div><div className="text-xs text-slate-500">{r.type} · {fmtDate(r.date)}</div></div><span className="text-slate-300">›</span></Link>;

async function Patient({ user }) {
  const [records, rx, labs, cons] = await Promise.all(['records', 'prescriptions', 'lab_reports', 'consents'].map((t) => db.list(t, { patient_id: user.id })));
  const series = records.filter((r) => r.vitals?.hr).slice(0, 8).reverse().map((r) => ({ label: fmtDate(r.date).slice(0, 6), hr: r.vitals.hr, sys: r.vitals.sys }));
  const last = records.find((r) => r.vitals?.hr)?.vitals;
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-3"><AbhaCard user={user} className="lg:col-span-1" />
        <div className="grid grid-cols-2 gap-4 lg:col-span-2"><Stat icon="📄" label="Health records" value={records.length} /><Stat icon="💊" label="Prescriptions" value={rx.length} tone="violet" delay={80} /><Stat icon="🧪" label="Lab reports" value={labs.length} tone="amber" delay={160} /><Stat icon="🔐" label="Active consents" value={cons.filter((c) => c.status === 'active').length} tone="green" delay={240} /></div></div>
      <Quick items={[['📄', 'My records', '/dashboard/records'], ['⬆️', 'Upload', '/dashboard/records/new'], ['🔐', 'Consents', '/dashboard/consents'], ['🕵️', 'Who viewed?', '/dashboard/audit']]} />
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-3"><h3 className="mb-3 font-bold text-slate-800">📈 Vitals trend</h3><LazyChart data={series} /></Card>
        <Card className="p-5 lg:col-span-2"><h3 className="mb-3 font-bold text-slate-800">🩺 Latest vitals</h3>{last ? <div className="grid grid-cols-2 gap-3 text-center">{[['❤️', `${last.hr} bpm`, 'Heart rate'], ['🩸', `${last.sys}/${last.dia}`, 'Blood pressure'], ['🌡️', `${last.temp}°F`, 'Temperature'], ['🫁', `${last.spo2}%`, 'SpO₂']].map(([i, v, l]) => <div key={l} className="rounded-2xl bg-gradient-to-br from-slate-50 to-teal-50 p-4"><div className="text-2xl animate-heart">{i}</div><div className="text-lg font-bold">{v}</div><div className="text-xs text-slate-500">{l}</div></div>)}</div> : <Empty title="No vitals yet" />}</Card>
      </div>
      <Card className="p-3 sm:p-5"><div className="mb-2 flex items-center justify-between px-2"><h3 className="font-bold text-slate-800">🗂️ Recent records</h3><Link href="/dashboard/records" className="text-sm font-semibold text-teal-700">View all →</Link></div>{records.slice(0, 4).map((r) => <RecordRow key={r.id} r={r} />)}{!records.length && <Empty title="No records yet" />}</Card>
    </div>
  );
}
async function Doctor({ user }) {
  const [recs, cons, labs, users] = await Promise.all([db.list('records', { doctor_id: user.id }), db.list('consents', { doctor_id: user.id }), db.list('lab_reports', { doctor_id: user.id }), db.list('users', { role: 'patient' })]);
  const active = cons.filter((c) => c.status === 'active');
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4"><Stat icon="🧑‍🦱" label="Patients with access" value={active.length} /><Stat icon="📄" label="Records authored" value={recs.length} tone="blue" delay={80} /><Stat icon="⏳" label="Pending requests" value={cons.filter((c) => c.status === 'pending').length} tone="amber" delay={160} /><Stat icon="🧪" label="Lab orders" value={labs.length} tone="violet" delay={240} /></div>
      <Quick items={[['🔎', 'Find patient', '/dashboard/patients'], ['📄', 'My records', '/dashboard/records'], ['💊', 'Prescriptions', '/dashboard/prescriptions'], ['🧪', 'Lab orders', '/dashboard/labs']]} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-4 sm:p-5"><h3 className="mb-2 font-bold">🧑‍🦱 My patients (consented)</h3>{active.map((c) => { const p = users.find((x) => x.id === c.patient_id); return p && <Link key={c.id} href={`/dashboard/patients/${p.id}`} className="flex items-center gap-3 rounded-xl p-3 hover:bg-sky-50"><div className="grid h-10 w-10 place-items-center rounded-full bg-sky-100 font-bold text-sky-700">{p.name[0]}</div><div className="flex-1"><div className="font-semibold">{p.name}</div><div className="text-xs text-slate-500">{p.abha_address}</div></div><Badge tone="green">consent</Badge></Link>; })}{!active.length && <Empty icon="🔎" title="No patients yet" sub="Search a patient and request access." />}</Card>
        <Card className="p-3 sm:p-5"><h3 className="mb-2 px-2 font-bold">🗂️ Recent records written</h3>{recs.slice(0, 5).map((r) => <RecordRow key={r.id} r={r} />)}{!recs.length && <Empty title="Nothing yet" />}</Card>
      </div>
    </div>
  );
}
async function Pharmacy({ user }) {
  const rx = await db.list('prescriptions');
  const mine = rx.filter((r) => r.pharmacy_id === user.id);
  return (
    <div className="space-y-6"><div className="grid grid-cols-2 gap-4 lg:grid-cols-3"><Stat icon="⏳" label="Awaiting dispense" value={rx.filter((r) => r.status === 'pending').length} tone="amber" /><Stat icon="✅" label="Dispensed by us" value={mine.length} tone="green" delay={80} /><Stat icon="💊" label="Total network Rx" value={rx.length} tone="violet" delay={160} /></div>
      <Card className="p-6 text-center"><div className="text-5xl animate-float">💊</div><h3 className="mt-2 text-lg font-bold">Ready to serve patients</h3><p className="text-sm text-slate-500">You can see prescriptions only — clinical notes stay private.</p><Link href="/dashboard/dispense" className={`${btn} mt-4`}>Open dispense queue</Link></Card></div>
  );
}
async function Lab({ user }) {
  const l = await db.list('lab_reports', { lab_id: user.id });
  return (
    <div className="space-y-6"><div className="grid grid-cols-2 gap-4 lg:grid-cols-3"><Stat icon="⏳" label="Pending orders" value={l.filter((x) => x.status === 'ordered').length} tone="amber" /><Stat icon="✅" label="Reports published" value={l.filter((x) => x.status === 'completed').length} tone="green" delay={80} /><Stat icon="⚠️" label="Abnormal flagged" value={l.filter((x) => x.flag && x.flag !== 'normal').length} tone="red" delay={160} /></div>
      <Card className="p-6 text-center"><div className="text-5xl animate-float">🧪</div><h3 className="mt-2 text-lg font-bold">Lab worklist</h3><Link href="/dashboard/lab-orders" className={`${btn} mt-4`}>Open lab orders</Link></Card></div>
  );
}
async function Admin() {
  const [users, insts, recs, aud] = await Promise.all(['users', 'institutions', 'records', 'audit_logs'].map((t) => db.list(t)));
  const by = (r) => users.filter((u) => u.role === r).length;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4"><Stat icon="👥" label="Total users" value={users.length} /><Stat icon="🏥" label="Institutions" value={insts.length} tone="blue" delay={80} /><Stat icon="📄" label="Records in network" value={recs.length} tone="violet" delay={160} /><Stat icon="🕵️" label="Audit events" value={aud.length} tone="amber" delay={240} /></div>
      <LiveStats />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5"><h3 className="mb-4 font-bold">Users by role</h3>{Object.keys(ROLE_META).map((r) => <div key={r} className="mb-3"><div className="mb-1 flex justify-between text-sm"><span>{ROLE_META[r].icon} {ROLE_META[r].label}</span><b>{by(r)}</b></div><div className="h-2.5 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full bg-gradient-to-r ${ROLE_META[r].color} transition-all duration-1000`} style={{ width: `${(by(r) / users.length) * 100}%` }} /></div></div>)}</Card>
        <Card className="p-5"><h3 className="mb-3 font-bold">Latest audit events</h3><div className="space-y-2">{aud.slice(0, 6).map((a) => <div key={a.id} className="flex items-center gap-2 text-sm"><Badge tone="teal">{a.action}</Badge><span className="min-w-0 flex-1 truncate text-slate-600">{a.actor_name}</span><span className="text-xs text-slate-400">{fmtTime(a.created_at)}</span></div>)}</div><Link href="/dashboard/audit" className="mt-3 inline-block text-sm font-semibold text-teal-700">Full log →</Link></Card>
      </div>
      <Quick items={[['👥', 'Manage users', '/dashboard/admin/users'], ['🏥', 'Institutions', '/dashboard/admin/institutions'], ['🧩', 'Role matrix', '/dashboard/admin/roles'], ['🕵️', 'Audit log', '/dashboard/audit']]} />
    </div>
  );
}
