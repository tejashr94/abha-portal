'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ROLE_META, MATRIX, ROLES } from '@/lib/rbac';

const localizedRoles = {
  hi: {
    patient: { label: 'मरीज़', desc: 'रिकॉर्ड का स्वामी। सहमति देता और रद्द करता है, दस्तावेज़ अपलोड करता है, ऑडिट लॉग देखता है।' },
    doctor: { label: 'डॉक्टर', desc: 'ABHA द्वारा मरीज़ों को खोजता है, सहमति से रिकॉर्ड पढ़ता है, क्लिनिकल नोट्स लिखता है और लैब ऑर्डर देता है।' },
    pharmacy: { label: 'फ़ार्मेसी', desc: 'केवल वितरित किए जाने वाले नुस्खे देखता है। क्लिनिकल नोट्स तक कोई पहुँच नहीं।' },
    lab: { label: 'प्रयोगशाला', desc: 'लैब ऑर्डर प्राप्त करता है और प्रमाणित टेस्ट परिणाम और रिपोर्ट फ़ाइलें अपलोड करता है।' },
    admin: { label: 'प्रशासक', desc: 'उपयोगकर्ताओं, संस्थानों और ऑडिट का प्रबंधन करता है। चिकित्सीय सामग्री नहीं पढ़ सकता।' },
    accessText: 'पहुँच अधिकार',
    demoBtn: 'का डेमो आज़माएँ →',
    noAccess: '🚫 पहुँच नहीं',
  },
  ur: {
    patient: { label: 'مریض', desc: 'ریکارڈ کا اصل مالک۔ رضامندی دیتا اور منسوخ کرتا ہے، دستاویزات اپ لوڈ کرتا ہے اور آڈٹ لاگ دیکھتا ہے۔' },
    doctor: { label: 'ڈاکٹر', desc: 'ABHA سے مریض تلاش کرتا ہے، اجازت سے ریکارڈ پڑھتا ہے، نسخہ لکھتا ہے اور لیب ٹیسٹ تجویز کرتا ہے۔' },
    pharmacy: { label: 'فارمیسی', desc: 'صرف ادویات کے نسخے دیکھتا ہے۔ طبی نوٹس تک رسائی نہیں ہوتی۔' },
    lab: { label: 'لیبارٹری', desc: 'لیب آرڈرز وصول کرتا ہے اور ٹیسٹ رزلٹ و رپورٹ فائلیں اپ لوڈ کرتا ہے۔' },
    admin: { label: 'ایڈمنسٹریٹر', desc: 'صارفین، اداروں اور آڈٹ لاگز کا انتظام سنبھالتا ہے۔ طبی مواد نہیں پڑھ سکتا۔' },
    accessText: 'رسائی کے حقوق',
    demoBtn: 'کا ڈیمو استعمال کریں →',
    noAccess: '🚫 رسائی ممنوع',
  },
  pa: {
    patient: { label: 'ਮਰੀਜ਼', desc: 'ਰਿਕਾਰਡ ਦਾ ਮਾਲਕ। ਸਹਿਮਤੀ ਦਿੰਦਾ ਅਤੇ ਰੱਦ ਕਰਦਾ ਹੈ, ਦਸਤਾਵੇਜ਼ ਅਪਲੋਡ ਕਰਦਾ ਹੈ ਅਤੇ ਲੌਗ ਵੇਖਦਾ ਹੈ।' },
    doctor: { label: 'ਡਾਕਟਰ', desc: 'ABHA ਨਾਲ ਮਰੀਜ਼ ਲੱਭਦਾ ਹੈ, ਸਹਿਮਤੀ ਨਾਲ ਰਿਕਾਰਡ ਵੇਖਦਾ ਹੈ, ਨੋਟ ਲਿਖਦਾ ਹੈ ਅਤੇ ਟੈਸਟ ਲਿਖਦਾ ਹੈ।' },
    pharmacy: { label: 'ਫਾਰਮੇਸੀ', desc: 'ਸਿਰਫ਼ ਦਵਾਈਆਂ ਦੀਆਂ ਪਰਚੀਆਂ ਵੇਖਦਾ ਹੈ। ਕਲੀਨਿਕਲ ਨੋਟਾਂ ਤੱਕ ਕੋਈ ਪਹੁੰਚ ਨਹੀਂ।' },
    lab: { label: 'ਲੈਬਾਰਟਰੀ', desc: 'ਲੈਬ ਆਰਡਰ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ ਅਤੇ ਟੈਸਟ ਨਤੀਜੇ ਤੇ ਰਿਪੋਰਟਾਂ ਅਪਲੋਡ ਕਰਦਾ ਹੈ।' },
    admin: { label: 'ਪ੍ਰਬੰਧਕ', desc: 'ਉਪਭੋਗਤਾਵਾਂ, ਸੰਸਥਾਵਾਂ ਅਤੇ ਆਡਿਟ ਦਾ ਪ੍ਰਬੰਧ ਕਰਦਾ ਹੈ। ਮੈਡੀਕਲ ਡਾਟਾ ਨਹੀਂ ਪੜ੍ਹ ਸਕਦਾ।' },
    accessText: 'ਪਹੁੰਚ ਅਧਿਕਾਰ',
    demoBtn: 'ਦਾ ਡੈਮੋ ਅਜ਼ਮਾਓ →',
    noAccess: '🚫 ਕੋਈ ਪਹੁੰਚ ਨਹੀਂ',
  },
};

