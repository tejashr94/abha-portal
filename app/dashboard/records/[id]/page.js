import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { canViewRecord } from '@/lib/access';
import RecordView from '@/components/RecordView';
import { Card } from '@/components/ui';

// Unit V: dynamic metadata for a dynamic route
export async function generateMetadata({ params }) { const { id } = await params; const r = await db.get('records', id); return { title: r ? r.title : 'Record' }; }
export default async function RecordPage({ params }) {
  const { id } = await params; const u = await requireUser(['patient', 'doctor']);
  const rec = await db.get('records', id);
  if (!rec || !(await canViewRecord(u, rec))) notFound();
  if (u.role === 'doctor') await db.log(u, 'VIEW_RECORD', rec.title, rec.patient_id);
  return <div className="mx-auto max-w-3xl"><Link href="/dashboard/records" className="mb-4 inline-block text-sm font-semibold text-teal-700">← All records</Link><Card className="p-5 sm:p-8"><RecordView rec={rec} /></Card></div>;
}
