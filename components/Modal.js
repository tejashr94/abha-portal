'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
// Used by the intercepting route: records/@modal/(.)[id]
export default function Modal({ children }) {
  const router = useRouter();
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && router.back();
    addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [router]);
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-slate-900/60 backdrop-blur-sm sm:place-items-center" onClick={() => router.back()}>
      <div className="animate-pop max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:max-w-2xl sm:rounded-3xl sm:p-7" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => router.back()} className="float-right grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-lg hover:bg-slate-200" aria-label="Close">✕</button>
        {children}
      </div>
    </div>
  );
}
