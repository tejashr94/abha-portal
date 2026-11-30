'use client';
import { useActionState } from 'react';
import { uploadOwnRecord } from '@/actions/clinical';
import SubmitButton from './SubmitButton';
import { Flash, input, label } from './ui';
import { RECORD_TYPES } from '@/lib/validate';
export default function UploadForm() {
  const [s, a] = useActionState(uploadOwnRecord, null);
  return (
    <form action={a} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2"><label className={label}>Title</label><input name="title" required className={input} placeholder="e.g. Blood test - March 2026" /></div>
      <div><label className={label}>Type</label><select name="type" className={input}>{RECORD_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
      <div><label className={label}>Date</label><input name="date" type="date" className={input} /></div>
      <div className="sm:col-span-2"><label className={label}>Notes</label><textarea name="notes" rows={3} className={input} /></div>
      <div className="sm:col-span-2"><label className={label}>File (optional)</label><input name="file" type="file" accept=".pdf,image/png,image/jpeg" className={`${input} file:mr-3 file:rounded-lg file:border-0 file:bg-teal-50 file:px-3 file:py-1 file:font-semibold file:text-teal-700`} /></div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2"><SubmitButton busy="Uploading…">⬆️ Upload</SubmitButton><Flash state={s} /></div>
    </form>
  );
}
