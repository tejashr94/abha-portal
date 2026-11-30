import Link from 'next/link';
import Navbar from './Navbar';
import Reveal from './Reveal';
import Counter from './Counter';
import AbhaCard from './AbhaCard';
import { RoleExplorer, Faq } from './LandingInteractive';
import HealthAwarenessHub from './HealthAwarenessHub';
import { dict } from '@/lib/i18n';
import { seed } from '@/lib/mockdata';

const featuresByLang = {
  en: [
    ['🪪', 'ABHA Sign-in', 'Authenticate with your 14-digit ABHA number or handle using OTP or password.'],
    ['🔐', 'Consent Manager', 'Approve, deny or revoke access per doctor, with granular expiry dates.'],
    ['🩺', 'Doctor Workspace', 'Search patients by ABHA, view longitudinal health timelines, add clinical notes and vitals.'],
    ['💊', 'e-Prescriptions', 'Digitally issued, verifiable prescriptions dispensable at any networked pharmacy.'],
    ['🧪', 'Diagnostic Lab Reports', 'Order pathological tests and receive certified digital reports directly in the patient file.'],
    ['🚨', 'Break-glass Emergency', 'Time-boxed emergency access with mandatory clinical justifications, fully audited.'],
    ['🕵️', 'Immutable Audit Log', 'Every view, modification and medication dispense is transparently logged.'],
    ['📈', 'Vitals Trends & Analytics', 'Longitudinal tracking for heart rate, blood pressure, glucose and SpO2.'],
    ['📎', 'Personal Health Locker', 'Securely upload PDFs, discharge summaries, and old medical scans.'],
    ['🌐', 'Multilingual Portal', 'English, हिन्दी, اردو and ਪੰਜਾਬੀ accessible out of the box.'],
    ['🏥', 'Institutional Staff Portals', 'Hospitals, pharmacies and laboratories can manage doctor and staff accounts.'],
    ['⚡', 'High-Performance Turbopack', 'Lightning-fast Server Components, streaming, caching and micro-interactions.'],
  ],
  hi: [
    ['🪪', 'ABHA साइन-इन', 'अपने 14-अंकीय ABHA नंबर या हैंडल के साथ OTP या पासवर्ड से सुरक्षित लॉगिन करें।'],
    ['🔐', 'सहमति प्रबंधक', 'डॉक्टर के अनुसार पहुँच स्वीकृत, अस्वीकृत या रद्द करें, समाप्ति तिथि नियंत्रण के साथ।'],
    ['🩺', 'डॉक्टर कार्यक्षेत्र', 'ABHA से मरीज़ खोजें, समग्र स्वास्थ्य इतिहास देखें, नैदानिक नोट्स और वाइटल्स जोड़ें।'],
    ['💊', 'ई-नुस्खे (e-Rx)', 'डिजिटल रूप से जारी नुस्खे जिन्हें किसी भी नेटवर्क वाली फार्मेसी पर लिया जा सकता है।'],
    ['🧪', 'डायग्नोस्टिक लैब रिपोर्ट', 'पैथोलॉजी टेस्ट ऑर्डर करें और मरीज़ की फ़ाइल में सीधे प्रमाणित रिपोर्ट प्राप्त करें।'],
    ['🚨', 'आपातकालीन ब्रेक-ग्लास', 'समय-सीमित आपातकालीन पहुँच, जिसके लिए नैदानिक औचित्य और पूर्ण ऑडिट अनिवार्य है।'],
    ['🕵️', 'अपरिवर्तनीय ऑडिट लॉग', 'प्रत्येक दृश्य, संशोधन और दवा वितरण का पारदर्शी रूप से रिकॉर्ड दर्ज होता है।'],
    ['📈', 'वाइटल्स ट्रेंड्स और विश्लेषण', 'हृदय गति, रक्तचाप, ग्लूकोज और SpO2 की दीर्घकालिक निगरानी और ग्राफ।'],
    ['📎', 'व्यक्तिगत हेल्थ लॉकर', 'पुरानी डिस्चार्ज समरी, मेडिकल पर्चे और स्कैन सुरक्षित रूप से स्टोर करें।'],
    ['🌐', 'बहुभाषी पोर्टल', 'अंग्रेजी, हिन्दी, اردو और ਪੰਜਾਬੀ में पूर्ण उपलब्धता।'],
    ['🏥', 'संस्थागत स्टाफ पोर्टल', 'अस्पताल, लैब और फार्मेसी अपने डॉक्टरों और कर्मचारियों के खाते प्रबंधित करें।'],
    ['⚡', 'टर्बोपैक प्रदर्शन', 'बिजली जैसी तेज़ सर्वर घटक, स्ट्रीमिंग, कैशिंग और त्वरित प्रतिक्रिया।'],
  ],
  ur: [
    ['🪪', 'ABHA سائن ان', 'اپنے 14 ہندسوں کے ABHA نمبر یا ہینڈل سے OTP یا پاس ورڈ کے ذریعے تصدیق کریں۔'],
    ['🔐', 'رضامندی مینیجر', 'ڈاکٹر کے لحاظ سے رسائی منظور، مسترد یا منسوخ کریں، تاریخ کی حد بندی کے ساتھ۔'],
    ['🩺', 'ڈاکٹر ورک اسپیس', 'ABHA سے مریض تلاش کریں، مکمل طبی تاریخ دیکھیں اور وائٹلز شامل کریں۔'],
    ['💊', 'ڈیجیٹل نسخے (e-Rx)', 'تصدیق شدہ الیکٹرانک نسخے جو کسی بھی رجسٹرڈ فارمیسی سے حاصل کیے جا سکتے ہیں۔'],
    ['🧪', 'تشخیصی لیب رپورٹس', 'ٹیسٹ تجویز کریں اور مریض کی فائل میں براہ راست تصدیق شدہ رپورٹ وصول کریں۔'],
    ['🚨', 'ہنگامی بریک گلاس', 'محدود وقت کے لیے ہنگامی رسائی جس کے لیے طبی جواز اور مکمل آڈٹ ضروری ہے۔'],
    ['🕵️', 'محفوظ آڈٹ لاگ', 'ہر معائنے، تبدیلی اور دوا کی فراہمی کا مکمل شفاف ریکارڈ رکھا جاتا ہے۔'],
    ['📈', 'وائٹلز ٹرینڈز و تجزئیہ', 'نبض، بلڈ پریشر، شوگر اور آکسیجن کی باقاعدہ طویل مدتی مانیٹرنگ۔'],
    ['📎', 'پرسنل ہیلتھ لاکر', 'پرانے ہسپتال ریکارڈز، ڈسچارج پیپرز اور اسکینز کو محفوظ رکھیں۔'],
    ['🌐', 'کثیر لسانی پورٹل', 'انگریزی، ہندی، اردو اور پنجابی میں مکمل سہولت۔'],
    ['🏥', 'اداروں کا عملہ پورٹل', 'ہسپتال، فارمیسی اور لیبارٹریاں اپنے عملے کے اکاؤنٹس کا انتظام سنبھالیں۔'],
    ['⚡', 'اعلی کارکردگی ٹربو پیک', 'انتہائی تیز رفتار سرور کمپونینٹس اور فوری جوابی عمل۔'],
  ],
  pa: [
    ['🪪', 'ABHA ਸਾਈਨ-ਇਨ', 'ਆਪਣੇ 14 ਅੰਕਾਂ ਦੇ ABHA ਨੰਬਰ ਨਾਲ OTP ਜਾਂ ਪਾਸਵਰਡ ਰਾਹੀਂ ਸੁਰੱਖਿਅਤ ਲੌਗਇਨ ਕਰੋ।'],
    ['🔐', 'ਸਹਿਮਤੀ ਪ੍ਰਬੰਧਕ', 'ਡਾਕਟਰ ਅਨੁਸਾਰ ਪਹੁੰਚ ਮਨਜ਼ੂਰ ਜਾਂ ਰੱਦ ਕਰੋ, ਮਿਆਦ ਪੁੱਗਣ ਦੀ ਮਿਤੀ ਦੇ ਕੰਟਰੋਲ ਨਾਲ।'],
    ['🩺', 'ਡਾਕਟਰ ਵਰਕਸਪੇਸ', 'ABHA ਨਾਲ ਮਰੀਜ਼ ਲੱਭੋ, ਪੂਰਾ ਸਿਹਤ ਇਤਿਹਾਸ ਵੇਖੋ ਅਤੇ ਨੋਟਸ ਸ਼ਾਮਲ ਕਰੋ।'],
    ['💊', 'ਈ-ਪਰਚੀ (e-Rx)', 'ਡਿਜੀਟਲ ਤੌਰ ਤੇ ਜਾਰੀ ਪਰਚੀਆਂ ਜੋ ਕਿਸੇ ਵੀ ਨੈੱਟਵਰਕ ਫਾਰਮੇਸੀ ਤੋਂ ਲਈਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ।'],
    ['🧪', 'ਲੈਬ ਟੈਸਟ ਰਿਪੋਰਟਾਂ', 'ਲੈਬ ਟੈਸਟ ਲਿਖੋ ਅਤੇ ਮਰੀਜ਼ ਦੀ ਫਾਈਲ ਵਿੱਚ ਸਿੱਧੀਆਂ ਪ੍ਰਮਾਣਿਤ ਰਿਪੋਰਟਾਂ ਪ੍ਰਾਪਤ ਕਰੋ।'],
    ['🚨', 'ਐਮਰਜੈਂਸੀ ਬ੍ਰੇਕ-ਗਲਾਸ', 'ਸਮਾਂ-ਸੀਮਤ ਐਮਰਜੈਂਸੀ ਪਹੁੰਚ ਜਿਸ ਲਈ ਵਾਜਬ ਕਾਰਨ ਅਤੇ ਆਡਿਟ ਲਾਜ਼ਮੀ ਹੈ।'],
    ['🕵️', 'ਸੁਰੱਖਿਅਤ ਆਡਿਟ ਲੌਗ', 'ਹਰ ਰਿਕਾਰਡ ਵੇਖਣ, ਸੋਧਣ ਅਤੇ ਦਵਾਈ ਵੰਡਣ ਦਾ ਪਾਰਦਰਸ਼ੀ ਰਿਕਾਰਡ ਰਹਿੰਦਾ ਹੈ।'],
    ['📈', 'ਵਾਈਟਲਜ਼ ਰੁਝਾਨ', 'ਦਿਲ ਦੀ ਗਤੀ, ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ, ਸ਼ੂਗਰ ਅਤੇ ਆਕਸੀਜਨ ਦੀ ਨਿਗਰਾਨੀ।'],
    ['📎', 'ਨਿੱਜੀ ਹੈਲਥ ਲਾਕਰ', 'ਪੁਰਾਣੇ ਹਸਪਤਾਲ ਕਾਗਜ਼, ਟੈਸਟ ਰਿਪੋਰਟਾਂ ਅਤੇ ਸਕੈਨ ਸੁਰੱਖਿਅਤ ਸਾਂਭੋ।'],
    ['🌐', 'ਬਹੁ-ਭਾਸ਼ਾਈ ਪੋਰਟਲ', 'ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ, ਉਰਦੂ ਅਤੇ ਪੰਜਾਬੀ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਉਪਲਬਧ।'],
    ['🏥', 'ਸੰਸਥਾਗਤ ਸਟਾਫ਼ ਪੋਰਟਲ', 'ਹਸਪਤਾਲ, ਲੈਬਾਂ ਅਤੇ ਫਾਰਮੇਸੀਆਂ ਆਪਣੇ ਸਟਾਫ਼ ਖਾਤਿਆਂ ਦਾ ਪ੍ਰਬੰਧ ਕਰਨ।'],
    ['⚡', 'ਹਾਈ-ਸਪੀਡ ਟਰਬੋਪੈਕ', 'ਬਹੁਤ ਤੇਜ਼ ਸਰਵਰ ਕੰਪੋਨੈਂਟਸ ਅਤੇ ਤੁਰੰਤ ਕਾਰਗੁਜ਼ਾਰੀ।'],
  ],
};