export function RoleExplorer({ lang = 'en' }) {
  const [r, setR] = useState('patient');
  const loc = localizedRoles[lang];
  const m = ROLE_META[r];
  const label = loc?.[r]?.label || m.label;
  const desc = loc?.[r]?.desc || m.desc;
  const accessText = loc?.accessText || 'access';
  const demoBtn = loc?.demoBtn || 'demo →';
  const noAccess = loc?.noAccess || '🚫 No access';
  const col = ROLES.indexOf(r) + 1;

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="grid gap-3 sm:grid-cols-5 lg:col-span-5">
        {ROLES.map((x) => (
          <button
            key={x}
            onClick={() => setR(x)}
            className={`tilt rounded-2xl border p-4 text-center transition active:scale-95 ${
              r === x
                ? `border-transparent bg-gradient-to-br ${ROLE_META[x].color} text-white shadow-xl`
                : 'border-slate-200 bg-white hover:border-teal-300'
            }`}
          >
            <div className="text-3xl">{ROLE_META[x].icon}</div>
            <div className="mt-1 text-sm font-semibold">{loc?.[x]?.label || ROLE_META[x].label}</div>
          </button>
        ))}
      </div>
      <div key={r} className="animate-pop lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg sm:p-8">
        <div className="flex items-center gap-4">
          <div className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${m.color} text-4xl`}>
            {m.icon}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">{label} {accessText}</h3>
            <p className="text-slate-600 mt-1">{desc}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {MATRIX.map((row) => (
            <div
              key={row[0]}
              className={`rounded-xl p-3 ${
                row[col] === '—' ? 'bg-slate-50 text-slate-400' : 'bg-teal-50 text-slate-800'
              }`}
            >
              <div className="text-xs font-semibold uppercase text-slate-500">{row[0]}</div>
              <div className="font-semibold">{row[col] === '—' ? noAccess : `✅ ${row[col]}`}</div>
            </div>
          ))}
        </div>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 active:scale-95"
        >
          {lang === 'en' ? `Try the ${label} ${demoBtn}` : `${label} ${demoBtn}`}
        </Link>
      </div>
    </div>
  );
}
export function Faq({ items }) {
  const [o, setO] = useState(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map(([q, a], i) => (
        <div key={q} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <button onClick={() => setO(o === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-4 text-left font-semibold text-slate-800 sm:p-5">{q}<span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-700 transition-transform ${o === i ? 'rotate-45' : ''}`}>＋</span></button>
          <div className={`grid transition-all duration-300 ${o === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><p className="px-4 pb-4 text-slate-600 sm:px-5 sm:pb-5">{a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
