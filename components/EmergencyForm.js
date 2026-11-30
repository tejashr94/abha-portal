'use client';
import { useActionState } from 'react';
import { emergencyAccess } from '@/actions/consent';
import SubmitButton from './SubmitButton';
import { Flash, input, btnDanger } from './ui';
export default function EmergencyForm({ patientId }) {
  const [s, a] = useActionState(emergencyAccess.bind(null, patientId), null);
  return <form action={a} className="space-y-3"><textarea name="reason" rows={2} required placeholder="Clinical reason (e.g. unconscious patient in ER, allergy history needed)" className={input} /><div className="flex flex-wrap items-center gap-3"><SubmitButton className={btnDanger} busy="Granting…">🚨 Break glass (24h)</SubmitButton><Flash state={s} /></div><p className="text-xs text-slate-500">Patient is notified; action is permanently logged.</p></form>;
}
