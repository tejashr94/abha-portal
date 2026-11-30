import { notFound } from 'next/navigation';
import Modal from '@/components/Modal';
import RecordView from '@/components/RecordView';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { canViewRecord } from '@/lib/access';
export default async function RecordModal({ params }) {
  const { id } = await params; const u = await requireUser(['patient', 'doctor']);
  const rec = await db.get('records', id);
  if (!rec || !(await canViewRecord(u, rec))) notFound();
  return <Modal><RecordView rec={rec} /></Modal>;
}
