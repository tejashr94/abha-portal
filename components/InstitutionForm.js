'use client';
import { useActionState } from 'react';
import { createInstitution } from '@/actions/admin';
import SubmitButton from './SubmitButton';
import { Flash, input, label } from './ui';
export default function InstitutionForm() {
  const [s, a] = useActionState(createInstitution, null);
  return <form action={a} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"><div className="lg:col-span-2"><label className={label}>Name</label><input name="name" required className={input} /></div><div><label className={label}>Type</label><select name="type" className={input}>{['Hospital', 'Pharmacy', 'Laboratory'].map((t) => <option key={t}>{t}</option>)}</select></div><div><label className={label}>City</label><input name="city" required className={input} /></div><div><label className={label}>State</label><input name="state" className={input} /></div><div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-5"><SubmitButton>Add institution</SubmitButton><Flash state={s} /></div></form>;
}
