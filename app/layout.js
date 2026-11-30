import './globals.css';
// Unit V: Metadata API
export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'One Nation One Health Record | ABHA Integrated Platform', template: '%s | ABHA Health Record' },
  description: 'Unified, consent-driven health record portal. Patients authenticate with ABHA; doctors, pharmacies, laboratories and administrators get role-based access.',
  keywords: ['ABHA', 'ABDM', 'health record', 'EHR', 'Next.js', 'Ayushman Bharat'],
  openGraph: { title: 'One Nation One Health Record', description: 'ABHA integrated unified health-record platform', type: 'website' },
  authors: [{ name: 'Team ABHA' }],
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0f766e' };

export default function RootLayout({ children }) {
  return (
    <html lang="en"><body>{children}</body></html>
  );
}
