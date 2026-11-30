'use client';
import { useState } from 'react';
// Pure-SVG animated line chart (no chart library needed). Loaded lazily via next/dynamic.
export default function VitalsChart({ data }) {
  const [hover, setHover] = useState(null);
  if (!data?.length) return <div className="grid h-56 place-items-center text-sm text-slate-400">No vitals recorded yet</div>;
  const W = 600, H = 220, P = 30;
  const all = data.flatMap((d) => [d.hr, d.sys]);
  const lo = Math.min(...all) - 10, hi = Math.max(...all) + 10;
  const x = (i) => P + (i * (W - 2 * P)) / Math.max(data.length - 1, 1);
  const y = (v) => H - P - ((v - lo) / (hi - lo)) * (H - 2 * P);
  const path = (k) => data.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d[k])}`).join(' ');
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {[0, 1, 2, 3].map((i) => <line key={i} x1={P} x2={W - P} y1={P + (i * (H - 2 * P)) / 3} y2={P + (i * (H - 2 * P)) / 3} stroke="#e2e8f0" strokeDasharray="4 4" />)}
        <path d={path('sys')} fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" className="ecg-line" style={{ animationIterationCount: 1, animationFillMode: 'forwards' }} />
        <path d={path('hr')} fill="none" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" className="ecg-line" style={{ animationIterationCount: 1, animationFillMode: 'forwards' }} />
        {data.map((d, i) => (
          <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onClick={() => setHover(i)}>
            <rect x={x(i) - 18} y="0" width="36" height={H} fill="transparent" />
            <circle cx={x(i)} cy={y(d.sys)} r={hover === i ? 7 : 4.5} fill="#0ea5e9" /><circle cx={x(i)} cy={y(d.hr)} r={hover === i ? 7 : 4.5} fill="#f43f5e" />
            <text x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="#64748b">{d.label}</text>
          </g>
        ))}
      </svg>
      <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-600">
        <span><b className="text-rose-500">●</b> Heart rate</span><span><b className="text-sky-500">●</b> Systolic BP</span>
        {hover != null && <span className="ml-auto rounded-lg bg-slate-900 px-2 py-1 text-white">{data[hover].label}: HR {data[hover].hr} · SYS {data[hover].sys}</span>}
      </div>
    </div>
  );
}
