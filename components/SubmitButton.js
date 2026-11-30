'use client';
import { useFormStatus } from 'react-dom';
import { btn } from './ui';
export default function SubmitButton({ children, className = btn, busy = 'Working…' }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className={className}>{pending ? <><span className="spin" /> {busy}</> : children}</button>;
}
