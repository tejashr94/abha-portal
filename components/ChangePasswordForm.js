'use client';
import { useState, useActionState, useEffect, useRef } from 'react';
import { changePassword } from '@/actions/auth';
import SubmitButton from './SubmitButton';
import { Flash, input, label } from './ui';

export default function ChangePasswordForm() {
  const [state, formAction] = useActionState(changePassword, null);
  const formRef = useRef(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  // Clear inputs on successful password update
  useEffect(() => {
    if (state?.ok) {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      if (formRef.current) formRef.current.reset();
    }
  }, [state]);

  // Calculate password strength
  function getStrength(p) {
    if (!p) return 0;
    let score = 0;
    if (p.length >= 6) score += 1;
    if (p.length >= 10) score += 1;
    if (/[A-Z]/.test(p)) score += 1;
    if (/[0-9]/.test(p)) score += 1;
    if (/[^A-Za-z0-9]/.test(p)) score += 1;
    return Math.min(score, 4);
  }

  const strength = getStrength(newPassword);
  const strengthLabels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-slate-200', 'bg-rose-500', 'bg-amber-500', 'bg-sky-500', 'bg-emerald-500'];

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      {/* Current Password */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className={label}>Current Password</label>
          <button
            type="button"
            onClick={() => setShowCurrent(!showCurrent)}
            className="text-[11px] font-semibold text-teal-700 hover:text-teal-900"
          >
            {showCurrent ? 'Hide' : 'Show'}
          </button>
        </div>
        <div className="relative">
          <input
            name="current_password"
            type={showCurrent ? 'text' : 'password'}
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className={`${input} pr-10`}
            placeholder="Enter your current password"
            autoComplete="current-password"
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
            🔒
          </div>
        </div>
      </div>

      {/* New Password */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className={label}>New Password</label>
          <button
            type="button"
            onClick={() => setShowNew(!showNew)}
            className="text-[11px] font-semibold text-teal-700 hover:text-teal-900"
          >
            {showNew ? 'Hide' : 'Show'}
          </button>
        </div>
        <div className="relative">
          <input
            name="new_password"
            type={showNew ? 'text' : 'password'}
            required
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={`${input} pr-10`}
            placeholder="Minimum 6 characters"
            autoComplete="new-password"
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
            🔑
          </div>
        </div>

        {/* Strength Meter */}
        {newPassword && (
          <div className="mt-1.5 space-y-1">
            <div className="flex h-1.5 gap-1 overflow-hidden rounded-full bg-slate-100">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-full flex-1 transition-all duration-200 ${
                    idx < strength ? strengthColors[strength] : 'bg-transparent'
                  }`}
                />
              ))}
            </div>
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>Strength: <b>{strengthLabels[strength]}</b></span>
              <span className="text-[10px]">Min. 6 chars, uppercase &amp; numbers recommended</span>
            </div>
          </div>
        )}
      </div>

      {/* Confirm New Password */}
      <div>
        <label className={label}>Confirm New Password</label>
        <div className="relative">
          <input
            name="confirm_password"
            type={showNew ? 'text' : 'password'}
            required
            minLength={6}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={`${input} pr-10`}
            placeholder="Re-enter your new password"
            autoComplete="new-password"
          />
          {confirmPassword && newPassword && (
            <span
              className={`absolute inset-y-0 right-0 flex items-center pr-3 text-sm font-bold ${
                confirmPassword === newPassword ? 'text-emerald-600' : 'text-rose-500'
              }`}
            >
              {confirmPassword === newPassword ? '✓' : '✗'}
            </span>
          )}
        </div>
        {confirmPassword && confirmPassword !== newPassword && (
          <span className="text-[11px] text-rose-500 block mt-1">
            Passwords do not match yet
          </span>
        )}
      </div>

      <Flash state={state} />

      <div className="pt-1">
        <SubmitButton
          className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-teal-700 to-cyan-700 px-6 py-2.5 text-sm font-bold text-white shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-95 transition disabled:opacity-60"
          busy="Updating password in database…"
        >
          Update Password
        </SubmitButton>
      </div>
    </form>
  );
}
