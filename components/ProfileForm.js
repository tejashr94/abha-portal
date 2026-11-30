'use client';
import { useActionState } from 'react';
import { updateProfile } from '@/actions/admin';
import SubmitButton from './SubmitButton';
import { Flash, input, label } from './ui';
export default function ProfileForm({ phone, email }) {
  const [s, a] = useActionState(updateProfile, null);
  return <form action={a} className="space-y-4"><div><label className={label}>Mobile</label><input name="phone" defaultValue={phone} className={input} /></div><div><label className={label}>Email</label><input name="email" defaultValue={email} className={input} /></div><div className="flex flex-wrap items-center gap-3"><SubmitButton>Save changes</SubmitButton><Flash state={s} /></div></form>;
}