const stepsByLang = {
  en: [
    ['1', 'Create or Sign In with ABHA', 'Authenticate securely with your 14-digit ABHA number or handle using OTP or password.'],
    ['2', 'You Control Your Consent', 'Choose which registered doctor can view your health records, what data they can see, and for how long.'],
    ['3', 'Interoperable Care Anywhere', 'Hospitals, labs and pharmacies across India connect to one unified, standardized medical record.'],
    ['4', 'Full Audit Transparency', 'Receive real-time alerts and review the immutable log of every access to your medical history.'],
  ],
  hi: [
    ['1', 'ABHA बनाएं या साइन इन करें', 'اپنے 14-अंकीय ABHA नंबर या हैंडल के साथ OTP या पासवर्ड से सुरक्षित रूप से प्रमाणित करें।'],
    ['2', 'सहमति पर आपका पूरा नियंत्रण', 'चुनें कि कौन सा डॉक्टर आपका रिकॉर्ड देख सकता है, कितना डेटा देख सकता है और कितने समय के लिए।'],
    ['3', 'देश भर में निर्बाध देखभाल', 'पूरे भारत के अस्पताल, लैब और फ़ार्मेसी एक मानकीकृत स्वास्थ्य रिकॉर्ड से जुड़ते हैं।'],
    ['4', 'पूर्ण ऑडिट पारदर्शिता', 'रीयल-टाइम अलर्ट प्राप्त करें और अपने मेडिकल रिकॉर्ड की हर पहुँच का सुरक्षित लॉग देखें।'],
  ],
  ur: [
    ['1', 'ABHA بنائیں یا لاگ ان کریں', 'اپنے 14 ہندسوں کے ABHA نمبر یا ہینڈل سے OTP یا پاس ورڈ کے ذریعے تصدیق کریں۔'],
    ['2', 'رضامندی پر مکمل اختیار', 'منتخب کریں کہ کون سا ڈاکٹر آپ کا ریکارڈ، کس حد تک اور کتنے وقت کے لیے دیکھ سکتا ہے۔'],
    ['3', 'ملک بھر میں مربوط علاج', 'پورے بھارت کے ہسپتال، لیبز اور فارمیسیاں ایک معیاری میڈیکل ریکارڈ سے جڑتی ہیں۔'],
    ['4', 'مکمل آڈٹ شفافیت', 'اپنے ریکارڈ تک رسائی کے فوری الرٹس پائیں اور مکمل آڈٹ لاگ ملاحظہ کریں۔'],
  ],
  pa: [
    ['1', 'ABHA ਬਣਾਓ ਜਾਂ ਲੌਗਇਨ ਕਰੋ', 'ਆਪਣੇ 14 ਅੰਕਾਂ ਦੇ ABHA ਨੰਬਰ ਨਾਲ OTP ਜਾਂ ਪਾਸਵਰਡ ਰਾਹੀਂ ਸੁਰੱਖਿਅਤ ਲੌਗਇਨ ਕਰੋ।'],
    ['2', 'ਸਹਿਮਤੀ ਤੇ ਤੁਹਾਡਾ ਕੰਟਰੋਲ', 'ਚੁਣੋ ਕਿ ਕਿਹੜਾ ਡਾਕਟਰ ਤੁਹਾਡਾ ਰਿਕਾਰਡ, ਕਿੰਨਾ ਡਾਟਾ ਅਤੇ ਕਿੰਨੇ ਸਮੇਂ ਲਈ ਵੇਖ ਸਕਦਾ ਹੈ।'],
    ['3', 'ਦੇਸ਼ ਭਰ ਵਿੱਚ ਇਲਾਜ ਦੀ ਸਹੂਲਤ', 'ਭਾਰਤ ਭਰ ਦੇ ਹਸਪਤਾਲ, ਲੈਬਾਂ ਅਤੇ ਮੈਡੀਕਲ ਸਟੋਰ ਇੱਕੋ ਰਿਕਾਰਡ ਨਾਲ ਜੁੜਦੇ ਹਨ।'],
    ['4', 'ਮੁਕੰਮਲ ਆਡਿਟ ਪਾਰਦਰਸ਼ਤਾ', 'ਹਰ ਪਹੁੰਚ ਦੇ ਤੁਰੰਤ ਅਲਰਟ ਪ੍ਰਾਪਤ ਕਰੋ ਅਤੇ ਆਪਣੇ ਰਿਕਾਰਡ ਦਾ ਲੌਗ ਵੇਖੋ।'],
  ],
};

