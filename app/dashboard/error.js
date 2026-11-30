'use client';
import { useEffect } from 'react';
export default function DashError({ error, reset }) {
  useEffect(() => { console.error(JSON.stringify({ level: 'error', scope: 'dashboard', message: error.message, digest: error.digest })); }, [error]);
  return <div className="grid place-items-center py-20 text-center"><div className="text-6xl">🩹</div><h2 className="mt-3 text-xl font-bold">This section failed to load</h2><p className="mt-1 text-sm text-slate-500">{error.message}</p><button onClick={reset} className="mt-4 rounded-xl bg-teal-600 px-5 py-2 font-semibold text-white active:scale-95">Retry</button></div>;
}
