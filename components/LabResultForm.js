'use client';
import { useActionState } from 'react';
import { submitLabResult } from '@/actions/clinical';
import SubmitButton from './SubmitButton';
import { Flash, input } from './ui';
export default function LabResultForm({ id }) {
  const [s, a] = useActionState(submitLabResult, null);
  return <form action={a} className="space-y-2"><input type="hidden" name="id" value={id} /><textarea name="result" required rows={2} className={input} placeholder="Result summary e.g. Hb 13.5 g/dL, WBC 6,800" /><div className="flex gap-2"><select name="flag" className={input}><option value="normal">Normal</option><option value="abnormal">Abnormal</option><option value="critical">Critical</option></select><input name="file" type="file" accept=".pdf,image/png,image/jpeg" className={input} /></div><div className="flex items-center gap-3"><SubmitButton busy="Publishing…">📤 Publish result</SubmitButton><Flash state={s} /></div></form>;
}
