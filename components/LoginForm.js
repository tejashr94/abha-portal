'use client';
import { useActionState, useState } from 'react';
import { login } from '@/actions/auth';
import SubmitButton from './SubmitButton';
import { Flash, input, label } from './ui';
import { ROLE_META } from '@/lib/rbac';

const demos = [['patient', 'kapil.gupta@abdm'], ['patient', 'tejash.rai@abdm'], ['doctor', 'dr.ananya'], ['doctor', 'dr.rohan'], ['pharmacy', 'pharma.jak'], ['lab', 'lab.lal'], ['admin', 'admin']];
export default function LoginForm({ next }) {
  const [s, a] = useActionState(login, null);
  const [id, setId] = useState(''); const [sent, setSent] = useState(false);
  return (
    <form action={a} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <div><label className={label}>ABHA number / ABHA address / User ID</label><input name="identifier" value={id} onChange={(e) => setId(e.target.value)} className={input} placeholder="91-1234-5678-9012 or name@abdm" autoComplete="username" required /></div>
      <div><label className={label}>One-time password</label>
        <div className="flex gap-2"><input name="otp" inputMode="numeric" maxLength={6} className={`${input} tracking-[.5em]`} placeholder="••••••" required /><button type="button" onClick={() => setSent(id.length > 2)} className="shrink-0 rounded-xl bg-teal-50 px-3 text-sm font-semibold text-teal-700 hover:bg-teal-100 active:scale-95">Send OTP</button></div>
        {sent && <p className="animate-pop mt-1 text-xs text-emerald-600">📲 OTP sent to the mobile linked with this ABHA. (Demo OTP: <b>123456</b>)</p>}</div>
      <Flash state={s} />
      <SubmitButton className="w-full rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 py-3 font-semibold text-white shadow-lg transition hover:shadow-xl active:scale-95 disabled:opacity-60" busy="Verifying…">Verify &amp; Login</SubmitButton>
      <div className="border-t pt-4"><div className="mb-2 text-xs font-semibold uppercase text-slate-500">Quick demo accounts (tap to fill)</div>
        <div className="flex flex-wrap gap-2">{demos.map(([r, u]) => <button key={u} type="button" onClick={() => { setId(u); setSent(true); document.querySelector('[name=otp]').value = '123456'; }} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium transition hover:border-teal-400 hover:bg-teal-50 active:scale-95">{ROLE_META[r].icon} {u}</button>)}</div></div>
    </form>
  );
}
