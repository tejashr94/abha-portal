'use client';
import { useState, useActionState } from 'react';
import { login, registerPatient } from '@/actions/auth';
import SubmitButton from './SubmitButton';
import { Flash, input, label } from './ui';

export default function AuthCard({ next = '/dashboard' }) {
  const [tab, setTab] = useState('login'); // 'login' | 'signup'

  // Login form state
  const [loginState, loginAction] = useActionState(login, null);
  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Signup form state
  const [signupState, signupAction] = useActionState(registerPatient, null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [signupUsername, setSignupUsername] = useState('');
  const [rawAbha, setRawAbha] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  // Format 14-digit ABHA input as XX-XXXX-XXXX-XXXX
  function handleAbhaChange(e) {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 14);
    setRawAbha(digits);
  }

  function getFormattedAbha() {
    if (!rawAbha) return '';
    const parts = [];
    if (rawAbha.length > 0) parts.push(rawAbha.slice(0, 2));
    if (rawAbha.length > 2) parts.push(rawAbha.slice(2, 6));
    if (rawAbha.length > 6) parts.push(rawAbha.slice(6, 10));
    if (rawAbha.length > 10) parts.push(rawAbha.slice(10, 14));
    return parts.join('-');
  }

  // Calculate password strength
  function getPasswordStrength(p) {
    if (!p) return 0;
    let score = 0;
    if (p.length >= 6) score += 1;
    if (p.length >= 10) score += 1;
    if (/[A-Z]/.test(p)) score += 1;
    if (/[0-9]/.test(p)) score += 1;
    if (/[^A-Za-z0-9]/.test(p)) score += 1;
    return Math.min(score, 4);
  }

  const pwStrength = getPasswordStrength(signupPassword);
  const strengthLabels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['bg-slate-200', 'bg-rose-500', 'bg-amber-500', 'bg-sky-500', 'bg-emerald-500'];

  return (
    <div className="w-full max-w-xl mx-auto rounded-3xl bg-white/95 p-6 sm:p-8 shadow-2xl ring-1 ring-slate-200/80 backdrop-blur-xl transition-all duration-300">
      {/* Dynamic Sliding Header Tab Pill Switcher */}
      <div className="mb-6">
        <div className="relative flex rounded-2xl bg-slate-100/90 p-1.5 shadow-inner">
          {/* Animated sliding indicator */}
          <div
            className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-xl bg-white shadow-md transition-all duration-400 cubic-bezier(0.34, 1.56, 0.64, 1) ${
              tab === 'login' ? 'left-1.5' : 'left-[calc(50%+1.5px)]'
            }`}
          />
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`relative z-10 flex-1 py-2.5 text-center text-sm font-bold transition-all duration-200 ${
              tab === 'login'
                ? 'text-teal-950 scale-[1.02]'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <span>🔑</span> Sign In
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTab('signup')}
            className={`relative z-10 flex-1 py-2.5 text-center text-sm font-bold transition-all duration-200 ${
              tab === 'signup'
                ? 'text-teal-950 scale-[1.02]'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <span>🧑‍🦱</span> Patient Sign Up
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.2 text-[10px] font-extrabold text-emerald-800">
                Instant ID
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Sliding Form Panels Container */}
      <div className="relative overflow-hidden">
        <div
          className={`flex w-[200%] transition-transform duration-500 ease-in-out ${
            tab === 'login' ? 'translate-x-0' : '-translate-x-1/2'
          }`}
        >
          {/* ==================== PANEL 1: LOGIN ==================== */}
          <div className="w-1/2 pr-3 space-y-4">
            <div className="mb-3 flex items-start justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-200/60 shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse"></span>
                  ABDM Secured Gateway
                </div>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 tracking-tight">
                  Welcome back
                </h2>
                <p className="text-xs text-slate-500">
                  Authenticate using your ABHA number, handle, or username &amp; password.
                </p>
              </div>

              {/* Security Shield Icon */}
              <div className="hidden sm:grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-tr from-teal-50 to-emerald-50 text-2xl text-teal-700 shadow-inner border border-teal-100">
                🛡️
              </div>
            </div>

            <form action={loginAction} className="space-y-4">
              <input type="hidden" name="next" value={next} />

              {/* Identifier Input */}
              <div>
                <label className={label}>ABHA Number / ABHA Address / Username</label>
                <div className="relative">
                  <input
                    name="identifier"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    className={`${input} pl-10 pr-4 transition-all duration-200 focus:scale-[1.005]`}
                    placeholder="e.g. tejash.rai@abdm or 91987654321098 or admin"
                    autoComplete="username"
                    required
                  />
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    🪪
                  </div>
                  {loginId && (
                    <button
                      type="button"
                      onClick={() => setLoginId('')}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs text-slate-400 hover:text-slate-600"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Password */}
              <div>
                <label className={label}>Password</label>
                <div className="relative">
                  <input
                    name="password"
                    type={showLoginPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className={`${input} pl-10 pr-10 transition-all duration-200 focus:scale-[1.005]`}
                    placeholder="Enter your password"
                    required
                  />
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    🔑
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-sm text-slate-400 hover:text-slate-700 transition"
                    title={showLoginPassword ? 'Hide password' : 'Show password'}
                  >
                    {showLoginPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              <Flash state={loginState} />

              {/* Sign In Submit Button with Glow Effect */}
              <SubmitButton
                className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 py-3.5 font-bold text-white shadow-lg shadow-teal-700/25 transition duration-300 hover:shadow-xl hover:shadow-teal-700/35 hover:scale-[1.01] active:scale-95 disabled:opacity-60"
                busy="Authenticating with ABDM Gateway…"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <span>Sign In to Portal</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </SubmitButton>

              <div className="text-center pt-1">
                <span className="text-xs text-slate-500">Need a digital health card? </span>
                <button
                  type="button"
                  onClick={() => setTab('signup')}
                  className="text-xs font-bold text-teal-700 hover:text-teal-900 hover:underline"
                >
                  Create Patient ABHA Account →
                </button>
              </div>

              {/* Institutional Registration Card */}
              <div className="rounded-2xl border border-sky-200/70 bg-gradient-to-br from-sky-50/80 to-teal-50/50 p-3.5 text-xs text-sky-950 space-y-1.5 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="font-bold flex items-center gap-1.5 text-sky-900">
                    <span>🏥</span>
                    <span>Hospitals, Pharmacies &amp; Labs</span>
                  </div>
                  <span className="rounded bg-sky-200/60 px-1.5 py-0.5 text-[10px] font-bold text-sky-800 uppercase">
                    Admin Managed
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Institutional logins are provisioned by Platform Administrators. Contact with facility details to obtain authorized credentials:
                </p>
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between">
                    <a
                      href="mailto:tejashr94@gmail.com?subject=Institutional%20ABHA%20Login%20Credentials%20Request"
                      className="font-mono text-xs font-bold text-teal-800 hover:underline hover:text-teal-950 flex items-center gap-1"
                    >
                      <span>✉️</span> tejashr94@gmail.com
                    </a>
                    <span className="text-[10px] text-slate-500 font-medium">Tejash Rai</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <a
                      href="mailto:kapiilgupta05@gmail.com?subject=Institutional%20ABHA%20Login%20Credentials%20Request"
                      className="font-mono text-xs font-bold text-teal-800 hover:underline hover:text-teal-950 flex items-center gap-1"
                    >
                      <span>✉️</span> kapiilgupta05@gmail.com
                    </a>
                    <span className="text-[10px] text-slate-500 font-medium">Kapil Gupta</span>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* ==================== PANEL 2: PATIENT SIGN UP ==================== */}
          <div className="w-1/2 pl-3 space-y-4">
            <div className="mb-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200/60 shadow-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Official Patient Registration
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 tracking-tight">
                Create ABHA Account
              </h2>
              <p className="text-xs text-slate-500">
                Self-register with your 14-digit ABHA number to generate your lifelong digital health ID.
              </p>
            </div>

            {/* LIVE DYNAMIC ABHA CARD MINI PREVIEW (Updates as user fills form) */}
            <div className="relative overflow-hidden rounded-2xl border border-teal-600/30 bg-gradient-to-r from-teal-900 via-teal-800 to-slate-900 p-3.5 text-white shadow-lg transition-all">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-400 via-white to-green-500" />
              <div className="flex items-center justify-between text-[10px] text-teal-200">
                <span className="font-bold uppercase tracking-wider">LIVE ABHA PREVIEW</span>
                <span className="font-mono text-emerald-300">
                  {rawAbha.length === 14 ? '✓ 14 DIGITS READY' : `${rawAbha.length}/14 DIGITS`}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm tracking-wide text-white truncate max-w-[180px]">
                    {fullName.trim() || 'Your Name'}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-teal-200 mt-0.5">
                    <span className="font-semibold text-emerald-300">
                      {bloodGroup ? `Blood: ${bloodGroup}` : 'Blood: —'}
                    </span>
                    <span>·</span>
                    <span className="font-mono text-teal-100">
                      {signupUsername ? `${signupUsername}@abdm` : 'username@abdm'}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono text-xs font-bold tracking-widest text-emerald-300">
                    {getFormattedAbha() || '91-XXXX-XXXX-XXXX'}
                  </div>
                </div>
              </div>
            </div>

            <form action={signupAction} className="space-y-3">
              {/* Full Name & Phone */}
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <label className={label}>Full Name</label>
                  <input
                    name="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={input}
                    placeholder="e.g. Ramesh Kumar"
                  />
                </div>
                <div>
                  <label className={label}>Mobile Number (10 digits)</label>
                  <div className="relative">
                    <input
                      name="phone"
                      required
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className={`${input} pr-8`}
                      placeholder="98XXXXXXXX"
                    />
                    {phone.length === 10 && /^[6-9]/.test(phone) && (
                      <span className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-xs text-emerald-600 font-bold">
                        ✓
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Permanent Address */}
              <div>
                <label className={label}>Permanent Address</label>
                <input
                  name="address"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className={input}
                  placeholder="House/Street, Ward, City, District, State, PIN"
                />
              </div>

              {/* Blood Group & 14-Digit ABHA */}
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <label className={label}>Blood Group</label>
                  <select
                    name="blood_group"
                    required
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className={input}
                  >
                    <option value="">Select blood group</option>
                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className={label}>14-Digit ABHA Number</label>
                    <span
                      className={`text-[10px] font-bold ${
                        rawAbha.length === 14 ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    >
                      {rawAbha.length}/14
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={getFormattedAbha()}
                      onChange={handleAbhaChange}
                      className={`${input} font-mono font-medium tracking-wider pr-8 ${
                        rawAbha.length === 14
                          ? 'border-emerald-400 bg-emerald-50/20 focus:border-emerald-500'
                          : ''
                      }`}
                      placeholder="91-XXXX-XXXX-XXXX"
                    />
                    <input type="hidden" name="abha_number" value={rawAbha} />
                    {rawAbha.length === 14 && (
                      <span className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-xs text-emerald-600 font-bold">
                        ✓
                      </span>
                    )}
                  </div>

                  {/* 14-Segment Micro Progress Bar */}
                  <div className="mt-1 flex gap-0.5">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-all duration-150 ${
                          i < rawAbha.length
                            ? rawAbha.length === 14
                              ? 'bg-emerald-500'
                              : 'bg-teal-500'
                            : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Username & Live ABHA Address */}
              <div>
                <label className={label}>Choose Username</label>
                <div className="relative">
                  <input
                    name="username"
                    required
                    value={signupUsername}
                    onChange={(e) =>
                      setSignupUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, ''))
                    }
                    className={`${input} pr-8`}
                    placeholder="e.g. ramesh.kumar"
                  />
                  {signupUsername.length >= 3 && (
                    <span className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-xs text-emerald-600 font-bold">
                      ✓
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className="text-teal-800 font-mono font-semibold">
                    Portal ABHA ID: <b>{signupUsername ? `${signupUsername}@abdm` : 'username@abdm'}</b>
                  </span>
                  <span className="text-slate-400 text-[10px]">3-30 lowercase characters</span>
                </div>
              </div>

              {/* Passwords with Live Strength Indicator */}
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className={label}>Password</label>
                    <button
                      type="button"
                      onClick={() => setShowSignupPassword(!showSignupPassword)}
                      className="text-[10px] text-teal-700 hover:text-teal-900"
                    >
                      {showSignupPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  <input
                    name="password"
                    type={showSignupPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    className={input}
                    placeholder="Min. 6 chars"
                  />
                  {signupPassword && (
                    <div className="mt-1">
                      <div className="flex h-1 gap-1 overflow-hidden rounded-full bg-slate-100">
                        {Array.from({ length: 4 }).map((_, idx) => (
                          <div
                            key={idx}
                            className={`h-full flex-1 transition-all ${
                              idx < pwStrength ? strengthColors[pwStrength] : 'bg-transparent'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-500">
                        Strength: {strengthLabels[pwStrength]}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label className={label}>Confirm Password</label>
                  <div className="relative">
                    <input
                      name="confirm_password"
                      type={showSignupPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`${input} pr-8`}
                      placeholder="Re-enter password"
                    />
                    {confirmPassword && signupPassword && (
                      <span
                        className={`absolute inset-y-0 right-0 flex items-center pr-2.5 text-xs font-bold ${
                          confirmPassword === signupPassword ? 'text-emerald-600' : 'text-rose-500'
                        }`}
                      >
                        {confirmPassword === signupPassword ? '✓' : '✗'}
                      </span>
                    )}
                  </div>
                  {confirmPassword && confirmPassword !== signupPassword && (
                    <span className="text-[10px] text-rose-500">Passwords do not match yet</span>
                  )}
                </div>
              </div>

              <Flash state={signupState} />

              {/* Patient Register Button with Shimmer Sweep */}
              <SubmitButton
                className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 py-3.5 font-bold text-white shadow-lg shadow-emerald-700/25 transition duration-300 hover:shadow-xl hover:shadow-emerald-700/35 hover:scale-[1.01] active:scale-95 disabled:opacity-60"
                busy="Registering your ABHA Account…"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <span>Register &amp; Get ABHA ID</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </SubmitButton>

              <div className="text-center pt-1">
                <span className="text-xs text-slate-500">Already registered on portal? </span>
                <button
                  type="button"
                  onClick={() => setTab('login')}
                  className="text-xs font-bold text-teal-700 hover:text-teal-900 hover:underline"
                >
                  Sign in with your credentials ←
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
