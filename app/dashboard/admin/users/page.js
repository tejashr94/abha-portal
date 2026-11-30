import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge, fmtDate } from '@/components/ui';
import { ROLE_META } from '@/lib/rbac';
import { toggleUser, deleteUser } from '@/actions/admin';
import CreateUserForm from '@/components/CreateUserForm';
export const metadata = { title: 'Manage users' };
export default async function UsersPage() {
  const me = await requireUser(['admin']);
  const [users, insts] = await Promise.all([db.list('users'), db.list('institutions')]);
  const instMap = Object.fromEntries(insts.map((i) => [i.id, i]));
  return (
    <>
      <PageHeader title="User management" sub="Provision accounts for Doctors, Hospitals, Pharmacies, Labs, and Patients. Assign credentials for secure login." />
      <Card className="mb-6 p-5 sm:p-6"><h3 className="mb-4 font-bold">➕ Create user</h3><CreateUserForm insts={insts.map((i) => {
        const loc = [i.city, i.state].filter(Boolean).join(', ');
        return {
          id: i.id,
          name: i.name,
          type: i.type,
          city: i.city,
          state: i.state,
          label: loc ? `${i.name} (${i.type}) — ${loc}` : `${i.name} (${i.type})`
        };
      })} /></Card>
      <Card className="overflow-hidden"><div className="scroll-thin overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{['User', 'Role', 'ABHA address', 'Status', 'Since', ''].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
        <tbody className="divide-y">{users.map((u) => {
          const inst = instMap[u.institution_id];
          const instLoc = inst ? [inst.city, inst.state].filter(Boolean).join(', ') : '';
          return (
            <tr key={u.id} className="transition hover:bg-teal-50/50">
              <td className="px-4 py-3">
                <div className="font-semibold">{u.name}</div>
                <div className="text-xs text-slate-500">{u.username} · {u.email}</div>
                {inst && (
                  <div className="mt-0.5 text-xs font-medium text-teal-700">
                    🏥 {inst.name} ({inst.type}){instLoc ? ` — ${instLoc}` : ''}
                  </div>
                )}
              </td>
              <td className="px-4 py-3"><Badge tone={ROLE_META[u.role].tone}>{ROLE_META[u.role].icon} {ROLE_META[u.role].label}</Badge></td>
              <td className="px-4 py-3 font-mono text-xs">{u.abha_address}</td>
              <td className="px-4 py-3"><Badge tone={u.active ? 'green' : 'red'}>{u.active ? 'active' : 'disabled'}</Badge></td>
              <td className="px-4 py-3 text-xs text-slate-500">{fmtDate(u.created_at)}</td>
              <td className="px-4 py-3">{u.id !== me.id && <div className="flex gap-2"><form action={toggleUser.bind(null, u.id)}><button className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold hover:bg-slate-200 active:scale-95">{u.active ? 'Disable' : 'Enable'}</button></form><form action={deleteUser.bind(null, u.id)}><button className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 active:scale-95">Delete</button></form></div>}</td>
            </tr>
          );
        })}</tbody></table></div></Card>
    </>
  );
}
