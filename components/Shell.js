'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { logout } from '@/actions/auth';
import { ROLE_META } from '@/lib/rbac';

export default function Shell({ nav, user, children }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const best = nav.filter((n) => (n.href === '/dashboard' ? path === n.href : path === n.href || path.startsWith(n.href + '/'))).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  const active = (h) => h === best;
  const meta = ROLE_META[user.role];
  const Links = ({ onClick }) => nav.map((n) => (
    <Link key={n.href} href={n.href} onClick={onClick} className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active(n.href) ? 'bg-white/15 text-white shadow-inner' : 'text-teal-100 hover:bg-white/10 hover:text-white'}`}>
      <span className="text-lg transition group-hover:scale-125">{n.icon}</span>{n.label}
    </Link>
  ));
  return (
    <div className="flex min-h-screen">
      {open && <div className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-gradient-to-b from-teal-900 via-teal-800 to-cyan-900 p-4 text-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <Link href="/" className="mb-6 flex items-center gap-3 px-2"><Image src="/logo.svg" alt="" width={38} height={38} /><div><div className="font-bold leading-tight">ABHA Health Record</div><div className="text-[11px] text-teal-200">One Nation · One Record</div></div></Link>
        <nav className="scroll-thin flex-1 space-y-1 overflow-y-auto"><Links onClick={() => setOpen(false)} /></nav>
        <div className="mt-3 rounded-2xl bg-white/10 p-3 text-xs text-teal-100"><div className="font-semibold text-white">Team ABHA</div>Kapil Gupta · Tejash Rai</div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur sm:px-6">
          <button className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-xl lg:hidden" onClick={() => setOpen(true)} aria-label="Menu">☰</button>
          <div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-500 animate-ring" /> Secure session · TLS · consent enforced</div>
          <div className="ml-auto flex items-center gap-3">
            <div className="text-right leading-tight"><div className="text-sm font-semibold text-slate-800">{user.name}</div><div className="text-[11px] text-slate-500">{meta.icon} {meta.label}</div></div>
            <form action={logout}><button className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-600 active:scale-95">Logout</button></form>
          </div>
        </header>
        <main className="w-full flex-1 p-4 pb-24 sm:p-6 lg:pb-8">{children}</main>
        <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden">
          {nav.slice(0, 3).map((n) => <Link key={n.href} href={n.href} className={`flex flex-col items-center py-2 text-[11px] ${active(n.href) ? 'text-teal-700 font-semibold' : 'text-slate-500'}`}><span className="text-xl">{n.icon}</span>{n.label.split(' ')[0]}</Link>)}
          <button onClick={() => setOpen(true)} className="flex flex-col items-center py-2 text-[11px] text-slate-500"><span className="text-xl">⋯</span>More</button>
        </nav>
      </div>
    </div>
  );
}
