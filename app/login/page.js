import Link from 'next/link';
import Image from 'next/image';
import AuthCard from '@/components/AuthCard';

export const metadata = {
  title: 'ABHA Access & Registration | Sign In / Sign Up',
  description: 'Ayushman Bharat Digital Mission (ABDM) unified health portal login and patient self-registration.',
};

export default async function LoginPage({ searchParams }) {
  const { next = '/dashboard' } = await searchParams;

  const liveTickerEvents = [
    { loc: 'AIIMS New Delhi', act: 'Consent Verified', time: '12s ago', icon: '🟢' },
    { loc: 'PGIMER Chandigarh', act: 'OPD Token #184 Issued', time: '28s ago', icon: '⚡' },
    { loc: 'Dr Lal PathLabs', act: 'CBC & Lipid Report Linked', time: '41s ago', icon: '🧪' },
    { loc: 'PM Jan Aushadhi', act: 'Generic Rx Dispensed', time: '59s ago', icon: '💊' },
    { loc: 'Apollo Hospital', act: 'Discharge Summary Synced', time: '1m ago', icon: '🏥' },
    { loc: 'Tele-MANAS', act: 'Secure Consult Logged', time: '2m ago', icon: '📞' },
  ];

  return (
    <div className="relative min-h-screen w-full bg-slate-50 lg:grid lg:grid-cols-12 overflow-hidden">
      {/* LEFT COLUMN: Dynamic Interactive ABDM Showcase (5 or 6 cols on lg) */}
      <div className="relative hidden lg:col-span-5 xl:col-span-6 lg:flex lg:flex-col lg:justify-between overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-slate-950 p-8 xl:p-12 text-white">
        {/* Animated Background Mesh & Floating Glow Blobs */}
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>
        <div className="pointer-events-none absolute -left-20 -top-20 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -right-20 top-1/2 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl animate-blob [animation-delay:4s]" />
        <div className="pointer-events-none absolute left-1/3 -bottom-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl animate-blob [animation-delay:8s]" />

        {/* Top Header / Branding */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-3 font-bold text-lg text-white hover:text-teal-200 transition"
          >
            <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-teal-500/20 ring-1 ring-teal-400/30 backdrop-blur group-hover:scale-105 transition">
              <Image src="/logo.svg" alt="ABHA" width={28} height={28} priority />
            </div>
            <div>
              <div className="font-extrabold tracking-tight text-base">ABHA Health Record</div>
              <div className="text-[10px] uppercase font-mono tracking-wider text-teal-300">
                Ayushman Bharat Digital Mission
              </div>
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-200 backdrop-blur-sm transition hover:bg-teal-500/20 hover:text-white"
          >
            <span>←</span> Home Portal
          </Link>
        </div>

        {/* Center Showcase: Holographic ABHA Digital Smart Card Preview */}
        <div className="relative z-10 my-auto py-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span>Zero-Knowledge EHR · TLS 1.3 End-to-End</span>
          </div>

          <h1 className="text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight">
            One Nation.<br />
            <span className="bg-gradient-to-r from-teal-200 via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              One Health Record.
            </span>
          </h1>

          <p className="mt-3 text-sm xl:text-base text-teal-100/90 leading-relaxed max-w-lg">
            Empowering 1.4 billion citizens with instant ownership of medical records, diagnostic reports, and digital prescriptions across all network hospitals and clinics.
          </p>

          {/* Interactive Tilt Holographic ABHA Card Sample */}
          <div className="mt-7 max-w-md">
            <div className="group relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-teal-800/80 via-teal-900/90 to-slate-900/95 p-6 shadow-2xl backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:shadow-teal-500/20 hover:shadow-2xl">
              {/* Holographic Sheen Sweep */}
              <div className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-holo" />

              {/* Tricolor Government Header Bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-orange-400 via-white to-green-500" />

              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
                    National Health Authority · ABDM
                  </span>
                  <div className="text-xs font-semibold text-white/90">Ayushman Bharat Health Account</div>
                </div>
                <div className="flex items-center gap-1.5 rounded-md bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-400/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active
                </div>
              </div>

              {/* Card Body */}
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <div className="text-xl font-bold text-white tracking-wide">Tejash Rai</div>
                  <div className="flex items-center gap-2 mt-1 text-xs text-teal-200">
                    <span>Male</span>
                    <span>·</span>
                    <span className="rounded bg-teal-700/50 px-1.5 py-0.5 font-bold text-white text-[11px]">O+</span>
                    <span>·</span>
                    <span>DOB: 2003-09-02</span>
                  </div>
                  <div className="mt-3 font-mono text-xs tracking-wider text-emerald-300 font-semibold">
                    tejash.rai@abdm
                  </div>
                </div>

                {/* Digital Chip + Mini QR */}
                <div className="flex flex-col items-end gap-2">
                  <div className="h-7 w-9 rounded-md bg-gradient-to-tr from-amber-300 via-yellow-200 to-amber-400 shadow-md border border-amber-400/50 flex items-center justify-center">
                    <div className="h-4 w-6 rounded-sm border border-amber-600/40 grid grid-cols-2 gap-0.5 p-0.5">
                      <div className="border-b border-r border-amber-600/30" />
                      <div className="border-b border-amber-600/30" />
                      <div className="border-r border-amber-600/30" />
                      <div />
                    </div>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-white p-1 shadow">
                    <div className="h-full w-full bg-slate-900 rounded-[2px] grid grid-cols-3 gap-0.5 p-0.5">
                      <div className="bg-white rounded-[1px]" />
                      <div className="bg-teal-700 rounded-[1px]" />
                      <div className="bg-white rounded-[1px]" />
                      <div className="bg-teal-700 rounded-[1px]" />
                      <div className="bg-white rounded-[1px]" />
                      <div className="bg-teal-700 rounded-[1px]" />
                      <div className="bg-white rounded-[1px]" />
                      <div className="bg-teal-700 rounded-[1px]" />
                      <div className="bg-white rounded-[1px]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* 14-Digit ABHA Number Display */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-teal-300/80">14-Digit ABHA Number</div>
                  <div className="font-mono text-base font-bold tracking-widest text-white">
                    91-9876-5432-1098
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] uppercase tracking-wider text-teal-300/80">Consent Protocol</div>
                  <div className="text-xs font-semibold text-emerald-300">ABDM Milestones 1-3</div>
                </div>
              </div>
            </div>
          </div>

          {/* Institutional Access Box */}
          <div className="mt-6 rounded-2xl border border-teal-500/20 bg-teal-900/40 p-4 backdrop-blur-md max-w-md">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <span>🏥</span> Hospital, Pharmacy &amp; Lab Onboarding
            </div>
            <p className="mt-1.5 text-xs text-teal-100/90 leading-relaxed">
              Institutional accounts for Doctors, Labs, and Pharmacists are created through the Platform Administrators. Contact to receive credentials:
            </p>
            <div className="mt-2.5 space-y-1.5">
              <div className="flex items-center justify-between rounded-xl bg-teal-950/60 px-3 py-1.5 border border-teal-500/30">
                <span className="font-mono text-xs font-semibold text-emerald-300 selection:bg-emerald-300 selection:text-teal-950">
                  tejashr94@gmail.com
                </span>
                <a
                  href="mailto:tejashr94@gmail.com?subject=Institutional%20ABHA%20Access%20Request"
                  className="text-[11px] font-bold text-teal-200 hover:text-white underline"
                >
                  Contact Tejash ↗
                </a>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-teal-950/60 px-3 py-1.5 border border-teal-500/30">
                <span className="font-mono text-xs font-semibold text-emerald-300 selection:bg-emerald-300 selection:text-teal-950">
                  kapiilgupta05@gmail.com
                </span>
                <a
                  href="mailto:kapiilgupta05@gmail.com?subject=Institutional%20ABHA%20Access%20Request"
                  className="text-[11px] font-bold text-teal-200 hover:text-white underline"
                >
                  Contact Kapil ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Live ABDM Network Ticker Strip */}
        <div className="relative z-10 border-t border-teal-800/60 pt-4">
          <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-teal-300">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>LIVE ABDM NETWORK ACTIVITY</span>
            </div>
            <span className="font-mono text-[10px] text-teal-400">Real-time Node</span>
          </div>

          <div className="overflow-hidden rounded-xl bg-teal-950/40 border border-teal-800/40 p-2">
            <div className="flex gap-4 animate-marquee whitespace-nowrap text-xs">
              {liveTickerEvents.concat(liveTickerEvents).map((e, idx) => (
                <div key={idx} className="inline-flex items-center gap-2 rounded-lg bg-teal-900/50 px-2.5 py-1 text-teal-100">
                  <span>{e.icon}</span>
                  <span className="font-semibold text-white">{e.loc}</span>
                  <span className="text-teal-300">· {e.act}</span>
                  <span className="text-[10px] text-teal-400 font-mono">({e.time})</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-1 text-[11px] text-teal-300/80">
            <div>Team ABHA · Kapil Gupta (12404840) &amp; Tejash Rai (12412964)</div>
            <div>Admins: tejashr94@gmail.com · kapiilgupta05@gmail.com</div>
          </div>
        </div>

        {/* Dynamic ECG Line tracing the bottom */}
        <div className="absolute inset-x-0 bottom-0 pointer-events-none opacity-40 overflow-hidden h-10">
          <svg className="w-full h-full" viewBox="0 0 1200 60" preserveAspectRatio="none">
            <path
              className="ecg-line stroke-emerald-400"
              fill="none"
              strokeWidth="2.5"
              d="M0,30 L200,30 L220,10 L230,50 L240,20 L250,38 L260,30 L500,30 L520,8 L530,52 L540,18 L550,40 L560,30 L800,30 L820,12 L830,50 L840,22 L850,38 L860,30 L1100,30 L1120,8 L1130,52 L1140,18 L1150,40 L1160,30 L1200,30"
            />
          </svg>
        </div>
      </div>

      {/* RIGHT COLUMN: Interactive Animated AuthCard Form */}
      <div className="relative lg:col-span-7 xl:col-span-6 flex flex-col items-center justify-center p-4 sm:p-8 lg:p-10 xl:p-14 overflow-y-auto">
        {/* Subtle Background Glow Spheres */}
        <div className="pointer-events-none absolute top-10 right-10 h-72 w-72 rounded-full bg-teal-100/60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 left-10 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl" />

        <div className="relative z-10 w-full max-w-xl">
          {/* Mobile top bar */}
          <div className="mb-6 lg:hidden flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-teal-950">
              <div className="grid h-8 w-8 place-items-center rounded-xl bg-teal-600 text-white shadow">
                <Image src="/logo.svg" alt="" width={22} height={22} />
              </div>
              <div>
                <span className="block text-sm font-extrabold leading-tight">ABHA Health Record</span>
                <span className="text-[10px] text-teal-700 font-medium">One Nation · One Record</span>
              </div>
            </Link>
            <Link
              href="/"
              className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-200"
            >
              ← Home
            </Link>
          </div>

          {/* Interactive Sliding AuthCard with Real-Time Card Preview and Interactive Elements */}
          <AuthCard next={next} />

          {/* Trust badges footer below form */}
          <div className="mt-8 text-center space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="text-emerald-600">🔒</span> 256-Bit TLS Encryption
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-teal-600">🛡️</span> ABDM M1-M3 Certified
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-sky-600">🇮🇳</span> Digital India Initiative
              </span>
            </div>

            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-700 transition"
              >
                <span>←</span> Return to Portal Home &amp; Disease Literacy Hub
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
