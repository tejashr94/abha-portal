'use client';
import { useActionState, useState } from 'react';
import { createStaffUser } from '@/actions/staff';
import SubmitButton from './SubmitButton';
import { Flash, input, label } from './ui';

export default function StaffForm({ role, institutionName }) {
  const [s, a] = useActionState(createStaffUser, null);
  const [username, setUsername] = useState('');

  const designationPlaceholder =
    role === 'doctor'
      ? 'e.g. Consultant Cardiologist / General Physician'
      : role === 'pharmacy'
      ? 'e.g. Chief Pharmacist / Dispensing Chemist'
      : 'e.g. Pathologist / Senior Lab Technician';

  return (
    <form action={a} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label}>Staff Member Full Name</label>
          <input name="name" required className={input} placeholder="Dr. / Mr. / Ms. Full Name" />
        </div>
        <div>
          <label className={label}>Username</label>
          <input
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, ''))}
            required
            className={input}
            placeholder="e.g. rahul.sharma"
          />
          {username && (
            <p className="mt-1 text-xs text-teal-700 font-mono">
              ABHA Handle: <b>{username}@abdm</b>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label}>Login Password</label>
          <input
            name="password"
            type="password"
            required
            minLength={6}
            className={input}
            placeholder="Set password for staff login"
          />
        </div>
        <div>
          <label className={label}>Specialty / Role Designation</label>
          <input name="specialty" className={input} placeholder={designationPlaceholder} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label}>Official Email</label>
          <input name="email" type="email" className={input} placeholder="staff@institution.in" />
        </div>
        <div>
          <label className={label}>Phone Number (10 digits)</label>
          <input name="phone" className={input} placeholder="10-digit mobile number" maxLength={10} />
        </div>
      </div>

      <div className="rounded-xl bg-teal-50/70 p-3 text-xs text-teal-800">
        🏢 Affiliation: Automatically linked to <b>{institutionName}</b>. Staff can log in with their username and password.
      </div>

      <Flash state={s} />

      <div className="flex justify-end">
        <SubmitButton busy="Adding staff member…">➕ Register Staff Member</SubmitButton>
      </div>
    </form>
  );
}
