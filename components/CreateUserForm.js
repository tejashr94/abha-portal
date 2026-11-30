'use client';
import { useActionState } from 'react';
import { createUser } from '@/actions/admin';
import SubmitButton from './SubmitButton';
import { Flash, input, label } from './ui';
import { ROLE_META } from '@/lib/rbac';
import InstitutionCombobox from './InstitutionCombobox';
export default function CreateUserForm({ insts }) {
  const [s, a] = useActionState(createUser, null);
  return (
    <form action={a} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <div><label className={label}>Full name</label><input name="name" required className={input} /></div>
      <div><label className={label}>Username</label><input name="username" required className={input} placeholder="e.g. dr.priya" /></div>
      <div><label className={label}>Role</label><select name="role" className={input}>{Object.entries(ROLE_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></div>
      <div><label className={label}>Email</label><input name="email" type="email" className={input} /></div>
      <div><label className={label}>Mobile</label><input name="phone" className={input} placeholder="10 digits" /></div>
      <div><label className={label}>Institution</label><InstitutionCombobox insts={insts} resetTrigger={s?.ok} /></div>
      <div><label className={label}>Date of birth</label><input name="dob" type="date" className={input} /></div>
      <div><label className={label}>Gender</label><select name="gender" className={input}><option value="">—</option><option>Male</option><option>Female</option><option>Other</option></select></div>
      <div><label className={label}>Blood group / Specialty</label><div className="flex gap-2"><select name="blood_group" className={input}><option value="">—</option>{['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((b) => <option key={b}>{b}</option>)}</select><input name="specialty" className={input} placeholder="Specialty" /></div></div>
      <div><label className={label}>Password (optional)</label><input name="password" className={input} placeholder="Default: 123456" /></div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-3"><SubmitButton busy="Creating…">Create user</SubmitButton><Flash state={s} /></div>
    </form>
  );
}
