import { requireUser } from '@/lib/auth';
import { PageHeader, Card } from '@/components/ui';
import UploadForm from '@/components/UploadForm';
export const metadata = { title: 'Upload record' };
export default async function NewRecord() { await requireUser(['patient']); return <><PageHeader title="Upload to Health Locker" sub="Add old prescriptions, scans or discharge papers (PDF / PNG / JPG, max 5 MB)." /><Card className="mx-auto max-w-2xl p-5 sm:p-8"><UploadForm /></Card></>; }