const faqByLang = {
  en: [
    ['What is an ABHA Account and Number?', 'The Ayushman Bharat Health Account (ABHA) is a 14-digit unique identification number and handle (username@abdm) that creates an interoperable digital health identity across India under the Ayushman Bharat Digital Mission (ABDM).'],
    ['Can a doctor or hospital access my health records without my consent?', 'No. ABDM is built strictly on a consent-first framework. Healthcare providers can only view records for which you have granted explicit active consent. Break-glass emergency access is time-boxed (24 hours), requires an emergency clinical justification, and is immediately recorded on your audit log.'],
    ['How can hospitals, pharmacies, and diagnostic laboratories join the portal?', 'To prevent unauthorized clinical access, institutional accounts are issued directly by Platform Administrators. Facility heads can email tejashr94@gmail.com or kapiilgupta05@gmail.com to obtain administrative credentials, after which they can create doctor and staff logins.'],
    ['Can patients self-register on the portal?', 'Yes! Patients can self-register anytime through the sliding registration tab on the login page using their 14-digit ABHA number, full name, permanent address, blood group, and desired username.'],
    ['Is my medical data private and secure?', 'Yes. All data adheres to the National Digital Health Blueprint (NDHB) and FHIR R4 standard guidelines. Access logs are immutable and visible directly in your patient dashboard.'],
  ],
  hi: [
    ['ABHA खाता और नंबर क्या है?', 'आयुष्मान भारत स्वास्थ्य खाता (ABHA) 14 अंकों का एक विशिष्ट पहचान नंबर और हैंडल (username@abdm) है जो आयुष्मान भारत डिजिटल मिशन (ABDM) के तहत पूरे भारत में डिजिटल स्वास्थ्य पहचान बनाता है।'],
    ['क्या कोई डॉक्टर या अस्पताल मेरी सहमति के बिना मेरे रिकॉर्ड देख सकता है?', 'नहीं। ABDM पूर्णतः सहमति-प्रथम ढांचे पर आधारित है। डॉक्टर केवल वही रिकॉर्ड देख सकते हैं जिसकी आपने स्पष्ट अनुमति दी है। आपातकालीन ब्रेक-ग्लास 24 घंटे के लिए सीमित होता है और लॉग में तुरंत दर्ज होता है।'],
    ['अस्पताल, फार्मेसी और लैब पोर्टल से कैसे जुड़ सकते हैं?', 'अनधिकृत पहुंच रोकने के लिए, संस्थागत खाते सीधे प्लेटफॉर्म प्रशासकों द्वारा जारी किए जाते हैं। अस्पताल प्रमुख tejashr94@gmail.com या kapiilgupta05@gmail.com पर ईमेल करके क्रेडेंशियल प्राप्त कर सकते हैं।'],
    ['क्या मरीज़ पोर्टल पर स्वयं पंजीकरण कर सकते हैं?', 'हाँ! मरीज़ लॉगिन पेज पर दिए गए स्लाइडिंग पंजीकरण टैब के ज़रिए अपने 14 अंकों के ABHA नंबर, नाम, पते, ब्लड ग्रुप और पासवर्ड के साथ कभी भी खाता बना सकते हैं।'],
    ['क्या मेरा मेडिकल डेटा सुरक्षित और निजी है?', 'हाँ। सभी डेटा राष्ट्रीय डिजिटल स्वास्थ्य ब्लूप्रिंट (NDHB) और FHIR R4 मानकों के अनुरूप एन्क्रिप्टेड है। आपके डैशबोर्ड में प्रत्येक एक्सेस पारदर्शी रूप से दिखता है।'],
  ],
  ur: [
    ['ABHA اکاؤنٹ اور نمبر کیا ہے؟', 'آیوشمان بھارت ہیلتھ اکاؤنٹ (ABHA) 14 ہندسوں پر مشتمل ایک منفرد شناختی نمبر اور ہینڈل ہے جو آیوشمان بھارت ڈیجیٹل مشن کے تحت ملک بھر میں ایک مربوط ڈیجیٹل ہیلتھ شناخت فراہم کرتا ہے۔'],
    ['کیا کوئی ڈاکٹر میری رضامندی کے بغیر میرا ریکارڈ دیکھ سکتا ہے؟', 'ہرگز نہیں۔ یہ پورٹل سختی سے مریض کی اجازت کے اصول پر کام کرتا ہے۔ طبی عملہ صرف وہی فائلیں دیکھ سکتا ہے جس کی آپ نے منظوری دی ہو۔ ہنگامی رسائی 24 گھنٹے تک محدود اور آڈٹ لاگ میں درج ہوتی ہے۔'],
    ['ہسپتال، فارمیسی اور لیبز پورٹل میں کیسے شامل ہو سکتے ہیں؟', 'غیر مجاز رسائی کی روک تھام کے لیے اداروں کے لاگ ان براہ راست ایڈمنسٹریٹرز جاری کرتے ہیں۔ ادارے کے سربراہ tejashr94@gmail.com یا kapiilgupta05@gmail.com پر رابطہ کر کے شناختی اسناد لے سکتے ہیں۔'],
    ['کیا مریض خود پورٹل پر رجسٹریشن کر سکتے ہیں؟', 'جی ہاں! مریض لاگ ان صفحے پر سلائیڈنگ رجسٹریشن ٹیب کے ذریعے اپنے 14 ہندسوں کے ABHA نمبر، مستقل پتہ، بلڈ گروپ اور پاس ورڈ سے کسی بھی وقت اکاؤنٹ بنا سکتے ہیں۔'],
    ['کیا میرا طبی ڈیٹا محفوظ اور پرائیویٹ ہے؟', 'جی ہاں۔ تمام ڈیٹا قومی ہیلتھ بلیو پرنٹ (NDHB) اور FHIR R4 عالمی معیار کے عین مطابق محفوظ ہے۔ تمام رسائی کے لاگز آپ کے ڈیش بورڈ میں دیکھے جا سکتے ہیں۔'],
  ],
  pa: [
    ['ABHA ਖਾਤਾ ਅਤੇ ਨੰਬਰ ਕੀ ਹੈ?', 'ਆਯੁਸ਼ਮਾਨ ਭਾਰਤ ਹੈਲਥ ਅਕਾਊਂਟ (ABHA) 14 ਅੰਕਾਂ ਦਾ ਇੱਕ ਵਿਲੱਖਣ ਪਛਾਣ ਨੰਬਰ ਹੈ ਜੋ ਪੂਰੇ ਦੇਸ਼ ਵਿੱਚ ਇੱਕ ਡਿਜੀਟਲ ਸਿਹਤ ਪਛਾਣ ਸਥਾਪਿਤ ਕਰਦਾ ਹੈ।'],
    ['ਕੀ ਕੋਈ ਡਾਕਟਰ ਮੇਰੀ ਸਹਿਮਤੀ ਤੋਂ ਬਿਨਾਂ ਮੇਰਾ ਰਿਕਾਰਡ ਵੇਖ ਸਕਦਾ ਹੈ?', 'ਬਿਲਕੁਲ ਨਹੀਂ। ABDM ਸਿਰਫ਼ ਮਰੀਜ਼ ਦੀ ਸਹਿਮਤੀ ਤੇ ਕੰਮ ਕਰਦਾ ਹੈ। ਡਾਕਟਰ ਸਿਰਫ਼ ਉਹੀ ਰਿਕਾਰਡ ਵੇਖ ਸਕਦੇ ਹਨ ਜਿਨ੍ਹਾਂ ਦੀ ਤੁਸੀਂ ਇਜਾਜ਼ਤ ਦਿੱਤੀ ਹੋਵੇ। ਐਮਰਜੈਂਸੀ ਪਹੁੰਚ ਆਡਿਟ ਲੌਗ ਵਿੱਚ ਦਰਜ ਹੁੰਦੀ ਹੈ।'],
    ['ਹਸਪਤਾਲ, ਫਾਰਮੇਸੀਆਂ ਅਤੇ ਲੈਬਾਂ ਕਿਵੇਂ ਸ਼ਾਮਲ ਹੋ ਸਕਦੀਆਂ ਹਨ?', 'ਸੰਸਥਾਗਤ ਖਾਤੇ ਸਿਰਫ਼ ਪਲੇਟਫਾਰਮ ਪ੍ਰਬੰਧਕਾਂ ਦੁਆਰਾ ਜਾਰੀ ਕੀਤੇ ਜਾਂਦੇ ਹਨ। ਸੰਸਥਾ ਮੁਖੀ tejashr94@gmail.com ਜਾਂ kapiilgupta05@gmail.com ਤੇ ਈਮੇਲ ਕਰਕੇ ਪ੍ਰਬੰਧਕੀ ਆਈਡੀ ਲੈ ਸਕਦੇ ਹਨ।'],
    ['ਕੀ ਮਰੀਜ਼ ਖੁਦ ਰਜਿਸਟਰ ਕਰ ਸਕਦੇ ਹਨ?', 'ਹਾਂ! ਮਰੀਜ਼ ਲੌਗਇਨ ਪੇਜ ਤੇ ਸਲਾਈਡਿੰਗ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਟੈਬ ਰਾਹੀਂ ਆਪਣੇ 14 ਅੰਕਾਂ ਦੇ ABHA ਨੰਬਰ ਨਾਲ ਕਿਸੇ ਵੀ ਸਮੇਂ ਖਾਤਾ ਬਣਾ ਸਕਦੇ ਹਨ।'],
    ['ਕੀ ਮੇਰਾ ਮੈਡੀਕਲ ਡਾਟਾ ਸੁਰੱਖਿਅਤ ਹੈ?', 'ਹਾਂ। ਸਾਰਾ ਡਾਟਾ ਰਾਸ਼ਟਰੀ ਡਿਜੀਟਲ ਹੈਲਥ ਨਿਯਮਾਂ ਅਤੇ FHIR R4 ਮਿਆਰਾਂ ਅਨੁਸਾਰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਅਤ ਅਤੇ ਇਨਕ੍ਰਿਪਟਡ ਹੈ।'],
  ],
};

