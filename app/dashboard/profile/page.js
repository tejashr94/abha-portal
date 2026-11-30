import { requireUser } from '@/lib/auth';
import { PageHeader, Card, fmtDate } from '@/components/ui';
import AbhaCard from '@/components/AbhaCard';
import ProfileForm from '@/components/ProfileForm';
import ChangePasswordForm from '@/components/ChangePasswordForm';
import { db } from '@/lib/db';

export const metadata = { title: 'Profile | ABHA Health Record' };

export default async function Profile() {
  const u = await requireUser();
  const inst = await db.get('institutions', u.institution_id);
  const instLoc = inst ? [inst.city, inst.state].filter(Boolean).join(', ') : '';
  const instLabel = inst ? (instLoc ? `${inst.name} (${instLoc})` : inst.name) : '—';

  const rows = [
    ['Username', u.username],
    ['Date of birth', u.dob || '—'],
    ['Blood group', u.blood_group || '—'],
    ['Permanent Address', u.address || '—'],
    ['Institution', instLabel],
    ['Specialty', u.specialty || '—'],
    ['Member since', fmtDate(u.created_at)],
    ['Database Layer', db.mode === 'supabase' ? 'Cloud Supabase (Live)' : 'Local Secure Engine'],
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My ABHA Profile"
        sub="Manage your personal details, institutional affiliation, and secure access credentials."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column: Digital Card & Account Overview */}
        <div className="space-y-6">
          <AbhaCard user={u} />
          <Card className="p-5 sm:p-6">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-700">
              Account Metadata &amp; Affiliations
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {rows.map(([k, v]) => (
                <div key={k} className="rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                  <dt className="text-xs font-semibold uppercase text-slate-500">{k}</dt>
                  <dd className="mt-0.5 font-bold text-slate-900">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>

        {/* Right Column: Update Contact Details & Change Password */}
        <div className="space-y-6">
          {/* Change Password Card */}
          <Card className="p-5 sm:p-6 border-teal-100 shadow-md">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
                  <span>🔐</span> Change Password
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Update your login password across patients, doctors, pharmacies, labs &amp; admins.
                </p>
              </div>
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[10px] font-bold text-teal-800 border border-teal-200">
                Direct Sync
              </span>
            </div>
            <ChangePasswordForm />
          </Card>

          {/* Update Contact Details */}
          <Card className="p-5 sm:p-6">
            <div className="mb-4 border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
                <span>✏️</span> Update Contact Details
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Keep your registered email and mobile number updated for verification notices.
              </p>
            </div>
            <ProfileForm phone={u.phone} email={u.email} />
          </Card>
        </div>
      </div>
    </div>
  );
}
