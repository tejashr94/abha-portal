import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge } from '@/components/ui';
import { deleteInstitution } from '@/actions/admin';
import InstitutionForm from '@/components/InstitutionForm';
export const metadata = { title: 'Institutions' };
export default async function Inst() {
  await requireUser(['admin']); const list = await db.list('institutions');
  return (
    <>
      <PageHeader title="Participating institutions" sub="Hospitals, pharmacies and labs on the network" />
      <Card className="mb-6 p-5 sm:p-6"><h3 className="mb-4 font-bold">➕ Register institution</h3><InstitutionForm /></Card>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map((i) => <Card key={i.id} className="p-5"><div className="flex items-start justify-between"><div><div className="font-bold">{i.name}</div><div className="text-xs text-slate-500">{i.city}, {i.state}</div></div><Badge tone="blue">{i.type}</Badge></div><form action={deleteInstitution.bind(null, i.id)} className="mt-3"><button className="text-xs font-semibold text-rose-600 hover:underline">Remove</button></form></Card>)}</div>
    </>
  );
}
