import Link from 'next/link';
export default function NotFound() {
  return <div className="grid min-h-screen place-items-center bg-gradient-to-br from-teal-900 to-cyan-900 p-6 text-center text-white"><div><div className="text-7xl animate-float">🔍</div><h1 className="mt-4 text-4xl font-extrabold">404 — Record not found</h1><p className="mt-2 text-teal-100">The page you are looking for does not exist or you may not have access.</p><Link href="/" className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-teal-800 transition hover:scale-105">Back to home</Link></div></div>;
}
