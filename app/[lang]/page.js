import { notFound } from 'next/navigation';
import Landing from '@/components/Landing';

// Unit VI: i18n via dynamic segment, statically generated for /hi, /ur, and /pa.
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: 'hi' }, { lang: 'ur' }, { lang: 'pa' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    hi: 'एक राष्ट्र एक स्वास्थ्य रिकॉर्ड | ABHA',
    ur: 'ایک قوم ایک صحت کا ریکارڈ | ABHA',
    pa: 'ਇੱਕ ਦੇਸ਼ ਇੱਕ ਸਿਹਤ ਰਿਕਾਰਡ | ABHA',
  };
  return {
    title: { absolute: titles[lang] || 'One Nation One Health Record | ABHA' },
  };
}

export default async function LangHome({ params }) {
  const { lang } = await params;
  if (!['hi', 'ur', 'pa'].includes(lang)) notFound();
  return <Landing lang={lang} />;
}
