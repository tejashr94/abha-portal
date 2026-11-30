export default function Loading() {
  return <div className="space-y-4"><div className="shimmer h-10 w-64 rounded-xl" /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((i) => <div key={i} className="shimmer h-24 rounded-2xl" />)}</div><div className="shimmer h-72 rounded-2xl" /></div>;
}