export default function Landing({ lang = 'en' }) {
  const t = dict[lang] || dict.en;
  const names = seed.institutions.map((i) => i.name);
  const features = featuresByLang[lang] || featuresByLang.en;
  const steps = stepsByLang[lang] || stepsByLang.en;
  const faq = faqByLang[lang] || faqByLang.en;
  const isRtl = lang === 'ur';

  return (
    <div className={`w-full overflow-x-hidden bg-white relative ${isRtl ? 'font-sans' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <Navbar t={t} lang={lang} />

      {/* EXPANDED FULL-WIDTH HERO SECTION */}
      <section className="relative flex flex-col justify-between w-full overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-cyan-950 bg-animated px-4 pt-28 pb-6 text-white sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="absolute -left-20 top-24 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -right-10 bottom-24 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl animate-float pointer-events-none" />

        {/* 3-COLUMN IMMERSIVE CANVAS */}
        <div className="relative mx-auto w-full max-w-[1850px] grid gap-8 lg:grid-cols-12 items-center">
          
          {/* LEFT WING: Trust & Network Architecture */}
          <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-md shadow-xl space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🇮🇳</span>
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider">{t.heroLeft.title}</div>
                  <div className="text-[11px] text-teal-200">{t.heroLeft.subtitle}</div>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t.heroLeft.desc}
              </p>
              <div className="pt-2 border-t border-white/10 space-y-1.5 text-[11px] text-teal-100 font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">{t.heroLeft.gateway}</span>
                  <span className="text-emerald-300 font-bold flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping inline-block" /> {t.heroLeft.gatewayStatus}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">{t.heroLeft.standards}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-cyan-300">{t.heroLeft.security}</span>
                </div>
              </div>
            </div>

            {/* Emergency Fast Dial Box */}
            <div className="rounded-3xl border border-rose-500/30 bg-rose-950/30 p-4 backdrop-blur-md shadow-xl text-xs space-y-2">
              <div className="flex items-center justify-between font-bold text-rose-200">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-400 animate-pulse" /> {t.heroLeft.helplineTitle}
                </span>
                <span className="font-mono text-[10px] bg-rose-500/20 px-2 py-0.5 rounded-full">{t.heroLeft.nationalBadge}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
                <div className="rounded-xl bg-black/30 p-2 border border-white/5">
                  <div className="font-bold text-white text-sm">112</div>
                  <div className="text-[10px] text-slate-400">{t.heroLeft.emergency}</div>
                </div>
                <div className="rounded-xl bg-black/30 p-2 border border-white/5">
                  <div className="font-bold text-white text-sm">108</div>
                  <div className="text-[10px] text-slate-400">{t.heroLeft.ambulance}</div>
                </div>
                <div className="rounded-xl bg-black/30 p-2 border border-white/5">
                  <div className="font-bold text-white text-sm">14416</div>
                  <div className="text-[10px] text-slate-400">{t.heroLeft.mental}</div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER HERO CORE: Key Value Proposition */}
          <div className="lg:col-span-5 text-center lg:text-left order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold">
              <span className="animate-heart">❤️</span> {t.badge}
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
              {t.h1}
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-white to-emerald-400 bg-clip-text text-transparent">
                {t.h2}
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-base text-teal-50/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t.sub}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                href="/login"
                className="rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-300 px-7 py-3.5 font-bold text-teal-950 shadow-2xl transition hover:scale-105 active:scale-95 text-sm"
              >
                {t.heroButtons[0]}
              </Link>
              <a
                href="#health-awareness"
                className="rounded-2xl glass px-5 py-3.5 font-semibold text-white transition hover:bg-white/20 text-sm"
              >
                {t.heroButtons[1]}
              </a>
              <a
                href="#vitals-guide"
                className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 font-semibold text-white transition hover:bg-white/20 text-sm"
              >
                {t.heroButtons[2]}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-teal-100">
              <span className="bg-black/20 px-3 py-1 rounded-full border border-white/10">
                {t.heroTags[0]}
              </span>
              <span className="bg-black/20 px-3 py-1 rounded-full border border-white/10">
                {t.heroTags[1]}
              </span>
              <span className="bg-black/20 px-3 py-1 rounded-full border border-white/10">
                {t.heroTags[2]}
              </span>
            </div>
          </div>

          {/* RIGHT WING: Interactive ABHA Card & Live Network Activity */}
          <div className="lg:col-span-4 space-y-4 order-3">
            <div className="relative mx-auto w-full max-w-sm animate-float">
              <AbhaCard user={seed.users.find((u) => u.id === 'usr_p1')} />

              {/* Floating Verified Badges */}
              <div className="absolute -bottom-5 -left-3 rounded-2xl glass p-3 text-xs shadow-2xl border border-white/20">
                <div className="flex items-center gap-1.5 font-bold text-white">
                  <span className="text-emerald-400">✔</span> {t.heroRight.consentActive}
                </div>
                <div className="text-[10px] text-teal-100">{t.heroRight.consentSub}</div>
              </div>

              <div className="absolute -right-3 -top-5 rounded-2xl glass p-3 text-xs shadow-2xl border border-white/20">
                <div className="flex items-center gap-1.5 font-bold text-white">
                  <span>💊</span> {t.heroRight.rxDispensed}
                </div>
                <div className="text-[10px] text-teal-100">{t.heroRight.rxSub}</div>
              </div>
            </div>

            {/* Live Network Stream Box */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-md shadow-xl text-xs space-y-2">
              <div className="flex items-center justify-between text-[11px] text-teal-200 uppercase font-bold tracking-wider">
                <span>{t.heroRight.liveTitle}</span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="space-y-1.5 text-slate-300 text-[11px]">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-cyan-400">🏥</span>
                  <span className="truncate">{t.heroRight.stream1}</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <span className="text-emerald-400">💊</span>
                  <span className="truncate">{t.heroRight.stream2}</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <span className="text-amber-400">🧪</span>
                  <span className="truncate">{t.heroRight.stream3}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EXPANDED FULL-WIDTH DYNAMIC NUMBERS BANNER */}
        <div className="relative z-10 mt-14 mx-auto w-full max-w-[1850px]">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
            {t.stats.map((s, idx) => (
              <Reveal key={idx} delay={idx * 100}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6 backdrop-blur-md hover:bg-white/10 transition shadow-xl text-center">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-300">
                    <Counter to={s.count} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-xs sm:text-sm font-bold text-white">{s.label}</div>
                  <div className="mt-1 text-[11px] text-slate-300 hidden sm:block">{s.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* HEART RATE (ECG) PULSE LINE - RUNS STRICTLY BELOW THE NUMBERS */}
        <div className="relative mt-10 h-16 w-full overflow-hidden pointer-events-none">
          <svg
            className="w-full h-full opacity-45"
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
          >
            <path
              className="ecg-line"
              d="M0 35 H200 l15 -20 20 40 20 -45 20 35 15 -10 H500 l15 -20 20 40 20 -45 20 35 15 -10 H800 l15 -20 20 40 20 -45 20 35 15 -10 H1200"
              fill="none"
              stroke="#5eead4"
              strokeWidth="3.5"
            />
          </svg>
        </div>
      </section>

      {/* HEALTH AWARENESS, VITALS GUIDE & SCHEMES HUB */}
      <HealthAwarenessHub lang={lang} />

      {/* FEATURES GRID */}
      <section id="features" className="scroll-mt-24 w-full bg-gradient-to-b from-slate-50 to-teal-50 px-4 py-24 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="mx-auto w-full max-w-[1850px]">
          <Reveal>
            <div className="text-center max-w-4xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3.5 py-1 text-xs font-bold text-teal-800 uppercase tracking-wider">
                {t.featuresBadge}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
                {t.features}
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                {t.featuresSub}
              </p>
            </div>
          </Reveal>

          {/* EDGE-TO-EDGE FEATURES WITH LEFT AND RIGHT HIGHLIGHT PILLARS */}
          <div className="grid gap-6 2xl:grid-cols-12 items-stretch">
            {/* LEFT PILLAR: Cryptographic Trust & Standards */}
            <div className="2xl:col-span-2 hidden 2xl:flex flex-col justify-between p-6 rounded-3xl bg-white border border-teal-200/80 shadow-md">
              <div className="space-y-3">
                <span className="text-3xl">🛡️</span>
                <h4 className="font-bold text-slate-900 text-base">{t.cryptoPillar.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.cryptoPillar.desc}
                </p>
                <div className="space-y-2 pt-2 border-t border-slate-100 text-[11px] font-mono text-slate-700">
                  {t.cryptoPillar.items.map((it, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className="text-emerald-600">✔</span> {it}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-teal-800 font-bold uppercase tracking-wider">
                {t.cryptoPillar.badge}
              </div>
            </div>

            {/* CENTER: 12 TECHNICAL FEATURES */}
            <div className="2xl:col-span-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4">
              {features.map(([icon, title, desc], k) => (
                <Reveal key={title} delay={(k % 4) * 60}>
                  <div className="tilt h-full rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
                    <div>
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-teal-100 to-cyan-100 text-2xl">
                        {icon}
                      </div>
                      <h3 className="mt-3.5 font-bold text-slate-900 text-sm">{title}</h3>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* RIGHT PILLAR: Network Scale & Interoperability */}
            <div className="2xl:col-span-2 hidden 2xl:flex flex-col justify-between p-6 rounded-3xl bg-white border border-cyan-200/80 shadow-md">
              <div className="space-y-3">
                <span className="text-3xl">🌐</span>
                <h4 className="font-bold text-slate-900 text-base">{t.networkPillar.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.networkPillar.desc}
                </p>
                <div className="space-y-2 pt-2 border-t border-slate-100 text-[11px] font-mono text-slate-700">
                  {t.networkPillar.items.map((it, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <span className="text-cyan-600">🏥</span> {it}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-cyan-800 font-bold uppercase tracking-wider">
                {t.networkPillar.badge}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="scroll-mt-24 w-full bg-white px-4 py-24 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="mx-auto w-full max-w-[1850px]">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 rounded-full bg-cyan-100 px-3.5 py-1 text-xs font-bold text-cyan-800 uppercase tracking-wider">
                {t.howBadge}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">{t.how}</h2>
              <p className="mt-2 text-slate-500 text-sm">{t.howSub}</p>
            </div>
          </Reveal>

          <div className="grid gap-6 2xl:grid-cols-12 items-center">
            {/* Left Guarantee Card */}
            <div className="2xl:col-span-2 hidden 2xl:block rounded-3xl border border-teal-200 bg-teal-50/50 p-6 shadow-sm space-y-3">
              <span className="text-3xl">🔐</span>
              <h4 className="font-bold text-teal-950 text-sm">{t.consentGuarantee.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.consentGuarantee.desc}
              </p>
            </div>

            {/* 4 Steps in center */}
            <div className="2xl:col-span-8 relative grid gap-6 md:grid-cols-4">
              <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-teal-300 via-cyan-400 to-teal-300 md:block" />
              {steps.map(([n, h, d], i) => (
                <Reveal key={n} delay={i * 120} className="relative text-center">
                  <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-cyan-600 text-2xl font-bold text-white shadow-xl animate-ring">
                    {n}
                  </div>
                  <h3 className="mt-5 font-bold text-slate-900 text-base">{h}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed px-2">{d}</p>
                </Reveal>
              ))}
            </div>

            {/* Right Emergency Card */}
            <div className="2xl:col-span-2 hidden 2xl:block rounded-3xl border border-rose-200 bg-rose-50/50 p-6 shadow-sm space-y-3">
              <span className="text-3xl">🚨</span>
              <h4 className="font-bold text-rose-950 text-sm">{t.breakGlassAudit.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.breakGlassAudit.desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ROLES WORKSPACE EXPLORER */}
      <section id="roles" className="scroll-mt-24 w-full bg-slate-50 px-4 py-24 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="mx-auto w-full max-w-[1850px]">
          <Reveal>
            <div className="text-center max-w-4xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3.5 py-1 text-xs font-bold text-violet-800 uppercase tracking-wider">
                {t.rolesBadge}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">{t.roles}</h2>
              <p className="mt-2 text-slate-500 text-sm">
                {t.rolesSub}
              </p>
            </div>
          </Reveal>
          <RoleExplorer lang={lang} />
        </div>
      </section>

      {/* PARTICIPATING INSTITUTIONS MARQUEE */}
      <section className="w-full overflow-hidden bg-teal-950 py-10 text-white border-y border-teal-800">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-lg font-semibold">
          {[...names, ...names].map((n, i) => (
            <span key={i} className="flex items-center gap-3">
              🏥 {n}
            </span>
          ))}
        </div>
      </section>

      {/* FAQ & HELP DESK */}
      <section id="faq" className="scroll-mt-24 w-full bg-white px-4 py-24 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="mx-auto w-full max-w-[1850px]">
          <Reveal>
            <div className="text-center max-w-4xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold text-slate-700 uppercase tracking-wider">
                {t.faqBadge}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">{t.faq}</h2>
              <p className="mt-2 text-slate-500 text-sm">{t.faqSub}</p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12 2xl:grid-cols-12 items-start">
            {/* LEFT END (3 cols): Quick Self-Service Guides */}
            <div className="lg:col-span-3 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm space-y-3">
                <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <span>📖</span> {t.guidesTitle}
                </div>
                <div className="space-y-2.5 text-xs text-slate-600">
                  {t.guides.map((g, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-white border border-slate-100 shadow-xs space-y-1">
                      <b className="text-slate-900 block">{g.title}</b>
                      {g.desc}
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Badge Card */}
              <div className="rounded-3xl border border-teal-200 bg-teal-50/60 p-5 text-xs space-y-2">
                <div className="font-bold text-teal-950 flex items-center gap-1.5">
                  <span>🔒</span> {t.dataSovereigntyTitle}
                </div>
                <p className="text-[11px] text-teal-900 leading-relaxed">
                  {t.dataSovereigntyDesc}
                </p>
              </div>
            </div>

            {/* CENTER (6 cols): FAQ Accordion */}
            <div className="lg:col-span-6">
              <Faq items={faq} />
            </div>

            {/* RIGHT END (3 cols): Instant Support & Administrator Card */}
            <div className="lg:col-span-3 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 font-bold text-slate-900 text-base">
                  <span className="text-2xl">💬</span> {t.helpDeskTitle}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.helpDeskDesc}
                </p>
                <div className="space-y-2 text-xs font-mono">
                  <div className="p-2.5 rounded-2xl bg-white border border-slate-200 flex justify-between items-center shadow-xs">
                    <span className="text-slate-600 font-sans">National Emergency:</span>
                    <b className="text-rose-600 font-bold">112</b>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-slate-200 flex justify-between items-center shadow-xs">
                    <span className="text-slate-600 font-sans">Ambulance Service:</span>
                    <b className="text-emerald-700 font-bold">108</b>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-slate-200 flex justify-between items-center shadow-xs">
                    <span className="text-slate-600 font-sans">Tele-MANAS (Mental):</span>
                    <b className="text-teal-700 font-bold">14416</b>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-slate-200 flex justify-between items-center shadow-xs">
                    <span className="text-slate-600 font-sans">ABDM National Toll-Free:</span>
                    <b className="text-teal-700 font-bold">1800-11-4477</b>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-white border border-slate-200 flex flex-col gap-1 shadow-xs">
                    <span className="text-slate-600 font-sans text-xs">Platform Administrators:</span>
                    <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                      <a href="mailto:tejashr94@gmail.com" className="text-teal-700 underline font-bold">
                        tejashr94@gmail.com
                      </a>
                      <a href="mailto:kapiilgupta05@gmail.com" className="text-teal-700 underline font-bold">
                        kapiilgupta05@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pt-1">
                  <Link
                    href="/institutions"
                    className="block text-center rounded-2xl bg-teal-700 py-3 text-xs font-bold text-white shadow hover:bg-teal-800 transition active:scale-95"
                  >
                    {t.browseNetworkBtn}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* READY TO BEGIN CTA */}
      <section className="w-full bg-gradient-to-r from-teal-800 via-teal-700 to-cyan-700 bg-animated px-4 py-20 text-center text-white sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <Reveal>
          <div className="mx-auto w-full max-w-[1850px]">
            <h2 className="mx-auto max-w-4xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">{t.ready}</h2>
            <p className="mt-4 max-w-2xl mx-auto text-teal-100 text-sm sm:text-base leading-relaxed">
              {t.readySub}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/login"
                className="rounded-2xl bg-white px-8 py-4 font-bold text-teal-900 shadow-2xl transition hover:scale-105 active:scale-95 text-sm"
              >
                {t.readyBtn1}
              </Link>
              <a
                href="#onboarding"
                className="rounded-2xl glass px-8 py-4 font-semibold text-white transition hover:bg-white/20 text-sm"
              >
                {t.readyBtn2}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* INSTITUTIONAL ONBOARDING & ADMIN CONTACT */}
      <section id="onboarding" className="w-full bg-slate-900 py-20 px-4 text-white sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="mx-auto w-full max-w-[1850px] rounded-3xl bg-gradient-to-br from-teal-950 via-slate-900 to-cyan-950 p-8 sm:p-14 border border-teal-500/30 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="space-y-4 max-w-4xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 px-4 py-1 text-xs font-semibold text-teal-300 border border-teal-500/30">
                {t.onboardingBadge}
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {t.onboardingTitle}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t.onboardingDesc}
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-sm text-teal-200">
                <span className="font-semibold text-white">{t.adminContactLabel}</span>
                <a
                  href="mailto:tejashr94@gmail.com"
                  className="font-mono font-bold text-emerald-300 underline text-base hover:text-white"
                >
                  tejashr94@gmail.com
                </a>
                <span>·</span>
                <a
                  href="mailto:kapiilgupta05@gmail.com"
                  className="font-mono font-bold text-emerald-300 underline text-base hover:text-white"
                >
                  kapiilgupta05@gmail.com
                </a>
              </div>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:tejashr94@gmail.com?subject=Institution%20Onboarding%20Request%20-%20ABHA%20Portal&body=Institution%20Name:%0ACity%20%26%20State:%0AInstitution%20Type%20(Hospital/Pharmacy/Lab):%0AOfficial%20Contact%20Person:"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-3.5 text-xs font-bold text-white shadow-xl transition hover:scale-105 active:scale-95"
              >
                Email Tejash ↗
              </a>
              <a
                href="mailto:kapiilgupta05@gmail.com?subject=Institution%20Onboarding%20Request%20-%20ABHA%20Portal&body=Institution%20Name:%0ACity%20%26%20State:%0AInstitution%20Type%20(Hospital/Pharmacy/Lab):%0AOfficial%20Contact%20Person:"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3.5 text-xs font-bold text-white shadow-xl transition hover:scale-105 active:scale-95"
              >
                Email Kapil ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EXPANDED RICH MULTI-COLUMN FOOTER */}
      <footer className="w-full bg-slate-950 px-4 py-16 text-slate-400 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 border-t border-slate-900">
        <div className="mx-auto w-full max-w-[1850px]">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {/* Col 1: Platform Overview */}
            <div className="xl:col-span-2 space-y-4">
              <div className="flex items-center gap-3 text-white font-bold text-lg">
                <span className="text-2xl">🇮🇳</span>
                <span>{t.footer.aboutTitle}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                {t.footer.aboutDesc}
              </p>
              <div className="text-xs text-slate-500 space-y-1">
                <div>{t.footer.techNote}</div>
              </div>
            </div>

            {/* Col 2: Patient Health Awareness */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-white">{t.footer.col2Title}</div>
              <ul className="space-y-2 text-xs">
                <li><a href="#health-awareness" className="hover:text-white transition">Cardiovascular &amp; High BP</a></li>
                <li><a href="#health-awareness" className="hover:text-white transition">Diabetes &amp; Blood Sugar</a></li>
                <li><a href="#health-awareness" className="hover:text-white transition">Respiratory Health &amp; AQI</a></li>
                <li><a href="#health-awareness" className="hover:text-white transition">Maternal &amp; Child Immunization</a></li>
                <li><a href="#health-awareness" className="hover:text-white transition">Tele-MANAS Mental Health</a></li>
                <li><a href="#vitals-guide" className="hover:text-white transition">Interactive BMI Calculator</a></li>
              </ul>
            </div>

            {/* Col 3: Government Schemes */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-white">{t.footer.col3Title}</div>
              <ul className="space-y-2 text-xs">
                <li><a href="https://pmjay.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Ayushman Bharat PM-JAY ↗</a></li>
                <li><a href="https://abdm.gov.in/scan-share" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">ABHA Scan &amp; Share OPD ↗</a></li>
                <li><a href="https://janaushadhi.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Jan Aushadhi Generic Meds ↗</a></li>
                <li><a href="https://esanjeevani.mohfw.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">e-Sanjeevani Teleconsultation ↗</a></li>
                <li><a href="https://uwin.mohfw.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">U-WIN Universal Vaccine Portal ↗</a></li>
                <li><a href="https://www.nikshay.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Nikshay Poshan Scheme ↗</a></li>
              </ul>
            </div>

            {/* Col 4: Network Directory */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-white">{t.footer.col4Title}</div>
              <ul className="space-y-2 text-xs">
                <li><Link href="/institutions" className="hover:text-white transition">Verified Hospitals Network</Link></li>
                <li><Link href="/institutions" className="hover:text-white transition">Empanelled Diagnostic Labs</Link></li>
                <li><Link href="/institutions" className="hover:text-white transition">Jan Aushadhi Pharmacies</Link></li>
                <li><Link href="/status" className="hover:text-white transition">Gateway Uptime &amp; Status</Link></li>
                <li><Link href="/login" className="hover:text-white transition">Doctor Clinical Login</Link></li>
                <li><Link href="/login" className="hover:text-white transition">Patient ABHA Registration</Link></li>
              </ul>
            </div>

            {/* Col 5: 24x7 Helplines & Admin */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-white">{t.footer.col5Title}</div>
              <ul className="space-y-2 text-xs font-mono">
                <li>National Emergency: <b className="text-emerald-400">112</b></li>
                <li>Ambulance Service: <b className="text-emerald-400">108</b></li>
                <li>Tele-MANAS (Mental): <b className="text-emerald-400">14416</b></li>
                <li>Health Helpline: <b className="text-emerald-400">104</b></li>
                <li>ABDM Toll-Free: <b className="text-emerald-400">1800-11-4477</b></li>
                <li>PM-JAY Support: <b className="text-emerald-400">14555</b></li>
              </ul>
              <div className="pt-2 border-t border-slate-800 text-[11px] space-y-1">
                <span className="text-slate-400 block">Admin Onboarding:</span>
                <a href="mailto:tejashr94@gmail.com" className="font-mono text-teal-300 underline font-semibold block truncate">
                  tejashr94@gmail.com
                </a>
                <a href="mailto:kapiilgupta05@gmail.com" className="font-mono text-teal-300 underline font-semibold block truncate">
                  kapiilgupta05@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Bottom attribution & disclaimer */}
          <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs">
            <div className="text-teal-300">
              {t.footer.attribution}
            </div>
            <div className="text-slate-500 max-w-xl text-[11px] leading-relaxed">
              {t.footer.disclaimer}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
