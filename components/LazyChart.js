'use client';
import dynamic from 'next/dynamic';
// Unit V: Code splitting + lazy loading - chart JS is only downloaded when this component renders.
const VitalsChart = dynamic(() => import('./VitalsChart'), { ssr: false, loading: () => <div className="shimmer h-56 rounded-xl" /> });
export default function LazyChart(props) { return <VitalsChart {...props} />; }
