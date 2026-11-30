'use client';
import { useActionState } from 'react';
import { addRecord, prescribe, orderLab } from '@/actions/clinical';
import SubmitButton from './SubmitButton';
import { Flash, input, label, Card } from './ui';
import { RECORD_TYPES } from '@/lib/validate';

export function AddRecordForm({ patientId }) {
  const [s, a] = useActionState(addRecord, null);
  return (
    <form action={a} className="grid gap-3 sm:grid-cols-2">
      <input type="hidden" name="patient_id" value={patientId} />
      <div><label className={label}>Title</label><input name="title" required className={input} placeholder="e.g. Fever follow-up" /></div>
      <div><label className={label}>Type</label><select name="type" className={input}>{RECORD_TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
      <div className="sm:col-span-2"><label className={label}>Diagnosis</label><input name="diagnosis" className={input} /></div>
      <div className="sm:col-span-2"><label className={label}>Clinical notes</label><textarea name="notes" rows={3} className={input} /></div>
      <div className="grid grid-cols-3 gap-2 sm:col-span-2 sm:grid-cols-6">
        {[['sys', 'SYS'], ['dia', 'DIA'], ['hr', 'HR'], ['temp', '°F'], ['spo2', 'SpO₂'], ['weight', 'Kg']].map(([n, p]) => <input key={n} name={n} type="number" step="any" placeholder={p} className={input} />)}
      </div>
      <div className="sm:col-span-2"><label className={label}>Attach report (PDF/PNG/JPG, max 5 MB)</label><input name="file" type="file" accept=".pdf,image/png,image/jpeg" className={input} /></div>
      <div className="flex items-center gap-3 sm:col-span-2"><SubmitButton busy="Saving…">💾 Save record</SubmitButton><Flash state={s} /></div>
    </form>
  );
}
export function PrescribeForm({ patientId }) {
  const [s, a] = useActionState(prescribe, null);
  return (
    <form action={a} className="space-y-3"><input type="hidden" name="patient_id" value={patientId} />
      <div><label className={label}>One drug per line: Drug, dose, frequency, days</label><textarea name="drugs" rows={4} required className={`${input} font-mono`} placeholder={'Paracetamol 650mg, 1 tablet, TDS, 5\nPantoprazole 40mg, 1 tablet, OD, 7'} /></div>
      <div className="flex items-center gap-3"><SubmitButton busy="Issuing…">💊 Issue prescription</SubmitButton><Flash state={s} /></div></form>
  );
}
export function OrderLabForm({ patientId, labs }) {
  const [s, a] = useActionState(orderLab, null);
  return (
    <form action={a} className="grid gap-3 sm:grid-cols-2"><input type="hidden" name="patient_id" value={patientId} />
      <div><label className={label}>Test</label><input name="test" required className={input} placeholder="e.g. Thyroid Profile" /></div>
      <div><label className={label}>Laboratory</label><select name="lab_id" className={input}>{labs.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></div>
      <div className="flex items-center gap-3 sm:col-span-2"><SubmitButton busy="Ordering…">🧪 Order test</SubmitButton><Flash state={s} /></div></form>
  );
}
