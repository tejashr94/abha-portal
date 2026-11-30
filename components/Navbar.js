'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { locales, localeNames } from '@/lib/i18n';

export default function Navbar({ t, lang }) {
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(0);

  useEffect(() => {
    const f = () => setSc(window.scrollY);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  const prog =
    typeof document !== 'undefined'
      ? (sc / Math.max(document.documentElement.scrollHeight - innerHeight, 1)) * 100
      : 0;

  const navLinks = [
    { label: t.nav?.[0] || 'Features', href: '#features' },
    { label: t.nav?.[1] || 'Roles', href: '#roles' },
    { label: t.nav?.[2] || 'How it works', href: '#how' },
    { label: t.nav?.[3] || 'Health Awareness', href: '#health-awareness' },
    { label: t.nav?.[4] || 'Vitals Guide', href: '#vitals-guide' },
    { label: t.nav?.[5] || 'Govt Schemes', href: '#schemes' },
    { label: t.nav?.[6] || 'FAQ', href: '#faq' },
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed inset-x-0 top-0 z-[60] h-1">
        <div
          className="h-full bg-gradient-to-r from-orange-400 via-white to-green-500 transition-[width]"
          style={{ width: `${prog}%` }}
        />
      </div>

      <header
        className={`fixed inset-x-0 top-1 z-50 transition-all ${
          sc > 20 ? 'bg-teal-950/95 shadow-xl backdrop-blur-md' : 'bg-teal-950/80 backdrop-blur-sm'
        }`}
      >
        {/* Main Navigation Bar */}
        <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
          <Link
            href={lang === 'en' ? '/' : `/${lang}`}
            className="flex items-center gap-2.5 font-bold text-white shrink-0"
          >
            <Image src="/logo.svg" alt="ABHA logo" width={36} height={36} priority />
            <div className="leading-tight">
              <span className="font-extrabold text-base tracking-tight block">
                {t.brandTitle || 'ABHA Health Record'}
              </span>
              <span className="text-[10px] text-teal-200 font-normal hidden sm:block">
                {t.brandSub || 'One Nation · One Record'}
              </span>
            </div>
          </Link>

          <nav className="ml-4 hidden items-center gap-5 text-xs lg:text-sm font-medium text-teal-100 xl:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-white hover:underline whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <Link href="/institutions" className="hover:text-white transition whitespace-nowrap">
              {t.network || 'Network'}
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="flex overflow-hidden rounded-full bg-white/10 text-xs font-semibold text-white">
              {locales.map((l) => (
                <Link
                  key={l}
                  href={l === 'en' ? '/' : `/${l}`}
                  className={`px-2.5 py-1 transition ${
                    l === lang ? 'bg-white text-teal-900 shadow' : 'hover:bg-white/20'
                  }`}
                >
                  {localeNames[l]}
                </Link>
              ))}
            </div>

            <Link
              href="/login"
              className="hidden rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 px-4 py-1.5 text-xs sm:text-sm font-bold text-teal-950 shadow-lg transition hover:scale-105 active:scale-95 sm:inline-block"
            >
              {t.login}
            </Link>

            <button
              className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-xl text-white xl:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {open && (
          <div className="animate-pop mx-3 mb-3 grid gap-1 rounded-2xl bg-teal-950/95 p-4 text-white shadow-2xl border border-teal-800/80 xl:hidden">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/institutions"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 text-sm hover:bg-white/10"
            >
              Network Facilities
            </Link>
            <div className="pt-2 border-t border-white/10 mt-1">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 py-2.5 text-center font-bold text-teal-950"
              >
                {t.login}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Back to top button */}
      {sc > 600 && (
        <button
          onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}
          className="animate-pop fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-teal-600 text-xl text-white shadow-xl transition hover:scale-110 active:scale-90"
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </>
  );
}
