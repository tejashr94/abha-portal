import Shell from '@/components/Shell';
import { requireUser } from '@/lib/auth';
import { NAV } from '@/lib/rbac';
// Unit I: Nested layout. Unit VI: Parallel route -> `alerts` slot (app/dashboard/@alerts)
export const metadata = { title: { default: 'Dashboard', template: '%s | ABHA Health Record' }, robots: { index: false } };
export default async function DashboardLayout({ children, alerts }) {
  const user = await requireUser();
  return (
    <Shell nav={NAV[user.role]} user={user}>
      {alerts}
      {children}
    </Shell>
  );
}
