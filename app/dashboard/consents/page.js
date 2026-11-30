import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { PageHeader, Card, Empty } from '@/components/ui';
import ConsentList from '@/components/ConsentList';
import GrantForm from '@/components/GrantForm';
export const metadata = { title: 'Consents' };
export default async function Consents() {
  const u = await requireUser(['patient']);
  const [cons, users, insts] = await Promise.all([db.list('consents', { patient_id: u.id }), db.list('users', { role: 'doctor' }), db.list('institutions')]);
  const items = cons.map((c) => {
    const d = users.find((x) => x.id === c.doctor_id);
    const i = insts.find((x) => x.id === d?.institution_id);
    const instLoc = i ? [i.city, i.state].filter(Boolean).join(', ') : '';
    return { ...c, doctor_name: d?.name || 'Unknown', inst: i ? (instLoc ? `${i.name} (${instLoc})` : i.name) : '' };
  });
  return (
    <>
      <PageHeader title="Consent Manager" sub="You decide who can see your health record — and for how long." />
      <Card className="mb-6 p-5 border-teal-100 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <span>➕</span> Grant access to a doctor
          </h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-[10px] font-bold text-teal-800 border border-teal-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Zero-Knowledge Consent
          </span>
        </div>
        <GrantForm
          doctors={users.map((d) => {
            const inst = insts.find((i) => i.id === d.institution_id);
            const instLoc = inst ? [inst.city, inst.state].filter(Boolean).join(', ') : '';
            return {
              id: d.id,
              name: d.name,
              specialty: d.specialty || 'General Medicine',
              hospital: inst ? inst.name : 'Independent Healthcare Practice',
              location: instLoc,
              hospitalFull: inst ? (instLoc ? `${inst.name} (${instLoc})` : inst.name) : 'Independent Practice',
            };
          })}
        />
      </Card>
      {items.length ? <ConsentList items={items} /> : <Empty icon="🔐" title="No consent entries yet" />}
    </>
  );
}
