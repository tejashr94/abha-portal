'use client';
import { useEffect } from 'react';
export default function Error({ error, reset }) {
  useEffect(() => { console.error('[app-error]', error); }, [error]);
  return <div className="grid min-h-screen place-items-center p-6"><div className="max-w-md text-center"><div className="text-6xl">🩹</div><h1 className="mt-3 text-2xl font-bold">Something went wrong</h1><p className="mt-2 text-slate-500">{error.message}</p><button onClick={reset} className="mt-5 rounded-xl bg-teal-600 px-5 py-2.5 font-semibold text-white active:scale-95">Try again</button></div></div>;
}
