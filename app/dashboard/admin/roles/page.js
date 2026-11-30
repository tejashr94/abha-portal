import { requireUser } from '@/lib/auth';
import { Card, PageHeader } from '@/components/ui';
import { MATRIX, ROLES, ROLE_META, ROUTE_RULES } from '@/lib/rbac';
export const metadata = { title: 'Role matrix' };
export default async function Roles() {
  await requireUser(['admin']);
  return (
    <>
      <PageHeader title="Role-based access matrix" sub="Enforced in 3 layers: proxy.js (routes) · Server Components/Actions (requireUser) · Route Handlers (403)" />
      <Card className="mb-6 overflow-hidden"><div className="scroll-thin overflow-x-auto"><table className="w-full min-w-[760px] text-sm"><thead className="bg-slate-50"><tr><th className="px-4 py-3 text-left text-xs uppercase text-slate-500">Resource</th>{ROLES.map((r) => <th key={r} className="px-4 py-3 text-center">{ROLE_META[r].icon}<div className="text-xs">{ROLE_META[r].label}</div></th>)}</tr></thead><tbody className="divide-y">{MATRIX.map((row) => <tr key={row[0]} className="hover:bg-teal-50/50"><td className="px-4 py-3 font-semibold">{row[0]}</td>{row.slice(1).map((c, i) => <td key={i} className={`px-4 py-3 text-center text-xs ${c === '—' ? 'text-slate-300' : 'font-semibold text-teal-700'}`}>{c}</td>)}</tr>)}</tbody></table></div></Card>
      <Card className="p-5"><h3 className="mb-3 font-bold">Protected route prefixes</h3><div className="grid gap-2 sm:grid-cols-2">{ROUTE_RULES.map(([p, r]) => <div key={p} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm"><code>{p}</code><span className="text-xs text-slate-500">{r.join(', ')}</span></div>)}</div></Card>
    </>
  );
}
