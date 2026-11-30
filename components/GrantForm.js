'use client';
import { useActionState } from 'react';
import { grantConsent } from '@/actions/consent';
import SubmitButton from './SubmitButton';
import { Flash, input, label } from './ui';
import DoctorCombobox from './DoctorCombobox';

export default function GrantForm({ doctors }) {
  const [s, a] = useActionState(grantConsent, null);
  return (
    <form action={a} className="grid gap-3 sm:grid-cols-4 items-start">
      <div className="sm:col-span-2">
        <label className={label}>Doctor &amp; Hospital</label>
        <DoctorCombobox doctors={doctors} resetTrigger={s?.ok} />
      </div>
      <div>
        <label className={label}>Duration</label>
        <select name="days" className={`${input} min-h-[46px]`}>
          <option value="1">24 hours</option>
          <option value="30">30 days</option>
          <option value="90">90 days</option>
          <option value="365">1 year</option>
        </select>
      </div>
      <div className="flex items-end pt-5 sm:pt-0">
        <SubmitButton
          className="group relative flex min-h-[46px] w-full items-center justify-center overflow-hidden rounded-xl border border-teal-400/50 bg-gradient-to-r from-teal-950 via-teal-900 to-slate-950 px-4 py-2.5 font-mono text-xs font-extrabold uppercase tracking-widest text-teal-200 shadow-lg shadow-teal-950/40 transition-all duration-300 hover:border-emerald-400 hover:text-white hover:shadow-xl hover:shadow-teal-500/25 hover:scale-[1.02] active:scale-95 disabled:opacity-60"
          busy="Encrypting Token…"
        >
          {/* Cyber Corner Decals */}
          <span className="pointer-events-none absolute top-0 left-0 h-1.5 w-1.5 border-t-2 border-l-2 border-emerald-400"></span>
          <span className="pointer-events-none absolute top-0 right-0 h-1.5 w-1.5 border-t-2 border-r-2 border-emerald-400"></span>
          <span className="pointer-events-none absolute bottom-0 left-0 h-1.5 w-1.5 border-b-2 border-l-2 border-emerald-400"></span>
          <span className="pointer-events-none absolute bottom-0 right-0 h-1.5 w-1.5 border-b-2 border-r-2 border-emerald-400"></span>

          {/* Holographic light sweep beam on hover */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />

          {/* Button Tech Content */}
          <span className="relative z-10 flex items-center justify-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
            </span>
            <span className="tracking-wider">GRANT</span>
            <span className="text-emerald-400 font-sans text-xs transition-transform duration-200 group-hover:translate-x-0.5">⚡</span>
          </span>
        </SubmitButton>
      </div>
      <div className="sm:col-span-4">
        <Flash state={s} />
      </div>
    </form>
  );
}
