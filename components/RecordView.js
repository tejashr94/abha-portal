import { Badge, fmtDate } from './ui';
import { db } from '@/lib/db';
// Shared by the full page AND the intercepted modal.
export default async function RecordView({ rec }) {
  const [doc, inst, patient] = await Promise.all([db.get('users', rec.doctor_id), db.get('institutions', rec.institution_id), db.get('users', rec.patient_id)]);
  const instLoc = inst ? [inst.city, inst.state].filter(Boolean).join(', ') : '';
  const instLabel = inst ? (instLoc ? `${inst.name} (${instLoc})` : inst.name) : 'Patient upload';
  const v = rec.vitals || {};
  const vit = [['❤️', 'Heart rate', v.hr && `${v.hr} bpm`], ['🩸', 'BP', v.sys && `${v.sys}/${v.dia}`], ['🌡️', 'Temp', v.temp && `${v.temp}°F`], ['🫁', 'SpO₂', v.spo2 && `${v.spo2}%`], ['⚖️', 'Weight', v.weight && `${v.weight} kg`]].filter((x) => x[2]);
  return (
    <div className="space-y-4">
      <div><Badge tone="teal">{rec.type}</Badge> {rec.source === 'patient' && <Badge tone="violet">Self-uploaded</Badge>}<h2 className="mt-2 text-2xl font-bold text-slate-900">{rec.title}</h2><p className="text-sm text-slate-500">{fmtDate(rec.date)} · {instLabel} · {doc ? doc.name : patient?.name}</p></div>
      {rec.diagnosis && <div className="rounded-2xl bg-teal-50 p-4"><div className="text-xs font-semibold uppercase text-teal-700">Diagnosis</div><div className="font-semibold text-slate-800">{rec.diagnosis}</div></div>}
      {vit.length > 0 && <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">{vit.map(([i, l, val]) => <div key={l} className="rounded-xl bg-slate-50 p-3 text-center"><div>{i}</div><div className="font-bold text-slate-800">{val}</div><div className="text-[11px] text-slate-500">{l}</div></div>)}</div>}
      {rec.notes && <div><div className="text-xs font-semibold uppercase text-slate-500">Clinical notes</div><p className="mt-1 whitespace-pre-wrap text-slate-700">{rec.notes}</p></div>}
      {rec.file_name && <a href={rec.file_url || '#'} target="_blank" className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 hover:bg-slate-50"><span className="text-2xl">📎</span><span className="text-sm font-medium">{rec.file_name}</span><span className="ml-auto text-xs text-slate-400">{rec.file_url ? 'Open' : 'mock file'}</span></a>}
    </div>
  );
}
