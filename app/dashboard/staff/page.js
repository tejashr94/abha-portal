import { requireUser } from '@/lib/auth';
import { db } from '@/lib/db';
import { Card, PageHeader, Badge, fmtDate } from '@/components/ui';
import StaffForm from '@/components/StaffForm';
import { toggleStaffUser, deleteStaffUser } from '@/actions/staff';

export const metadata = { title: 'Manage Staff' };

export default async function StaffPage() {
  const me = await requireUser(['doctor', 'pharmacy', 'lab']);
  const inst = me.institution_id ? await db.get('institutions', me.institution_id) : null;
  const allUsers = await db.list('users');
  const staff = allUsers.filter((u) => u.institution_id === me.institution_id);

  const roleTitle =
    me.role === 'doctor'
      ? 'Hospital Medical & Clinical Staff'
      : me.role === 'pharmacy'
      ? 'Pharmacy Dispensing Staff'
      : 'Laboratory Technicians & Pathologists';

  return (
    <>
      <PageHeader
        title={`Staff Management · ${inst ? inst.name : 'Institutional Team'}`}
        sub={`Create and manage credentials for your facility's ${me.role === 'doctor' ? 'doctors and healthcare professionals' : me.role === 'pharmacy' ? 'pharmacists' : 'lab technicians'}.`}
      />

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="p-5 sm:p-6">
            <h3 className="mb-4 font-bold text-slate-900">➕ Add New Staff Member</h3>
            <StaffForm role={me.role} institutionName={inst ? `${inst.name} (${inst.city || ''})` : 'Your Facility'} />
          </Card>
        </div>

        <div>
          <Card className="p-5 text-sm space-y-3 bg-gradient-to-br from-teal-50/50 to-cyan-50/30">
            <h4 className="font-bold text-teal-900">🛡️ Institutional Security</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Staff members created here can log into the ABDM portal using their registered <b>username</b> and <b>password</b>.
            </p>
            <div className="rounded-xl border border-teal-200 bg-white p-3 text-xs">
              <span className="font-semibold text-slate-800">Administrator Oversight:</span>
              <p className="mt-1 text-slate-500">
                All staff credentials can be audited, deactivated, or deleted at any time by the platform administrators (<b>tejashr94@gmail.com</b> / <b>kapiilgupta05@gmail.com</b>).
              </p>
            </div>
            {inst && (
              <div className="pt-2 border-t border-slate-200/80 text-xs text-slate-500">
                <div><b>Facility:</b> {inst.name}</div>
                <div><b>Type:</b> {inst.type}</div>
                <div><b>Location:</b> {inst.city}, {inst.state}</div>
              </div>
            )}
          </Card>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
          <h3 className="font-bold text-sm text-slate-800">{roleTitle} ({staff.length})</h3>
        </div>
        <div className="scroll-thin overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50/50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Staff Name</th>
                <th className="px-4 py-3">ABHA Handle</th>
                <th className="px-4 py-3">Designation / Specialty</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Added On</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {staff.map((s) => (
                <tr key={s.id} className="transition hover:bg-slate-50/80">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{s.name}</div>
                    <div className="text-xs text-slate-500">{s.email || s.phone || '—'}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-teal-800 font-medium">
                    {s.abha_address}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">
                    {s.specialty || s.role}
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={s.active ? 'green' : 'red'}>
                      {s.active ? 'active' : 'disabled'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">{fmtDate(s.created_at)}</td>
                  <td className="px-4 py-3 text-right">
                    {s.id !== me.id ? (
                      <div className="flex items-center justify-end gap-2">
                        <form action={toggleStaffUser.bind(null, s.id)}>
                          <button className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold hover:bg-slate-200 active:scale-95">
                            {s.active ? 'Disable' : 'Enable'}
                          </button>
                        </form>
                        <form action={deleteStaffUser.bind(null, s.id)}>
                          <button className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 active:scale-95">
                            Remove
                          </button>
                        </form>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 italic">(Current user)</span>
                    )}
                  </td>
                </tr>
              ))}
              {!staff.length && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sm text-slate-400">
                    No staff members registered yet. Use the form above to add your team.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
