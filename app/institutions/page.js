import Link from 'next/link';
import { db } from '@/lib/db';
import InstitutionGrid from '@/components/InstitutionGrid';
// Unit II: ISR - statically generated, revalidated at most every 60 seconds.
export const revalidate = 60;
export const metadata = { title: 'Participating institutions', description: 'Hospitals, pharmacies and laboratories on the ABHA network.' };
export default async function Institutions() {
  const items = await db.list('institutions');
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-teal-50 to-slate-50">
      <div className="bg-gradient-to-r from-teal-900 to-cyan-800 px-4 py-14 text-white sm:px-6"><div className="mx-auto max-w-7xl"><Link href="/" className="text-sm text-teal-200 hover:text-white">← Home</Link><h1 className="mt-3 text-4xl font-extrabold">Participating institutions</h1><p className="mt-2 text-teal-100">ISR page · rendered {new Date().toLocaleTimeString('en-IN')} · refreshes every 60 s</p></div></div>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8 rounded-2xl border border-teal-200 bg-white p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-bold text-slate-900">🏥 Want to register your hospital, pharmacy, or laboratory?</h3>
            <p className="text-xs text-slate-500">
              Institutional accounts are onboarded by the Platform Administrator. Contact us to receive institutional credentials and start managing your medical staff.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="mailto:tejashr94@gmail.com?subject=Institution%20Registration%20Request%20-%20ABHA%20Network"
              className="shrink-0 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-bold text-white shadow hover:bg-teal-800 active:scale-95 transition"
            >
              ✉️ tejashr94@gmail.com
            </a>
            <a
              href="mailto:kapiilgupta05@gmail.com?subject=Institution%20Registration%20Request%20-%20ABHA%20Network"
              className="shrink-0 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-bold text-white shadow hover:bg-teal-800 active:scale-95 transition"
            >
              ✉️ kapiilgupta05@gmail.com
            </a>
          </div>
        </div>
        <InstitutionGrid items={items} />
      </div>
    </div>
  );
}
