'use client';
import { useState } from 'react';
import Reveal from './Reveal';
import { dict } from '@/lib/i18n';

const topicsByLang = {
  en: [
    {
      id: 'cardio',
      icon: '🫀',
      title: 'Cardiovascular & Hypertension',
      subtitle: 'Heart health, blood pressure control & stroke prevention',
      stat: '28% of all deaths in India are linked to cardiovascular diseases',
      target: 'BP Target: < 120/80 mmHg | Heart Rate: 60-100 bpm',
      warningSigns: [
        'Chest tightness, pressure, or squeezing sensation in center',
        'Pain radiating to jaw, neck, back, or left arm',
        'Shortness of breath during mild exertion or walking upstairs',
        'Sudden lightheadedness, cold sweat, or unexplained fatigue',
        'Irregular or racing heartbeat (palpitations) at rest',
      ],
      prevention: [
        'Reduce dietary salt intake to under 5 grams (1 teaspoon) daily',
        'Engage in 150 minutes of moderate aerobic exercise (brisk walking) weekly',
        'Avoid all forms of smoking, tobacco, and secondhand smoke',
        'Track monthly blood pressure in your ABHA health record',
        'Eat potassium-rich foods like bananas, spinach, and coconut water',
      ],
      emergencyTip: '🚨 If severe chest pain lasts > 5 minutes, call 112 or 108 immediately. Chew one 300mg soluble aspirin if advised by a medical professional.',
    },
    {
      id: 'diabetes',
      icon: '🩸',
      title: 'Diabetes & Metabolic Wellness',
      subtitle: 'Blood glucose regulation, HbA1c targets & organ protection',
      stat: 'Over 77 million Indians live with diabetes; 50% remain undiagnosed',
      target: 'Fasting Glucose: 70–99 mg/dL | Post-Meal (2h): < 140 mg/dL | HbA1c: < 6.5%',
      warningSigns: [
        'Frequent urination (polyuria), especially during nighttime',
        'Unquenchable thirst (polydipsia) and constant dry mouth',
        'Cuts, blisters, or skin bruises that heal unusually slowly',
        'Tingling, numbness, or burning sensation in feet and fingers (neuropathy)',
        'Unexplained weight loss despite normal appetite and food intake',
      ],
      prevention: [
        'Replace refined white carbs and sugary drinks with millets, oats, and lentils',
        'Schedule quarterly HbA1c lab tests via your linked ABHA diagnostic accounts',
        'Inspect feet daily for micro-cuts or fungal infections to prevent ulcers',
        'Maintain an active daily routine to enhance muscle insulin sensitivity',
        'Get annual diabetic retinopathy eye and kidney microalbuminuria tests',
      ],
      emergencyTip: '⚠️ Hypoglycemia (< 70 mg/dL): Shaky, dizzy, or sweating? Consume 15g fast-acting sugar (fruit juice or 3 glucose sweets) immediately.',
    },
    {
      id: 'respiratory',
      icon: '🫁',
      title: 'Respiratory & Seasonal Health',
      subtitle: 'Asthma, COPD, air quality index (AQI) & lung protection',
      stat: 'Chronic respiratory diseases account for 13% of all chronic illnesses in India',
      target: 'Blood Oxygen (SpO2): 95–100% | Respiratory Rate: 12–20 breaths/min',
      warningSigns: [
        'Persistent cough lasting longer than 2 to 3 weeks',
        'Wheezing or whistling sound while breathing out',
        'Pulse oximeter reading dropping below 94% on room air',
        'Bluish tint on lips or fingernails indicating low blood oxygen (Cyanosis)',
        'Chest tightness aggravated by morning cold air or heavy urban smog',
      ],
      prevention: [
        'Check local Air Quality Index (AQI) daily; wear a snug N95 mask when AQI > 200',
        'Get the annual seasonal influenza vaccine (available through ABDM centers)',
        'Ensure cross-ventilation at home and avoid indoor biomass smoke or incense',
        'Keep rescue inhalers accessible and take maintenance doses regularly',
        'Practice deep breathing (Pranayama) to improve lung vital capacity',
      ],
      emergencyTip: '🚨 SpO2 < 90% or severe struggling to speak in full sentences requires emergency hospital oxygen therapy.',
    },
    {
      id: 'maternal',
      icon: '👶',
      title: 'Maternal & Child Health',
      subtitle: 'Universal Immunisation Programme (UIP) & antenatal care',
      stat: '100% full immunization coverage protects children against 12 deadly diseases',
      target: '4+ Antenatal Visits | 180 Days Iron-Folic Acid | Full Childhood Immunization',
      warningSigns: [
        'Maternal: Severe persistent headache, blurred vision, or high fever during pregnancy',
        'Child: Inability to feed/drink, lethargy, rapid breathing (> 50/min), or convulsions',
        'Sudden decrease in fetal movements in the third trimester',
        'Child fever exceeding 102°F that does not respond to paracetamol',
      ],
      prevention: [
        'Follow national immunization schedule: BCG, Hep-B, OPV at birth; Pentavalent at 6, 10, 14 weeks',
        'Register pregnancy in the ABHA/RCH portal for tracking benefits under PMMVY scheme',
        'Exclusive breastfeeding for the first 6 months of life (no water or animal milk)',
        'Administer Vitamin A supplements every 6 months from age 9 months to 5 years',
        'Maintain maternal nutrition with green leafy vegetables and dairy',
      ],
      emergencyTip: '📞 National Mother & Child Tracking Toll-Free Helpline: 1075 / 104 for round-the-clock guidance.',
    },
    {
      id: 'mental',
      icon: '🧠',
      title: 'Mental Health & Stress Relief',
      subtitle: 'Tele-MANAS national psychosocial support & wellness',
      stat: '14% of India’s population requires active mental health intervention',
      target: 'Sleep: 7–8 hours | Work-Life Balance | Regular Social Connectivity',
      warningSigns: [
        'Persistent sadness, emptiness, or hopelessness lasting > 2 weeks',
        'Severe sleep disruption (insomnia or excessive daytime sleep)',
        'Loss of interest in hobbies, work, or daily social interactions',
        'Overwhelming anxiety, panic attacks, or rapid heart rate without cause',
        'Feelings of worthlessness or recurring negative thoughts',
      ],
      prevention: [
        'Maintain a consistent circadian rhythm: sleep and wake at the same time daily',
        'Limit late-night screen time and social media doom-scrolling before bed',
        'Practice daily mindfulness, meditation, or light morning yoga for 15 minutes',
        'Openly talk to family, friends, or certified counselors about emotional stress',
        'Avoid self-medicating with alcohol or sedatives',
      ],
      emergencyTip: '💚 Tele-MANAS Free 24x7 Government Counseling: Dial 14416 or 1800-891-4416 for immediate confidential support.',
    },
    {
      id: 'renal',
      icon: '💧',
      title: 'Kidney & Renal Health',
      subtitle: 'Chronic kidney disease (CKD) prevention & hydration balance',
      stat: '1 in 10 adults in India has some degree of chronic kidney impairment',
      target: 'Serum Creatinine: 0.7–1.3 mg/dL | eGFR: > 90 mL/min | Daily Water: 2.5–3.5 L',
      warningSigns: [
        'Swelling in feet, ankles, legs, or morning puffiness around the eyes',
        'Foamy or bubbly urine, or blood in urine (hematuria)',
        'Sudden change in urination frequency, especially waking up multiple times at night',
        'Metallic taste in mouth or loss of appetite accompanied by nausea',
      ],
      prevention: [
        'Drink 30–35 ml of clean water per kg of body weight daily (approx. 2.5–3.5 liters)',
        'Avoid chronic unprescribed use of over-the-counter painkiller pills (NSAIDs)',
        'Keep blood pressure strictly under 130/80 mmHg to protect delicate kidney nephrons',
        'Have annual urine albumin-to-creatinine ratio (uACR) tests if diabetic or hypertensive',
      ],
      emergencyTip: '⚠️ Sudden drop in urine output (< 400 ml in 24 hours) with severe leg swelling requires immediate renal evaluation.',
    },
  ],
  hi: [
    {
      id: 'cardio',
      icon: '🫀',
      title: 'हृदय स्वास्थ्य और उच्च रक्तचाप',
      subtitle: 'हृदय सुरक्षा, रक्तचाप नियंत्रण और स्ट्रोक की रोकथाम',
      stat: 'भारत में होने वाली कुल मौतों में से 28% हृदय रोगों से जुड़ी हैं',
      target: 'रक्तचाप लक्ष्य: < 120/80 mmHg | नाड़ी दर: 60-100 bpm',
      warningSigns: [
        'छाती के बीच में भारीपन, दबाव या खिंचाव महसूस होना',
        'दर्द का जबड़े, गर्दन, पीठ या बाएं हाथ तक फैलना',
        'हल्के काम या सीढ़ियां चढ़ने पर सांस फूलना',
        'अचानक चक्कर आना, ठंडा पसीना या अत्यधिक थकान',
        'आराम के समय भी दिल की धड़कन तेज होना (Palpitations)',
      ],
      prevention: [
        'दैनिक नमक की मात्रा 5 ग्राम (1 छोटा चम्मच) से कम रखें',
        'सप्ताह में कम से कम 150 मिनट तेज चाल (Brisk Walking) चलें',
        'तंबाकू, धूम्रपान और बीड़ी-सिगरेट से पूरी तरह दूर रहें',
        'अपने ABHA रिकॉर्ड में हर महीने का ब्लड प्रेशर दर्ज करें',
        'पोटैशियम युक्त आहार जैसे केला, पालक और नारियल पानी लें',
      ],
      emergencyTip: '🚨 यदि छाती का तेज दर्द 5 मिनट से अधिक रहे, तो तुरंत 112 या 108 पर कॉल करें। चिकित्सकीय सलाह पर 300mg एस्पिरिन चबाएं।',
    },
    {
      id: 'diabetes',
      icon: '🩸',
      title: 'मधुमेह और मेटाबॉलिक स्वास्थ्य',
      subtitle: 'रक्त शर्करा नियंत्रण, HbA1c लक्ष्य और अंगों की सुरक्षा',
      stat: 'भारत में 7.7 करोड़ से अधिक लोग मधुमेह से पीड़ित हैं; 50% अज्ञात हैं',
      target: 'खाली पेट ग्लूकोज: 70–99 mg/dL | भोजन बाद (2 घंटे): < 140 mg/dL | HbA1c: < 6.5%',
      warningSigns: [
        'बार-बार पेशाब आना, विशेष रूप से रात के समय',
        'अत्यधिक प्यास लगना और मुंह का लगातार सूखना',
        'घाव, खरोंच या त्वचा के छालों का बहुत धीरे ठीक होना',
        'पैरों और उंगलियों में झुनझुनी, सुन्नपन या जलन (Neuropathy)',
        'सामान्य खान-पान के बावजूद अचानक वजन कम होना',
      ],
      prevention: [
        'सफेद चावल और मैदे की जगह मोटे अनाज (मिलेट्स, जई, दालें) अपनाएं',
        'हर 3 महीने में ABHA से जुड़ी लैब में HbA1c टेस्ट कराएं',
        'पैरों में छालों और संक्रमण से बचने के लिए रोज तलवों की जांच करें',
        'इंसुलिन संवेदनशीलता बढ़ाने के लिए रोज व्यायाम करें',
        'सालाना आंखों (Retinopathy) और गुर्दों की जांच जरूर कराएं',
      ],
      emergencyTip: '⚠️ निम्न रक्त शर्करा (< 70 mg/dL): कंपकंपी या पसीना आने पर तुरंत 15 ग्राम शर्करा (फलों का रस या 3 चम्मच चीनी) लें।',
    },
    {
      id: 'respiratory',
      icon: '🫁',
      title: 'श्वसन और मौसमी स्वास्थ्य',
      subtitle: 'अस्थमा, सीओपीडी, वायु प्रदूषण (AQI) और फेफड़ों की सुरक्षा',
      stat: 'भारत में 13% पुरानी बीमारियाँ श्वसन संबंधी हैं',
      target: 'रक्त ऑक्सीजन (SpO2): 95–100% | श्वसन दर: 12–20 सांसें/मिनट',
      warningSigns: [
        'लगातार 2 से 3 सप्ताह से अधिक समय तक खांसी रहना',
        'सांस छोड़ते समय घरघराहट या सीटी जैसी आवाज आना',
        'सामान्य हवा में पल्स ऑक्सीमीटर पर SpO2 का 94% से नीचे जाना',
        'होंठों या नाखूनों का नीला पड़ना (ऑक्सीजन की कमी)',
        'सवेरे की ठंडी हवा या धुंध में छाती में जकड़न बढ़ना',
      ],
      prevention: [
        'दैनिक AQI जांचें; AQI 200 से अधिक होने पर N95 मास्क पहनें',
        'ABDM स्वास्थ्य केंद्रों से वार्षिक फ्लू का टीका लगवाएं',
        'घर में अच्छा वेंटिलेशन रखें और अगरबत्ती व धुएं से बचें',
        'रेस्क्यू इनहेलर पास रखें और नियमित दवाएं लें',
        'फेफड़ों की क्षमता बढ़ाने के लिए प्राणायाम का अभ्यास करें',
      ],
      emergencyTip: '🚨 SpO2 का 90% से कम होना या बोलने में सांस फूलना अस्पताल में तत्काल ऑक्सीजन सहायता की मांग करता है।',
    },
    {
      id: 'maternal',
      icon: '👶',
      title: 'मातृ एवं शिशु स्वास्थ्य',
      subtitle: 'सार्वभौमिक टीकाकरण कार्यक्रम (UIP) और प्रसवपूर्व देखभाल',
      stat: 'पूर्ण टीकाकरण बच्चों को 12 जानलेवा बीमारियों से सुरक्षित रखता है',
      target: '4+ प्रसवपूर्व जांच | 180 दिन आयरन-फॉलिक एसिड | पूर्ण शिशु टीकाकरण',
      warningSigns: [
        'गर्भावस्था में लगातार तेज सिरदर्द, धुंधला दिखना या तेज बुखार',
        'शिशੁ का दूध न पीना, अत्यधिक सुस्ती, तेज सांस (> 50/मिनट) या दौरे',
        'तीसरी तिमाही में गर्भस्थ शिशु की हलचल में अचानक कमी',
        'शिशੁ का बुखार 102°F से अधिक होना जो दवा से न उतरे',
      ],
      prevention: [
        'राष्ट्रीय टीकाकरण सारणी का पालन करें: जन्म पर बीसीजी, हेपेटाइटिस-बी, ओपीवी',
        'मातृत्व लाभ (PMMVY) के लिए गर्भावस्था को ABHA/RCH में दर्ज करें',
        'शिशु को शुरुआती 6 महीने केवल मां का दूध दें (पानी भी नहीं)',
        '9 महीने से 5 वर्ष की आयु तक हर 6 माह में विटामिन-ए की खुराक दें',
        'गर्भवती महिलाएं हरी पत्तेदार सब्जियां और दूध का सेवन करें',
      ],
      emergencyTip: '📞 राष्ट्रीय मातृ एवं शिशु ट्रैकिंग हेल्पलाइन: 1075 / 104 पर 24 घंटे मुफ्त सलाह उपलब्ध है।',
    },
    {
      id: 'mental',
      icon: '🧠',
      title: 'मानसिक स्वास्थ्य और तनाव राहत',
      subtitle: 'टेली-मानस राष्ट्रीय मनोसामाजिक परामर्श और मानसिक तंदुरुस्ती',
      stat: 'भारत की 14% आबादी को सक्रिय मानसिक स्वास्थ्य सहायता की आवश्यकता है',
      target: 'नींद: 7–8 घंटे | कार्य-जीवन संतुलन | नियमित सामाजिक जुड़ाव',
      warningSigns: [
        'लगातार 2 सप्ताह से अधिक उदासी, खालीपन या निराशा',
        'नींद में भारी गड़बड़ी (अनिद्रा या अत्यधिक सोना)',
        'रुचि के कार्यों और सामाजिक बातचीत से मन हट जाना',
        'बिना वजह घबराहट, पैनिक अटैक या दिल की तेज धड़कन',
        'आत्म-ग्लानि या लगातार नकारात्मक विचार आना',
      ],
      prevention: [
        'सोने और जागने का एक निश्चित समय निर्धारित करें',
        'सोने से पहले देर रात तक मोबाइल स्क्रीन देखने से बचें',
        'रोजाना 15 मिनट ध्यान, प्राणायाम या हल्का योग करें',
        'भावनात्मक तनाव होने पर परिजनों या प्रमाणित काउंसलर से बात करें',
        'तनाव मिटाने के लिए नशीले पदार्थों या नींद की गोलियों से बचें',
      ],
      emergencyTip: '💚 टेली-मानस 24x7 मुफ्त सरकारी परामर्श: तुरंत गोपनीय सहायता के लिए 14416 या 1800-891-4416 डायल करें।',
    },
    {
      id: 'renal',
      icon: '💧',
      title: 'गुर्दे और किडनी स्वास्थ्य',
      subtitle: 'क्रोनिक किडनी रोग (CKD) रोकथाम और शरीर में जल संतुलन',
      stat: 'भारत में 10 में से 1 वयस्क किसी न किसी स्तर की गुर्दा बीमारी से पीड़ित है',
      target: 'सीरम क्रिएटिनिन: 0.7–1.3 mg/dL | eGFR: > 90 mL/min | दैनिक जल: 2.5–3.5 ली.',
      warningSigns: [
        'पैरों, टखनों में सूजन या सुबह आंखों के चारों ओर फुलाव',
        'पेशाब में झाग या बुलबुले आना, अथवा पेशाब में खून दिखना',
        'पेशाब की मात्रा में अचानक बदलाव, विशेषकर रात में बार-बार उठना',
        'मुंह में धातु जैसा स्वाद या भूख न लगना और उल्टी का मन होना',
      ],
      prevention: [
        'प्रति किलो वजन पर 30-35 मिली पानी (लगभग 2.5-3.5 लीटर) प्रतिदिन पिएं',
        'बिना डॉक्टर की सलाह के दर्द निवारक दवाइयों (NSAIDs) का सेवन न करें',
        'गुर्दों के नेफ्रॉन को सुरक्षित रखने के लिए बीपी 130/80 से नीचे रखें',
        'मधुमेह या बीपी होने पर साल में एक बार पेशाब एल्ब्यूमिन टेस्ट (uACR) कराएं',
      ],
      emergencyTip: '⚠️ पेशाब की मात्रा अचानक बहुत कम होना (< 400 मिली/24 घंटे) गुर्दे की आपात स्थिति है, तुरंत अस्पताल जाएं।',
    },
  ],
  ur: [
    {
      id: 'cardio',
      icon: '🫀',
      title: 'دل کی صحت اور ہائی بلڈ پریشر',
      subtitle: 'دل کی حفاظت، بلڈ پریشر کنٹرول اور فالج سے بچاؤ',
      stat: 'بھارت میں کل اموات کا 28 فیصد حصہ امراض قلب سے جڑا ہے',
      target: 'بلڈ پریشر ہدف: < 120/80 mmHg | نبض: 60-100 bpm',
      warningSigns: [
        'سینے کے درمیان میں دباؤ، گھٹن یا اینٹھن کا احساس',
        'درد کا جبڑے، گردن، کمر یا بائیں بازو تک پھیلنا',
        'معمولی سی مشقت یا سیڑھیاں چڑھنے پر سانس پھولنا',
        'اچانک چکر آنا، ٹھنڈے پسینے چھوٹنا یا غیر معمولی کمزوری',
        'سکون کی حالت میں بھی دل کی دھڑکن کا بے ترتیب تیز ہونا',
      ],
      prevention: [
        'کھانے میں نمک کی مقدار روزانہ 5 گرام (1 چھوٹا چمچ) سے کم رکھیں',
        'ہفتے میں کم از کم 150 منٹ تیز چہل قدمی ضرور کریں',
        'تمباکو نوشی، سگریٹ اور بیڑی سے مکمل پرہیز کریں',
        'اپنے ABHA ریکارڈ میں ہر ماہ کا بلڈ پریشر درج کریں',
        'پوٹاشیم سے بھرپور غذائیں جیسے کیلا اور پالک استعمال کریں',
      ],
      emergencyTip: '🚨 اگر سینے کا تیز درد 5 منٹ سے زیادہ رہے تو فوراً 112 یا 108 پر کال کریں۔ ڈاکٹر کے مشورے سے 300 ملی گرام اسپرین چبائیں۔',
    },
    {
      id: 'diabetes',
      icon: '🩸',
      title: 'ذیابیطس اور میٹابولک تندرستی',
      subtitle: 'بلڈ شوگر کنٹرول، HbA1c اہداف اور اعضاء کی حفاظت',
      stat: 'بھارت میں 7.7 کروڑ سے زائد افراد ذیابیطس کا شکار ہیں جن میں 50 فیصد لا علم ہیں',
      target: 'نہار منہ شوگر: 70–99 mg/dL | کھانے کے 2 گھنٹے بعد: < 140 mg/dL | HbA1c: < 6.5%',
      warningSigns: [
        'بار بار پیشاب آنا، خاص طور پر رات کے وقت',
        'شدید پیاس اور منہ کا مسلسل خشک رہنا',
        'زخموں یا چھالوں کا غیر معمولی سست رفتاری سے بھرنا',
        'پاؤں اور انگلیوں میں سوئیاں چبھنا یا جلن کا احساس',
        'اچھی بھوک کے باوجود جسمانی وزن میں اچانک کمی',
      ],
      prevention: [
        'سفید چاول اور میدے کی جگہ جو، دلیہ اور دالیں استعمال کریں',
        'ہر تین ماہ بعد ABHA سے منسلک لیب سے HbA1c ٹیسٹ کروائیں',
        'پاؤں کے زخموں سے بچاؤ کے لیے روزانہ تلووں کا معائنہ کریں',
        'انسولین کی کارکردگی بڑھانے کے لیے روزانہ ورزش کریں',
        'سالانہ آنکھوں اور گردوں کا تشخیصی معائنہ کروائیں',
      ],
      emergencyTip: '⚠️ شوگر کی شدید کمی (< 70 mg/dL): کپکپاہٹ کی صورت میں فوراً 15 گرام میٹھا (پھلوں کا رس یا چینی) لیں۔',
    },
    {
      id: 'respiratory',
      icon: '🫁',
      title: 'سانس اور موسمی صحت',
      subtitle: 'دمہ، سی او پی ڈی، فضائی آلودگی اور پھیپھڑوں کا تحفظ',
      stat: 'بھارت میں دائمی بیماریوں کا 13 فیصد حصہ سانس کے امراض پر مشتمل ہے',
      target: 'خون میں آکسیجن (SpO2): 95–100% | سانس کی رفتار: 12–20 فی منٹ',
      warningSigns: [
        'مسلسل 2 سے 3 ہفتوں سے زائد کھانسی کا رہنا',
        'سانس چھوڑتے وقت سیٹی یا خرخراہٹ کی آواز آنا',
        'پلس آکسی میٹر پر آکسیجن کا 94 فیصد سے کم ہو جانا',
        'ہونٹوں یا ناخنوں کا نیلا پڑنا (آکسیجن کی کمی)',
        'صبح کے سرد موسم یا دھوئیں میں سینے کی جکڑن بڑھنا',
      ],
      prevention: [
        'روزانہ AQI چیک کریں؛ فضائی آلودگی میں N95 ماسک کا استعمال کریں',
        'ABDM مراکز سے سالانہ فلو ویکسین لگوائیں',
        'گھر میں ہواداری کا خیال رکھیں اور دھوئیں سے بچیں',
        'ریسکיו انہیلر ہمیشہ پاس رکھیں اور دوائیں وقت پر لیں',
        'پھیپھڑوں کی طاقت بڑھانے کے لیے گہرے سانس کی مشق کریں',
      ],
      emergencyTip: '🚨 آکسیجن کا 90 فیصد سے کم ہونا فوری ہسپتال منتقلی اور آکسیجن تھراپی کا متقاضی ہے۔',
    },
    {
      id: 'maternal',
      icon: '👶',
      title: 'ماں اور بچے کی صحت',
      subtitle: 'حفاظتی ٹیکہ جات کا پروگرام اور زچگی کی نگہداشت',
      stat: 'مکمل ٹیکہ کاری بچوں کو 12 خطرناک بیماریوں سے محفوظ رکھتی ہے',
      target: '4+ طبی معائنے | 180 دن فولک ایسڈ | بچوں کی مکمل ٹیکہ کاری',
      warningSigns: [
        'حمل میں شدید سردرد، دھندلا پن یا تیز بخار کا ہونا',
        'بچے کا دودھ نہ پینا، سستی، تیز سانس یا جھٹکے لگنا',
        'آخری مہینوں میں بچے کی حرکت میں اچانک کمی آنا',
        'بچے کا بخار 102 ڈگری سے اوپر جانا جو دوا سے نہ اترے',
      ],
      prevention: [
        'پیدائش کے وقت بی سی جی، پولیو اور ہیپاٹائٹس کے ٹیکے لگوائیں',
        'حکومتی فوائد کے لیے حمل کا اندراج ABHA پورٹل پر کروائیں',
        'پہلے 6 ماہ بچے کو صرف ماں کا دودھ پلائیں (پانی بھی نہ دیں)',
        'ہر 6 ماہ بعد 5 سال کی عمر تک وٹامن اے کے قطرے پلوائیں',
        'حاملہ خواتین ہری سبزیوں اور دودھ کا باقاعدہ استعمال کریں',
      ],
      emergencyTip: '📞 قومی ماں و بچہ ہیلپ لائن: 1075 یا 104 پر 24 گھنٹے مفت رہنمائی حاصل کریں۔',
    },
    {
      id: 'mental',
      icon: '🧠',
      title: 'ذہنی صحت اور ذہنی سکون',
      subtitle: 'ٹیلی مانس قومی نفسیاتی مشاورت اور جذباتی تندرستی',
      stat: 'بھارت کی 14 فیصد آبادی کو نفسیاتی معاونت کی ضرورت ہے',
      target: 'نیند: 7–8 گھنٹے | کام اور زندگی میں توازن | سماجی روابط',
      warningSigns: [
        'مسلسل اداسی، مایوسی یا خالی پن جو 2 ہفتوں سے زائد رہے',
        'نیند میں شدید خلل (بے خوابی یا حد سے زیادہ سونا)',
        'روزمرہ کاموں اور دوستوں سے ملنے جلنے میں دلچسپی ختم ہونا',
        'بلا وجہ گھبراہٹ، خوف یا دل کی دھڑکن کا بے قابو ہونا',
        'خود کو بے کار سمجھنا یا بار بار منفی خیالات کا آنا',
      ],
      prevention: [
        'سونے اور جاگنے کا ایک باقاعدہ وقت مقرر کریں',
        'سونے سے پہلے موبائل اسکرین کے زیادہ استعمال سے بچیں',
        'روزانہ 15 منٹ مراقبہ یا ہلکی ورزش کریں',
        'ذہنی دباؤ کی صورت میں خاندان یا ماہر کونسلر سے کھل کر بات کریں',
        'نشہ آور اشیاء یا نیند کی گولیوں کے استعمال سے گریز کریں',
      ],
      emergencyTip: '💚 ٹیلی مانس مفت 24x7 حکومتی کونسلنگ: فوری مدد کے لیے 14416 ڈائل کریں۔',
    },
    {
      id: 'renal',
      icon: '💧',
      title: 'گردے کی صحت اور پانی کا توازن',
      subtitle: 'گردوں کے امراض سے بچاؤ اور مناسب پانی کا تناسب',
      stat: 'بھارت میں 10 میں سے 1 بالغ فرد گردوں کے کسی نہ کسی مسئلے میں مبتلا ہے',
      target: 'کریٹینائن: 0.7–1.3 mg/dL | eGFR: > 90 mL/min | روزانہ پانی: 2.5–3.5 لیٹر',
      warningSigns: [
        'پاؤں، ٹخنوں یا آنکھوں کے گرد صبح کے وقت سوجن کا ہونا',
        'پیشاب میں جھاگ یا بلبلے آنا، یا خون کی آمیزش ہونا',
        'پیشاب کی مقدار میں تبدیلی یا رات کو بار بار اٹھنا',
        'منہ کا ذائقہ خراب ہونا یا متلی کے ساتھ بھوک نہ لگنا',
      ],
      prevention: [
        'روزانہ فی کلو وزن پر 30 تا 35 ملی لیٹر (تقریباً 2.5 تا 3.5 لیٹر) پانی پئیں',
        'ڈاکٹر کے مشورے کے بغیر درد کش گولیاں ہرگز استعمال نہ کریں',
        'گردوں کی نالیوں کو محفوظ رکھنے کے لیے بلڈ پریشر نارمل رکھیں',
        'ذیابیطس ہونے کی صورت میں سالانہ پیشاب کا ٹیسٹ (uACR) کروائیں',
      ],
      emergencyTip: '⚠️ پیشاب کا اچانک بہت کم آنا فوری ہسپتال رجوع کرنے کا متقاضی ہے۔',
    },
  ],
  pa: [
    {
      id: 'cardio',
      icon: '🫀',
      title: 'ਦਿਲ ਦੀ ਸਿਹਤ ਅਤੇ ਹਾਈ ਬੀਪੀ',
      subtitle: 'ਦਿਲ ਦੀ ਦੇਖਭਾਲ, ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਕੰਟਰੋਲ ਅਤੇ ਸਟ੍ਰੋਕ ਤੋਂ ਬਚਾਅ',
      stat: 'ਭਾਰਤ ਵਿੱਚ 28% ਮੌਤਾਂ ਦਿਲ ਦੀਆਂ ਬਿਮਾਰੀਆਂ ਕਾਰਨ ਹੁੰਦੀਆਂ ਹਨ',
      target: 'ਬੀਪੀ ਟੀਚਾ: < 120/80 mmHg | ਨਬਜ਼: 60-100 bpm',
      warningSigns: [
        'ਛਾਤੀ ਦੇ ਵਿਚਕਾਰ ਭਾਰੀਪਨ ਜਾਂ ਦਬਾਅ ਮਹਿਸੂਸ ਹੋਣਾ',
        'ਦਰਦ ਦਾ ਜਬਾੜੇ, ਗਰਦਨ, ਪਿੱਠ ਜਾਂ ਖੱਬੀ ਬਾਂਹ ਵੱਲ ਫੈਲਣਾ',
        'ਮਾਮੂਲੀ ਤੁਰਨ ਜਾਂ ਪੌੜੀਆਂ ਚੜ੍ਹਨ ਤੇ ਸਾਹ ਚੜ੍ਹਨਾ',
        'ਅਚਾਨਕ ਚੱਕਰ ਆਉਣਾ, ਠੰਡੇ ਮੁੜ੍ਹਕੇ ਜਾਂ ਬਹੁਤ ਜ਼ਿਆਦਾ ਥਕਾਵਟ',
        'ਆਰਾਮ ਵੇਲੇ ਵੀ ਦਿਲ ਦੀ ਧੜਕਣ ਤੇਜ਼ ਹੋਣਾ',
      ],
      prevention: [
        'ਰੋਜ਼ਾਨਾ ਲੂਣ ਦੀ ਮਾਤਰਾ 5 ਗ੍ਰਾਮ (1 ਚਮਚਾ) ਤੋਂ ਘੱਟ ਰੱਖੋ',
        'ਹਫ਼ਤੇ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 150 ਮਿੰਟ ਤੇਜ਼ ਸੈਰ ਜ਼ਰੂਰ ਕਰੋ',
        'ਤੰਬਾਕੂ ਅਤੇ ਸਿਗਰਟਨੋਸ਼ੀ ਤੋਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਦੂਰ ਰਹੋ',
        'ਆਪਣੇ ABHA ਰਿਕਾਰਡ ਵਿੱਚ ਹਰ ਮਹੀਨੇ ਦਾ ਬੀਪੀ ਦਰਜ ਕਰੋ',
        'ਕੇਲੇ, ਪਾਲਕ ਅਤੇ ਨਾਰੀਅਲ ਪਾਣੀ ਵਰਗੀਆਂ ਚੀਜ਼ਾਂ ਖਾਓ',
      ],
      emergencyTip: '🚨 ਜੇਕਰ ਛਾਤੀ ਦਾ ਦਰਦ 5 ਮਿੰਟ ਤੋਂ ਵੱਧ ਰਹੇ ਤਾਂ ਤੁਰੰਤ 112 ਜਾਂ 108 ਤੇ ਕਾਲ ਕਰੋ। ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ 300mg ਐਸਪਰੀਨ ਚਬਾਓ।',
    },
    {
      id: 'diabetes',
      icon: '🩸',
      title: 'ਸ਼ੂਗਰ ਅਤੇ ਮੈਟਾਬੋਲਿਕ ਸਿਹਤ',
      subtitle: 'ਬਲੱਡ ਸ਼ੂਗਰ ਕੰਟਰੋਲ, HbA1c ਟੀਚੇ ਅਤੇ ਅੰਗਾਂ ਦੀ ਸੁਰੱਖਿਆ',
      stat: 'ਭਾਰਤ ਵਿੱਚ 7.7 ਕਰੋੜ ਤੋਂ ਵੱਧ ਲੋਕ ਸ਼ੂਗਰ ਤੋਂ ਪੀੜਤ ਹਨ',
      target: 'ਖਾਲੀ ਪੇਟ ਸ਼ੂਗਰ: 70–99 mg/dL | ਖਾਣੇ ਤੋਂ 2 ਘੰਟੇ ਬਾਅਦ: < 140 mg/dL | HbA1c: < 6.5%',
      warningSigns: [
        'ਵਾਰ-ਵਾਰ ਪੇਸ਼ਾਬ ਆਉਣਾ, ਖਾਸ ਕਰਕੇ ਰਾਤ ਨੂੰ',
        'ਬਹੁਤ ਜ਼ਿਆਦਾ ਪਿਆਸ ਲੱਗਣਾ ਅਤੇ ਮੂੰਹ ਸੁੱਕਣਾ',
        'ਸੱਟਾਂ ਜਾਂ ਜ਼ਖ਼ਮਾਂ ਦਾ ਬਹੁਤ ਹੌਲੀ ਠੀਕ ਹੋਣਾ',
        'ਪੈਰਾਂ ਅਤੇ ਉਂਗਲਾਂ ਵਿੱਚ ਸੂਈਆਂ ਚੁਭਣਾ ਜਾਂ ਜਲਣ ਹੋਣਾ',
        'ਆਮ ਖਾਣ-ਪੀਣ ਦੇ ਬਾਵਜੂਦ ਭਾਰ ਅਚਾਨਕ ਘਟਣਾ',
      ],
      prevention: [
        'ਚਿੱਟੇ ਚੌਲਾਂ ਦੀ ਥਾਂ ਮੋਟੇ ਅਨਾਜ (ਦਲੀਆ, ਮਿਲਟਸ, ਦਾਲਾਂ) ਖਾਓ',
        'ਹਰ 3 ਮਹੀਨੇ ਬਾਅਦ ABHA ਨਾਲ ਜੁੜੀ ਲੈਬ ਤੋਂ HbA1c ਟੈਸਟ ਕਰਵਾਓ',
        'ਪੈਰਾਂ ਦੇ ਜ਼ਖ਼ਮਾਂ ਤੋਂ ਬਚਣ ਲਈ ਰੋਜ਼ਾਨਾ ਤਲੀਆਂ ਦੀ ਜਾਂਚ ਕਰੋ',
        'ਇਨਸੁਲਿਨ ਦੀ ਕਾਰਗੁਜ਼ਾਰੀ ਵਧਾਉਣ ਲਈ ਰੋਜ਼ਾਨਾ ਕਸਰਤ ਕਰੋ',
        'ਸਾਲਾਨਾ ਅੱਖਾਂ ਅਤੇ ਗੁਰਦਿਆਂ ਦਾ ਟੈਸਟ ਜ਼ਰੂਰ ਕਰਵਾਓ',
      ],
      emergencyTip: '⚠️ ਸ਼ੂਗਰ ਘਟਣ (< 70 mg/dL) ਤੇ ਕੰਬਣੀ ਆਵੇ ਤਾਂ ਤੁਰੰਤ 15 ਗ੍ਰਾਮ ਖੰਡ ਜਾਂ ਫਲਾਂ ਦਾ ਜੂਸ ਲਵੋ।',
    },
    {
      id: 'respiratory',
      icon: '🫁',
      title: 'ਸਾਹ ਅਤੇ ਮੌਸਮੀ ਸਿਹਤ',
      subtitle: 'ਅਸਥਮਾ, ਸੀਓਪੀਡੀ, ਹਵਾ ਪ੍ਰਦੂਸ਼ਣ (AQI) ਅਤੇ ਫੇਫੜਿਆਂ ਦੀ ਸੁਰੱਖਿਆ',
      stat: 'ਭਾਰਤ ਵਿੱਚ 13% ਪੁਰਾਣੀਆਂ ਬਿਮਾਰੀਆਂ ਸਾਹ ਨਾਲ ਸੰਬੰਧਿਤ ਹਨ',
      target: 'ਆਕਸੀਜਨ (SpO2): 95–100% | ਸਾਹ ਦੀ ਗਤੀ: 12–20 ਪ੍ਰਤੀ ਮਿੰਟ',
      warningSigns: [
        'ਲਗਾਤਾਰ 2 ਤੋਂ 3 ਹਫ਼ਤਿਆਂ ਤੋਂ ਵੱਧ ਖੰਘ ਰਹਿਣਾ',
        'ਸਾਹ ਛੱਡਣ ਵੇਲੇ ਸੀਟੀ ਵਰਗੀ ਆਵਾਜ਼ ਆਉਣਾ',
        'ਆਕਸੀਮੀਟਰ ਤੇ ਆਕਸੀਜਨ ਦਾ 94% ਤੋਂ ਘਟਣਾ',
        'ਬੁੱਲ੍ਹਾਂ ਜਾਂ ਨਹੁੰਆਂ ਦਾ ਨੀਲਾ ਪੈਣਾ',
        'ਸਵੇਰ ਦੀ ਠੰਢ ਜਾਂ ਧੂੰਏਂ ਵਿੱਚ ਛਾਤੀ ਦਾ ਜਕੜਨਾ',
      ],
      prevention: [
        'ਰੋਜ਼ਾਨਾ AQI ਵੇਖੋ; ਧੂੰਏਂ ਵਿੱਚ N95 ਮਾਸਕ ਦੀ ਵਰਤੋਂ ਕਰੋ',
        'ABDM ਕੇਂਦਰਾਂ ਤੋਂ ਸਾਲਾਨਾ ਫਲੂ ਟੀਕਾ ਲਗਵਾਓ',
        'ਘਰ ਵਿੱਚ ਹਵਾਦਾਰੀ ਰੱਖੋ ਅਤੇ ਧੂੰਏਂ ਤੋਂ ਬਚੋ',
        'ਇਨਹੇਲਰ ਹਮੇਸ਼ਾ ਕੋਲ ਰੱਖੋ ਅਤੇ ਦਵਾਈਆਂ ਸਮੇਂ ਸਿਰ ਲਓ',
        'ਫੇਫੜਿਆਂ ਦੀ ਤਾਕਤ ਵਧਾਉਣ ਲਈ ਪ੍ਰਾਣਾਯਾਮ ਕਰੋ',
      ],
      emergencyTip: '🚨 ਆਕਸੀਜਨ ਦਾ 90% ਤੋਂ ਘਟਣਾ ਤੁਰੰਤ ਹਸਪਤਾਲ ਵਿੱਚ ਆਕਸੀਜਨ ਸਹਾਇਤਾ ਦੀ ਮੰਗ ਕਰਦਾ ਹੈ।',
    },
    {
      id: 'maternal',
      icon: '👶',
      title: 'ਮਾਂ ਅਤੇ ਬੱਚੇ ਦੀ ਸਿਹਤ',
      subtitle: 'ਸਰਵਵਿਆਪੀ ਟੀਕਾਕਰਨ ਪ੍ਰੋਗਰਾਮ ਅਤੇ ਜਣੇਪਾ ਦੇਖਭਾਲ',
      stat: 'ਪੂਰਾ ਟੀਕਾਕਰਨ ਬੱਚਿਆਂ ਨੂੰ 12 ਜਾਨਲੇਵਾ ਬਿਮਾਰੀਆਂ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ',
      target: '4+ ਜਾਂਚਾਂ | 180 ਦਿਨ ਆਇਰਨ ਦੀਆਂ ਗੋਲੀਆਂ | ਪੂਰਾ ਬਾਲ ਟੀਕਾਕਰਨ',
      warningSigns: [
        'ਗਰਭ ਅਵਸਥਾ ਵਿੱਚ ਸਿਰਦਰਦ, ਧੁੰਦਲਾ ਦਿਸਣਾ ਜਾਂ ਤੇਜ਼ ਬੁਖਾਰ',
        'ਬੱਚੇ ਦਾ ਦੁੱਧ ਨਾ ਪੀਣਾ, ਸੁਸਤੀ, ਤੇਜ਼ ਸਾਹ ਜਾਂ ਦੌਰੇ ਪੈਣਾ',
        'ਗਰਭ ਵਿੱਚ ਬੱਚੇ ਦੀ ਹਰਕਤ ਅਚਾਨਕ ਘਟ ਜਾਣਾ',
        'ਬੱਚੇ ਦਾ ਬੁਖਾਰ 102 ਡਿਗਰੀ ਤੋਂ ਵੱਧ ਹੋਣਾ',
      ],
      prevention: [
        'ਜਨਮ ਵੇਲੇ ਬੀਸੀਜੀ, ਪੋਲੀਓ ਅਤੇ ਹੈਪੇਟਾਈਟਿਸ ਦੇ ਟੀਕੇ ਲਗਵਾਓ',
        'ਸਰਕਾਰੀ ਲਾਭਾਂ ਲਈ ਗਰਭ ਅਵਸਥਾ ABHA ਪੋਰਟਲ ਤੇ ਦਰਜ ਕਰੋ',
        'ਪਹਿਲੇ 6 ਮਹੀਨੇ ਬੱਚੇ ਨੂੰ ਸਿਰਫ਼ ਮਾਂ ਦਾ ਦੁੱਧ ਪਿਲਾਓ',
        'ਹਰ 6 ਮਹੀਨੇ ਬਾਅਦ ਵਿਟਾਮਿਨ ਏ ਦੀ ਖੁਰਾਕ ਦਿਵਾਓ',
        'ਗਰਭਵਤੀ ਔਰਤਾਂ ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ ਅਤੇ ਦੁੱਧ ਦਾ ਸੇਵਨ ਕਰਨ',
      ],
      emergencyTip: '📞 ਰਾਸ਼ਟਰੀ ਮਾਂ-ਬੱਚਾ ਹੈਲਪਲਾਈਨ: 1075 ਜਾਂ 104 ਤੇ 24 ਘੰਟੇ ਮੁਫ਼ਤ ਸਲਾਹ ਲਵੋ।',
    },
    {
      id: 'mental',
      icon: '🧠',
      title: 'ਮਾਨਸਿਕ ਸਿਹਤ ਅਤੇ ਤਣਾਅ ਮੁਕਤੀ',
      subtitle: 'ਟੈਲੀ-ਮਾਨਸ ਰਾਸ਼ਟਰੀ ਮਨੋਵਿਗਿਆਨਕ ਸਲਾਹ ਅਤੇ ਤੰਦਰੁਸਤੀ',
      stat: 'ਭਾਰਤ ਦੀ 14% ਆਬਾਦੀ ਨੂੰ ਮਾਨਸਿਕ ਸਿਹਤ ਸਹਾਇਤਾ ਦੀ ਲੋੜ ਹੈ',
      target: 'ਨੀਂਦ: 7–8 ਘੰਟੇ | ਕੰਮ ਅਤੇ ਜ਼ਿੰਦਗੀ ਵਿੱਚ ਸੰਤੁਲਨ | ਸਮਾਜਿਕ ਮੇਲ-ਜੋਲ',
      warningSigns: [
        'ਲਗਾਤਾਰ ਉਦਾਸੀ ਜਾਂ ਖਾਲੀਪਨ ਜੋ 2 ਹਫ਼ਤਿਆਂ ਤੋਂ ਵੱਧ ਰਹੇ',
        'ਨੀਂਦ ਵਿੱਚ ਗੜਬੜ (ਨੀਂਦ ਨਾ ਆਉਣਾ ਜਾਂ ਬਹੁਤ ਜ਼ਿਆਦਾ ਸੌਣਾ)',
        'ਕੰਮਾਂ ਅਤੇ ਦੋਸਤਾਂ ਤੋਂ ਮਨ ਉਚਾਟ ਹੋਣਾ',
        'ਬਿਨਾਂ ਵਜ੍ਹਾ ਘਬਰਾਹਟ ਜਾਂ ਦਿਲ ਦੀ ਧੜਕਣ ਤੇਜ਼ ਹੋਣਾ',
        'ਆਪਣੇ ਆਪ ਨੂੰ ਨਿਕੰਮਾ ਸਮਝਣਾ ਜਾਂ ਨਕਾਰਾਤਮਕ ਸੋਚਣਾ',
      ],
      prevention: [
        'ਸੌਣ ਅਤੇ ਜਾਗਣ ਦਾ ਇੱਕ ਪੱਕਾ ਸਮਾਂ ਬਣਾਓ',
        'ਰਾਤ ਨੂੰ ਸੌਣ ਤੋਂ ਪਹਿਲਾਂ ਮੋਬਾਈਲ ਫ਼ੋਨ ਤੋਂ ਦੂਰ ਰਹੋ',
        'ਰੋਜ਼ਾਨਾ 15 ਮਿੰਟ ਧਿਆਨ ਜਾਂ ਹਲਕੀ ਕਸਰਤ ਕਰੋ',
        'ਤਣਾਅ ਹੋਣ ਤੇ ਪਰਿਵਾਰ ਜਾਂ ਕਾਊਂਸਲਰ ਨਾਲ ਖੁੱਲ੍ਹ ਕੇ ਗੱਲ ਕਰੋ',
        'ਨਸ਼ਿਆਂ ਜਾਂ ਨੀਂਦ ਦੀਆਂ ਗੋਲੀਆਂ ਤੋਂ ਬਚੋ',
      ],
      emergencyTip: '💚 ਟੈਲੀ-ਮਾਨਸ ਮੁਫ਼ਤ 24x7 ਸਰਕਾਰੀ ਸਲਾਹ: ਤੁਰੰਤ ਮਦਦ ਲਈ 14416 ਡਾਇਲ ਕਰੋ।',
    },
    {
      id: 'renal',
      icon: '💧',
      title: 'ਗੁਰਦੇ ਦੀ ਸਿਹਤ ਅਤੇ ਪਾਣੀ ਸੰਤੁਲਨ',
      subtitle: 'ਗੁਰਦੇ ਦੀਆਂ ਬਿਮਾਰੀਆਂ ਤੋਂ ਬਚਾਅ ਅਤੇ ਪਾਣੀ ਦਾ ਸੰਤੁਲਨ',
      stat: 'ਭਾਰਤ ਵਿੱਚ 10 ਵਿੱਚੋਂ 1 ਬਾਲਗ ਗੁਰਦੇ ਦੀ ਸਮੱਸਿਆ ਤੋਂ ਪੀੜਤ ਹੈ',
      target: 'ਕ੍ਰੀਏਟਿਨਿਨ: 0.7–1.3 mg/dL | eGFR: > 90 mL/min | ਪਾਣੀ: 2.5–3.5 ਲੀਟਰ',
      warningSigns: [
        'ਪੈਰਾਂ, ਗਿੱਟਿਆਂ ਜਾਂ ਅੱਖਾਂ ਦੁਆਲੇ ਸਵੇਰੇ ਸੋਜ ਹੋਣਾ',
        'ਪੇਸ਼ਾਬ ਵਿੱਚ ਝੱਗ ਜਾਂ ਲਹੂ ਆਉਣਾ',
        'ਪੇਸ਼ਾਬ ਘਟਣਾ ਜਾਂ ਰਾਤ ਨੂੰ ਵਾਰ-ਵਾਰ ਉੱਠਣਾ',
        'ਮੂੰਹ ਦਾ ਸਵਾਦ ਖ਼ਰਾਬ ਹੋਣਾ ਜਾਂ ਉਲਟੀ ਦਾ ਮਨ ਹੋਣਾ',
      ],
      prevention: [
        'ਰੋਜ਼ਾਨਾ ਪ੍ਰਤੀ ਕਿਲੋ ਭਾਰ ਤੇ 30-35 ਮਿਲੀਲੀਟਰ (2.5-3.5 ਲੀਟਰ) ਪਾਣੀ ਪੀਓ',
        'ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਤੋਂ ਬਿਨਾਂ ਦਰਦ ਨਿਵਾਰਕ ਦਵਾਈਆਂ ਨਾ ਖਾਓ',
        'ਗੁਰਦਿਆਂ ਦੀ ਸੁਰੱਖਿਆ ਲਈ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਕੰਟਰੋਲ ਵਿੱਚ ਰੱਖੋ',
        'ਸ਼ੂਗਰ ਹੋਣ ਦੀ ਸੂਰਤ ਵਿੱਚ ਸਾਲਾਨਾ ਪੇਸ਼ਾਬ ਟੈਸਟ (uACR) ਕਰਵਾਓ',
      ],
      emergencyTip: '⚠️ ਪੇਸ਼ਾਬ ਦਾ ਅਚਾਨਕ ਬਹੁਤ ਘਟ ਜਾਣਾ ਗੁਰਦੇ ਦੀ ਐਮਰਜੈਂਸੀ ਹੈ, ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।',
    },
  ],
};

const emergencyProtocolsByLang = {
  en: [
    { icon: '🫀', name: 'Heart Attack Protocol', action: 'Dial 112 / 108 immediately. Have victim sit upright, loosen tight clothing, and chew one 300mg soluble aspirin if not allergic. Do not allow walking.', badge: 'Critical Golden Hour' },
    { icon: '🧠', name: 'Stroke F.A.S.T. Rule', action: 'Face drooping? Arm weakness? Speech slurred? Time to call emergency ambulance 108 immediately. Note the exact time symptoms first began.', badge: 'Time is Brain' },
    { icon: '🩸', name: 'Hypoglycemia (Low Sugar)', action: 'If conscious: consume 15g fast sugar (half glass fruit juice, 3 sugar candies). Wait 15 mins and retest. If unconscious: call 108, do not force liquids.', badge: '15-15 Rule' },
    { icon: '🫁', name: 'Acute Asthma Attack', action: 'Sit upright, remain calm. Take 2–4 puffs of blue rescue inhaler (Salbutamol) via spacer every 10–20 mins. Seek hospital emergency if struggling for breath.', badge: 'Airway Emergency' },
    { icon: '🐍', name: 'Snakebite Immediate Action', action: 'Immobilize bitten limb below heart level with splint. Reassure victim. Do NOT cut, suck venom, or apply tourniquet. Rush to anti-snake venom facility.', badge: 'Immediate Hospital' },
  ],
  hi: [
    { icon: '🫀', name: 'दिल का दौरा (Heart Attack) नियम', action: 'तुरंत 112 या 108 डायल करें। मरीज को सीधा बैठाएं, कपड़े ढीले करें और चिकित्सकीय सलाह पर 300mg एस्पिरिन चबाने दें। मरीज को चलने न दें।', badge: 'गोल्डन ऑवर आपातकाल' },
    { icon: '🧠', name: 'स्ट्रोक F.A.S.T. परीक्षण', action: 'चेहरा झुकना? हाथ में कमजोरी? बोलने में लड़खड़ाहट? तुरंत एम्बुलेंस 108 को कॉल करें। लक्षण शुरू होने का सटीक समय नोट करें।', badge: 'मस्तिष्क सुरक्षा' },
    { icon: '🩸', name: 'निम्न शर्करा (Hypoglycemia)', action: 'यदि होश में है: 15 ग्राम शर्करा (आधा गिलास जूस या 3 कैंडी) दें। 15 मिनट बाद पुनः जांचें। बेहोश होने पर मुंह में तरल न डालें, 108 बुलाएं।', badge: '15-15 का नियम' },
    { icon: '🫁', name: 'गंभीर अस्थमा का दौरा', action: 'सीधे बैठें, शांत रहें। स्पेसर के जरिए ब्लू इनहेलर (Salbutamol) के 2-4 पफ लें। राहत न मिलने पर तुरंत अस्पताल पहुंचें।', badge: 'श्वसन आपातकाल' },
    { icon: '🐍', name: 'सांप काटने पर त्वरित कार्रवाई', action: 'दंश वाले अंग को दिल के स्तर से नीचे स्थिर रखें। कभी चीरा न लगाएं और न ही कसकर बांधें। तुरंत एंटी-वेनम अस्पताल ले जाएं।', badge: 'तत्काल अस्पताल' },
  ],
  ur: [
    { icon: '🫀', name: 'ہارٹ اٹیک ابتدائی تدابیر', action: 'فوراً 112 یا 108 پر کال کریں۔ مریض کو سیدھا بٹھائیں، کپڑے ڈھیلے کریں اور ڈاکٹر کے مشورے سے 300 ملی گرام اسپرین چبوائیں۔ مریض کو چلنے نہ دیں۔', badge: 'گولڈن آور ایمرجنسی' },
    { icon: '🧠', name: 'فالج F.A.S.T. اصول', action: 'چہرہ ڈھلکنا؟ بازو میں کمزوری؟ بولنے میں لڑکھڑاہٹ؟ فوراً ایمبولینس 108 کو کال کریں۔ علامات شروع ہونے کا وقت نوٹ کریں۔', badge: 'دماغ کی حفاظت' },
    { icon: '🩸', name: 'شوگر کی کمی (ہائپوگلیسیمیا)', action: 'ہوش میں ہونے پر 15 گرام میٹھا (جوس یا چینی) دیں۔ 15 منٹ بعد دوبارہ چیک کریں۔ بے ہوش ہونے پر مائع نہ پلائیں، 108 بلائیں۔', badge: '15-15 کا اصول' },
    { icon: '🫁', name: 'دمہ کا شدید دورہ', action: 'سیدھے بیٹھیں، پرسکون رہیں۔ انہیلر کے 2 سے 4 پف لیں۔ سانس بحال نہ ہونے کی صورت میں فوری ایمرجنسی رجوع کریں۔', badge: 'سانس کی ایمرجنسی' },
    { icon: '🐍', name: 'سانپ کے کاٹنے پر فوری اقدام', action: 'متاثرہ حصے کو دل کی سطح سے نیچے ساکت رکھیں۔ کٹ نہ لگائیں اور نہ ہی کس کر باندھیں۔ اینٹی وینم ہسپتال لے جائیں۔', badge: 'فوری ہسپتال' },
  ],
  pa: [
    { icon: '🫀', name: 'ਦਿਲ ਦਾ ਦੌਰਾ ਮੁੱਢਲੀ ਸਹਾਇਤਾ', action: 'ਤੁਰੰਤ 112 ਜਾਂ 108 ਡਾਇਲ ਕਰੋ। ਮਰੀਜ਼ ਨੂੰ ਸਿੱਧਾ ਬਿਠਾਓ, ਕੱਪੜੇ ਢਿੱਲੇ ਕਰੋ ਅਤੇ 300mg ਐਸਪਰੀਨ ਚਬਾਉਣ ਲਈ ਦਿਓ। ਮਰੀਜ਼ ਨੂੰ ਤੁਰਨ ਨਾ ਦਿਓ।', badge: 'ਗੋਲਡਨ ਆਵਰ ਐਮਰਜੈਂਸੀ' },
    { icon: '🧠', name: 'ਸਟ੍ਰੋਕ F.A.S.T. ਨਿਯਮ', action: 'ਚਿਹਰਾ ਟੇਢਾ ਹੋਣਾ? ਬਾਂਹ ਵਿੱਚ ਕਮਜ਼ੋਰੀ? ਬੋਲਣ ਵਿੱਚ ਤਕਲੀਫ਼? ਤੁਰੰਤ ਐਂਬੂਲੈਂਸ 108 ਬੁਲਾਓ। ਲੱਛਣ ਸ਼ੁਰੂ ਹੋਣ ਦਾ ਸਮਾਂ ਨੋਟ ਕਰੋ।', badge: 'ਦਿਮਾਗ ਦੀ ਸੁਰੱਖਿਆ' },
    { icon: '🩸', name: 'ਸ਼ੂਗਰ ਦੀ ਕਮੀ (Hypoglycemia)', action: 'ਹੋਸ਼ ਵਿੱਚ ਹੋਣ ਤੇ 15 ਗ੍ਰਾਮ ਮਿੱਠਾ (ਜੂਸ ਜਾਂ ਖੰਡ) ਦਿਓ। 15 ਮਿੰਟ ਬਾਅਦ ਮੁੜ ਚੈੱਕ ਕਰੋ। ਬੇਹੋਸ਼ ਹੋਣ ਤੇ ਤਰਲ ਨਾ ਦਿਓ, 108 ਸੱਦੋ।', badge: '15-15 ਦਾ ਨਿਯਮ' },
    { icon: '🫁', name: 'ਅਸਥਮਾ ਦਾ ਦੌਰਾ', action: 'ਸਿੱਧੇ ਬੈਠੋ, ਸ਼ਾਂਤ ਰਹੋ। ਇਨਹੇਲਰ ਦੇ 2-4 ਪਫ਼ ਲਵੋ। ਸਾਹ ਨਾ ਆਉਣ ਦੀ ਸੂਰਤ ਵਿੱਚ ਤੁਰੰਤ ਹਸਪਤਾਲ ਜਾਓ।', badge: 'ਸਾਹ ਦੀ ਐਮਰਜੈਂਸੀ' },
    { icon: '🐍', name: 'ਸੱਪ ਲੜਨ ਤੇ ਕਾਰਵਾਈ', action: 'ਡੰਗੇ ਹੋਏ ਅੰਗ ਨੂੰ ਦਿਲ ਦੇ ਪੱਧਰ ਤੋਂ ਹੇਠਾਂ ਸਥਿਰ ਰੱਖੋ। ਕੱਟ ਨਾ ਲਗਾਓ ਅਤੇ ਨਾ ਹੀ ਕਸ ਕੇ ਬੰਨ੍ਹੋ। ਤੁਰੰਤ ਐਂਟੀ-ਵੈਨਮ ਹਸਪਤਾਲ ਜਾਓ।', badge: 'ਤੁਰੰਤ ਹਸਪਤਾਲ' },
  ],
};

const labPrepByLang = {
  en: [
    { test: 'Fasting Blood Sugar & Lipid Profile', icon: '🩸', rule: 'Strict 10–12 hours overnight fasting required. Only plain water is permitted. Avoid heavy oily dinner or alcohol the previous night.' },
    { test: 'Complete Blood Count (CBC) & HbA1c', icon: '🧪', rule: 'No strict fasting required; sample can be drawn any time of day. Drink a glass of water 30 minutes prior for comfortable vein access.' },
    { test: 'Thyroid Profile (TSH, Free T3/T4)', icon: '🔬', rule: 'Schedule early morning blood draw (7–9 AM) before taking daily thyroid medication (take morning pill immediately after collection).' },
    { test: 'Liver & Kidney Function (LFT/KFT)', icon: '🧬', rule: '8 hours fasting recommended. Avoid strenuous physical workouts 24 hours prior to prevent false spikes in muscle enzymes and creatinine.' },
    { test: 'Urine Routine & Microscopic Exam', icon: '💧', rule: 'Collect mid-stream clean-catch urine using the sterile container provided. The first morning void provides the most concentrated sample.' },
  ],
  hi: [
    { test: 'फास्टिंग ब्लड शुगर और लिपिड प्रोफाइल', icon: '🩸', rule: 'रात भर 10-12 घंटे का उपवास अनिवार्य है। केवल सादा पानी पी सकते हैं। पिछली रात भारी या तैलीय भोजन से बचें।' },
    { test: 'सीबीसी (CBC) और HbA1c टेस्ट', icon: '🧪', rule: 'उपवास की आवश्यकता नहीं है; दिन में किसी भी समय नमूना दिया जा सकता है। नमूने से पहले एक गिलास पानी पिएं।' },
    { test: 'थायराइड प्रोफाइल (TSH, T3/T4)', icon: '🔬', rule: 'सवेरे 7 से 9 बजे के बीच थायराइड की दैनिक गोली खाने से पहले रक्त नमूना दें (दवा नमूना देने के तुरंत बाद लें)।' },
    { test: 'लिवर और किडनी फंक्शन (LFT/KFT)', icon: '🧬', rule: '8 घंटे का उपवास अनुशंसित है। टेस्ट से 24 घंटे पहले भारी कसरत से बचें ताकि एंजाइम के स्तर सामान्य रहें।' },
    { test: 'मूत्र नियमित और सूक्ष्म परीक्षण', icon: '💧', rule: 'सवेरे का पहला मध्य-धारा (Mid-stream) मूत्र नमूना स्टेराइल डिब्बी में एकत्र करें।' },
  ],
  ur: [
    { test: 'نہار منہ شوگر اور لپڈ پروفائل', icon: '🩸', rule: '10 تا 12 گھنٹے کا فاقہ لازمی ہے۔ صرف سادہ پانی پینے کی اجازت ہے۔ پچھلی رات چکنائی والی غذا سے پرہیز کریں۔' },
    { test: 'سی بی سی اور HbA1c ٹیسٹ', icon: '🧪', rule: 'نہار منہ ہونے کی ضرورت نہیں، دن کے کسی بھی وقت خون دیا جا سکتا ہے۔ خون دینے سے پہلے ایک گلاس پانی پی لیں۔' },
    { test: 'تھائرائیڈ پروفائل (TSH, T3/T4)', icon: '🔬', rule: 'صبح 7 تا 9 بجے روزانہ کی دوا کھانے سے پہلے خون کا نمونہ دیں (گولی نمونہ دینے کے بعد کھائیں)۔' },
    { test: 'جگر اور گردوں کا ٹیسٹ (LFT/KFT)', icon: '🧬', rule: '8 گھنٹے کا فاقہ بہتر ہے۔ ٹیسٹ سے 24 گھنٹے پہلے سخت ورزش سے گریز کریں۔' },
    { test: 'پیشاب کا تشخیصی معائنہ', icon: '💧', rule: 'صبح کا پہلا درمیانی دھار کا پیشاب فراہم کردہ جراثیم کش ڈبی میں جمع کریں۔' },
  ],
  pa: [
    { test: 'ਖਾਲੀ ਪੇਟ ਸ਼ੂਗਰ ਅਤੇ ਲਿਪਿਡ ਪ੍ਰੋਫਾਈਲ', icon: '🩸', rule: '10-12 ਘੰਟੇ ਖਾਲੀ ਪੇਟ ਰਹਿਣਾ ਜ਼ਰੂਰੀ ਹੈ। ਸਿਰਫ਼ ਸਾਦਾ ਪਾਣੀ ਪੀ ਸਕਦੇ ਹੋ। ਪਿਛਲੀ ਰਾਤ ਤਲੇ ਹੋਏ ਖਾਣੇ ਤੋਂ ਪਰਹੇਜ਼ ਕਰੋ।' },
    { test: 'ਸੀਬੀਸੀ (CBC) ਅਤੇ HbA1c ਟੈਸਟ', icon: '🧪', rule: 'ਖਾਲੀ ਪੇਟ ਰਹਿਣ ਦੀ ਲੋੜ ਨਹੀਂ, ਦਿਨ ਵੇਲੇ ਕਿਸੇ ਵੀ ਸਮੇਂ ਟੈਸਟ ਕਰਵਾਇਆ ਜਾ ਸਕਦਾ ਹੈ।' },
    { test: 'ਥਾਇਰਾਇਡ ਪ੍ਰੋਫਾਈਲ (TSH, T3/T4)', icon: '🔬', rule: 'ਸਵੇਰੇ 7 ਤੋਂ 9 ਵਜੇ ਦਵਾਈ ਖਾਣ ਤੋਂ ਪਹਿਲਾਂ ਖੂਨ ਦਿਓ (ਗੋਲੀ ਖੂਨ ਦੇਣ ਤੋਂ ਬਾਅਦ ਲਵੋ)।' },
    { test: 'ਜਿਗਰ ਅਤੇ ਗੁਰਦੇ ਦੇ ਟੈਸਟ (LFT/KFT)', icon: '🧬', rule: '8 ਘੰਟੇ ਦਾ ਵਰਤ ਰੱਖਣਾ ਬਿਹਤਰ ਹੈ। ਟੈਸਟ ਤੋਂ 24 ਘੰਟੇ ਪਹਿਲਾਂ ਭਾਰੀ ਕਸਰਤ ਨਾ ਕਰੋ।' },
    { test: 'ਪੇਸ਼ਾਬ ਦਾ ਮੁਆਇਨਾ', icon: '💧', rule: 'ਸਵੇਰ ਦਾ ਪਹਿਲਾ ਪੇਸ਼ਾਬ ਸਾਫ਼ ਡੱਬੀ ਵਿੱਚ ਇਕੱਠਾ ਕਰੋ।' },
  ],
};

const vitalsTableByLang = {
  en: [
    { metric: 'Blood Pressure (BP)', normal: '< 120 / 80', elevated: '120–139 / 80–89', dangerous: '≥ 140 / ≥ 90', note: 'Measured while seated and relaxed for 5 minutes' },
    { metric: 'Resting Heart Rate', normal: '60 – 100', elevated: '101 – 120', dangerous: '> 120 or < 50', note: 'Radial pulse at wrist or certified fingertip oximeter' },
    { metric: 'Fasting Blood Glucose', normal: '70 – 99', elevated: '100 – 125', dangerous: '≥ 126 (Diabetic)', note: 'After mandatory 8–10 hours overnight fasting' },
    { metric: 'Post-Prandial Glucose (2h)', normal: '< 140', elevated: '140 – 199', dangerous: '≥ 200', note: 'Measured exactly 2 hours after the start of a meal' },
    { metric: 'HbA1c (3-Month Average)', normal: '< 5.7%', elevated: '5.7% – 6.4%', dangerous: '≥ 6.5%', note: 'Reflects long-term glycemic management' },
    { metric: 'Blood Oxygen (SpO2)', normal: '95% – 100%', elevated: '91% – 94%', dangerous: '< 90% (Hypoxia)', note: 'Room air measurement using calibrated pulse oximeter' },
    { metric: 'Total Cholesterol', normal: '< 200', elevated: '200 – 239', dangerous: '≥ 240', note: 'Lipid profile screening; target LDL < 100 mg/dL' },
    { metric: 'Body Temperature', normal: '97.8° – 99.0°', elevated: '99.1° – 100.4°', dangerous: '> 102.0° F', note: 'Oral or digital armpit temperature reading' },
  ],
  hi: [
    { metric: 'रक्तचाप (Blood Pressure)', normal: '< 120 / 80', elevated: '120–139 / 80–89', dangerous: '≥ 140 / ≥ 90', note: '5 मिनट शांत बैठकर मापा गया रक्तचाप' },
    { metric: 'विश्राम नाड़ी दर (Pulse)', normal: '60 – 100', elevated: '101 – 120', dangerous: '> 120 या < 50', note: 'कलाई की नाड़ी या पल्स ऑक्सीमीटर द्वारा' },
    { metric: 'फास्टिंग ब्लड ग्लूकोज', normal: '70 – 99', elevated: '100 – 125', dangerous: '≥ 126 (मधुमेह)', note: '8-10 घंटे के रात भर के उपवास के बाद' },
    { metric: 'भोजनोपरांत ग्लूकोज (2 घंटे)', normal: '< 140', elevated: '140 – 199', dangerous: '≥ 200', note: 'भोजन शुरू करने के ठीक 2 घंटे बाद मापा गया' },
    { metric: 'HbA1c (3 माह का औसत)', normal: '< 5.7%', elevated: '5.7% – 6.4%', dangerous: '≥ 6.5%', note: 'दीर्घकालिक शुगर नियंत्रण को दर्शाता है' },
    { metric: 'रक्त ऑक्सीजन (SpO2)', normal: '95% – 100%', elevated: '91% – 94%', dangerous: '< 90% (हाइपोक्सिया)', note: 'सामान्य कमरे की हवा में ऑक्सीमीटर द्वारा' },
    { metric: 'कुल कोलेस्ट्रॉल', normal: '< 200', elevated: '200 – 239', dangerous: '≥ 240', note: 'लिपिड प्रोफाइल जांच; एलडीएल < 100 mg/dL लक्ष्य' },
    { metric: 'शरीर का तापमान', normal: '97.8° – 99.0°', elevated: '99.1° – 100.4°', dangerous: '> 102.0° F', note: 'डिजिटल थर्मामीटर द्वारा मौखिक तापमान' },
  ],
  ur: [
    { metric: 'بلڈ پریشر (Blood Pressure)', normal: '< 120 / 80', elevated: '120–139 / 80–89', dangerous: '≥ 140 / ≥ 90', note: '5 منٹ آرام سے بیٹھ کر کی گئی پیمائش' },
    { metric: 'نبض کی رفتار (Pulse Rate)', normal: '60 – 100', elevated: '101 – 120', dangerous: '> 120 یا < 50', note: 'کلائی کی نبض یا آکسی میٹر کے ذریعے' },
    { metric: 'نہار منہ شوگر (Fasting Sugar)', normal: '70 – 99', elevated: '100 – 125', dangerous: '≥ 126 (ذیابیطس)', note: 'رات بھر کے 8 تا 10 گھنٹے کے فاقے کے بعد' },
    { metric: 'کھانے کے 2 گھنٹے بعد شوگر', normal: '< 140', elevated: '140 – 199', dangerous: '≥ 200', note: 'کھانا شروع کرنے کے ٹھیک دو گھنٹے بعد' },
    { metric: 'HbA1c (تین ماہ کا اوسط)', normal: '< 5.7%', elevated: '5.7% – 6.4%', dangerous: '≥ 6.5%', note: 'طویل مدتی شوگر کنٹرول کی پیمائش' },
    { metric: 'خون میں آکسیجن (SpO2)', normal: '95% – 100%', elevated: '91% – 94%', dangerous: '< 90% (آکسیجن کمی)', note: 'کمرے کے درجہ حرارت پر آکسی میٹر سے' },
    { metric: 'ٹوٹل کولیسٹرول', normal: '< 200', elevated: '200 – 239', dangerous: '≥ 240', note: 'لپڈ پروفائل اسکریننگ؛ ہدف LDL < 100' },
    { metric: 'جسم کا درجہ حرارت', normal: '97.8° – 99.0°', elevated: '99.1° – 100.4°', dangerous: '> 102.0° F', note: 'ڈیجیٹਲ تھرمامیٹر سے درجہ حرارت' },
  ],
  pa: [
    { metric: 'ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ (Blood Pressure)', normal: '< 120 / 80', elevated: '120–139 / 80–89', dangerous: '≥ 140 / ≥ 90', note: '5 ਮਿੰਟ ਸ਼ਾਂਤ ਬੈਠ ਕੇ ਮਾਪਿਆ ਗਿਆ ਬੀਪੀ' },
    { metric: 'ਨਬਜ਼ ਦੀ ਗਤੀ (Pulse Rate)', normal: '60 – 100', elevated: '101 – 120', dangerous: '> 120 ਜਾਂ < 50', note: 'ਗੁੱਟ ਦੀ ਨਬਜ਼ ਜਾਂ ਆਕਸੀਮੀਟਰ ਦੁਆਰਾ' },
    { metric: 'ਖਾਲੀ ਪੇਟ ਸ਼ੂਗਰ (Fasting)', normal: '70 – 99', elevated: '100 – 125', dangerous: '≥ 126 (ਸ਼ੂਗਰ)', note: '8-10 ਘੰਟੇ ਖਾਲੀ ਪੇਟ ਰਹਿਣ ਤੋਂ ਬਾਅਦ' },
    { metric: 'ਖਾਣੇ ਤੋਂ 2 ਘੰਟੇ ਬਾਅਦ ਸ਼ੂਗਰ', normal: '< 140', elevated: '140 – 199', dangerous: '≥ 200', note: 'ਭੋਜਨ ਤੋਂ ਠੀਕ 2 ਘੰਟੇ ਬਾਅਦ ਦੀ ਜਾਂਚ' },
    { metric: 'HbA1c (3 ਮਹੀਨੇ ਦੀ ਔਸਤ)', normal: '< 5.7%', elevated: '5.7% – 6.4%', dangerous: '≥ 6.5%', note: 'ਲੰਬੇ ਸਮੇਂ ਦੇ ਸ਼ੂਗਰ ਕੰਟਰੋਲ ਦਾ ਸੂਚਕ' },
    { metric: 'ਖੂਨ ਵਿੱਚ ਆਕਸੀਜਨ (SpO2)', normal: '95% – 100%', elevated: '91% – 94%', dangerous: '< 90%', note: 'ਪਲਸ ਆਕਸੀਮੀਟਰ ਰਾਹੀਂ ਮਾਪਿਆ ਗਿਆ' },
    { metric: 'ਕੁੱਲ ਕੋਲੇਸਟ੍ਰੋਲ', normal: '< 200', elevated: '200 – 239', dangerous: '≥ 240', note: 'ਲਿਪਿਡ ਜਾਂਚ; ਟੀਚਾ LDL < 100' },
    { metric: 'ਸਰੀਰ ਦਾ ਤਾਪਮਾਨ', normal: '97.8° – 99.0°', elevated: '99.1° – 100.4°', dangerous: '> 102.0° F', note: 'ਡਿਜੀਟਲ ਥਰਮਾਮੀਟਰ ਰਾਹੀਂ' },
  ],
};

const schemesByLang = {
  en: [
    { icon: '🏥', title: 'Ayushman PM-JAY', desc: '₹5,00,000 cashless health coverage per family per year across 28,000+ empanelled hospitals.', badge: 'Toll-Free: 14555', url: 'https://pmjay.gov.in/', portal: 'pmjay.gov.in' },
    { icon: '📲', title: 'Scan & Share OPD', desc: 'Skip long hospital registration lines by scanning the OPD QR code on your phone for instant tokens.', badge: 'Paperless OPD Token', url: 'https://abdm.gov.in/scan-share', portal: 'abdm.gov.in' },
    { icon: '💊', title: 'PM Jan Aushadhi', desc: 'Access 1,800+ quality generic medicines at 50% to 90% cheaper prices across 10,000+ kendras.', badge: 'Affordable Generic Rx', url: 'https://janaushadhi.gov.in/', portal: 'janaushadhi.gov.in' },
    { icon: '🩺', title: 'e-Sanjeevani Tele-OPD', desc: 'India’s official free doctor tele-consultation service connecting patients directly to certified specialists.', badge: 'Free Video Consults', url: 'https://esanjeevani.mohfw.gov.in/', portal: 'esanjeevani.mohfw.gov.in' },
    { icon: '💉', title: 'U-WIN Immunization', desc: 'Universal digital tracking of maternal and childhood vaccine schedules nationwide under ABDM.', badge: 'Digital Vaccine Pass', url: 'https://uwin.mohfw.gov.in/', portal: 'uwin.mohfw.gov.in' },
    { icon: '🫁', title: 'Nikshay TB Scheme', desc: 'Free diagnostics, nutritional support of ₹500/month, and direct benefit transfer (DBT).', badge: 'Toll-Free: 1800-11-6666', url: 'https://www.nikshay.in/', portal: 'nikshay.in' },
  ],
  hi: [
    { icon: '🏥', title: 'आयुष्मान पीएम-जय (PM-JAY)', desc: '28,000+ सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 का कैशलेस स्वास्थ्य बीमा।', badge: 'टोल-फ्री: 14555', url: 'https://pmjay.gov.in/', portal: 'pmjay.gov.in' },
    { icon: '📲', title: 'स्कैन और शेयर ओपीडी', desc: 'अपने फोन पर ओपीडी क्यूआर कोड स्कैन करके अस्पताल की लंबी कतारों से बचें और तुरंत टोकन प्राप्त करें।', badge: 'पेपरलेस ओपीडी टोकन', url: 'https://abdm.gov.in/scan-share', portal: 'abdm.gov.in' },
    { icon: '💊', title: 'पीएम जन औषधि', desc: '10,000+ केंद्रों पर 50% से 90% सस्ती कीमतों पर 1,800+ गुणवत्तापूर्ण जेनेरिक दवाएं उपलब्ध।', badge: 'किफायती जेनेरिक दवाएं', url: 'https://janaushadhi.gov.in/', portal: 'janaushadhi.gov.in' },
    { icon: '🩺', title: 'ई-संजीवनी टेली-ओपीडी', desc: 'घर बैठे विशेषज्ञ सरकारी डॉक्टरों से मुफ्त वीडियो परामर्श प्राप्त करने की राष्ट्रीय सेवा।', badge: 'मुफ्त वीडियो परामर्श', url: 'https://esanjeevani.mohfw.gov.in/', portal: 'esanjeevani.mohfw.gov.in' },
    { icon: '💉', title: 'यू-विन (U-WIN) टीकाकरण', desc: 'ABDM के तहत देश भर में मातृ और बाल टीकाकरण कार्यक्रम की सार्वभौमिक डिजिटल ट्रैकिंग।', badge: 'डिजिटल वैक्सीन पास', url: 'https://uwin.mohfw.gov.in/', portal: 'uwin.mohfw.gov.in' },
    { icon: '🫁', title: 'निक्षय टीबी योजना', desc: 'टीबी मरीजों के लिए मुफ्त जांच, ₹500 प्रति माह पोषण सहायता और प्रत्यक्ष लाभ अंतरण (DBT)।', badge: 'टोल-फ्री: 1800-11-6666', url: 'https://www.nikshay.in/', portal: 'nikshay.in' },
  ],
  ur: [
    { icon: '🏥', title: 'آیوشمان پی ایم-جے (PM-JAY)', desc: '28,000 سے زائد ہسپتالوں میں فی خاندان سالانہ 5 لاکھ روپے تک کا کیش لیس علاج۔', badge: 'ٹول فری: 14555', url: 'https://pmjay.gov.in/', portal: 'pmjay.gov.in' },
    { icon: '📲', title: 'اسکین اینڈ شیئر او پی ڈی', desc: 'ہسپتال کی لمبی لائنوں سے بچنے کے لیے اپنے فون سے او پی ڈی کیو آر اسکین کریں اور فوری ٹوکن پائیں۔', badge: 'پیپر لیس ٹوکن', url: 'https://abdm.gov.in/scan-share', portal: 'abdm.gov.in' },
    { icon: '💊', title: 'پی ایم جن اوشدھی', desc: '10,000 کیندروں پر 50 تا 90 فیصد سستی قیمتوں پر 1,800 سے زائد معیاری جینیرک ادویات۔', badge: 'سستی جینیرک ادویات', url: 'https://janaushadhi.gov.in/', portal: 'janaushadhi.gov.in' },
    { icon: '🩺', title: 'ای-سنجیوانی ٹیلی او پی ڈی', desc: 'گھر بیٹھے ماہر سرکاری ڈاکٹروں سے مفت ویڈیو مشاورت حاصل کرنے کی قومی سہولت۔', badge: 'مفت ویڈیو مشاورت', url: 'https://esanjeevani.mohfw.gov.in/', portal: 'esanjeevani.mohfw.gov.in' },
    { icon: '💉', title: 'یو-ون (U-WIN) ٹیکہ کاری', desc: 'ملک بھر میں ماؤں اور بچوں کی ٹیکہ کاری کا مکمل ڈیجیٹل قومی ریکارڈ۔', badge: 'ڈیجیٹل ویکسین پاس', url: 'https://uwin.mohfw.gov.in/', portal: 'uwin.mohfw.gov.in' },
    { icon: '🫁', title: 'نکشیے ٹی بی اسکیم', desc: 'مفت معائنہ، ماہانہ 500 روپے غذائی امداد اور براہ راست مالی مدد (DBT)۔', badge: 'ٹول فری: 1800-11-6666', url: 'https://www.nikshay.in/', portal: 'nikshay.in' },
  ],
  pa: [
    { icon: '🏥', title: 'ਆਯੁਸ਼ਮਾਨ ਪੀਐੱਮ-ਜੇ (PM-JAY)', desc: '28,000+ ਹਸਪਤਾਲਾਂ ਵਿੱਚ ਪ੍ਰਤੀ ਪਰਿਵਾਰ ਪ੍ਰਤੀ ਸਾਲ ₹5,00,000 ਦਾ ਕੈਸ਼ਲੈੱਸ ਸਿਹਤ ਬੀਮਾ।', badge: 'ਟੋਲ-ਫ੍ਰੀ: 14555', url: 'https://pmjay.gov.in/', portal: 'pmjay.gov.in' },
    { icon: '📲', title: 'ਸਕੈਨ ਅਤੇ ਸ਼ੇਅਰ ਓਪੀਡੀ', desc: 'ਫ਼ੋਨ ਤੋਂ ਓਪੀਡੀ ਕਿਊਆਰ ਸਕੈਨ ਕਰਕੇ ਲੰਬੀਆਂ ਕਤਾਰਾਂ ਤੋਂ ਬਚੋ ਅਤੇ ਤੁਰੰਤ ਪਰਚੀ ਟੋਕਨ ਪ੍ਰਾਪਤ ਕਰੋ।', badge: 'ਕਾਗਜ਼ ਰਹਿਤ ਟੋਕਨ', url: 'https://abdm.gov.in/scan-share', portal: 'abdm.gov.in' },
    { icon: '💊', title: 'ਪੀਐੱਮ ਜਨ ਔਸ਼ਧੀ', desc: '10,000+ ਸਟੋਰਾਂ ਤੇ 50% ਤੋਂ 90% ਸਸਤੀਆਂ ਕੀਮਤਾਂ ਤੇ 1,800+ ਜੈਨੇਰਿਕ ਦਵਾਈਆਂ ਉਪਲਬਧ।', badge: 'ਕਿਫਾਇਤੀ ਜੈਨੇਰਿਕ ਦਵਾਈਆਂ', url: 'https://janaushadhi.gov.in/', portal: 'janaushadhi.gov.in' },
    { icon: '🩺', title: 'ਈ-ਸੰਜੀਵਨੀ ਟੈਲੀ-ਓਪੀਡੀ', desc: 'ਘਰ ਬੈਠੇ ਮਾਹਿਰ ਸਰਕਾਰੀ ਡਾਕਟਰਾਂ ਨਾਲ ਮੁਫ਼ਤ ਵੀਡੀਓ ਸਲਾਹ-ਮਸ਼ਵਰੇ ਦੀ ਰਾਸ਼ਟਰੀ ਸੇਵਾ।', badge: 'ਮੁਫ਼ਤ ਵੀਡੀਓ ਸਲਾਹ', url: 'https://esanjeevani.mohfw.gov.in/', portal: 'esanjeevani.mohfw.gov.in' },
    { icon: '💉', title: 'ਯੂ-ਵਿਨ (U-WIN) ਟੀਕਾਕਰਨ', desc: 'ਦੇਸ਼ ਭਰ ਵਿੱਚ ਮਾਵਾਂ ਅਤੇ ਬੱਚਿਆਂ ਦੇ ਟੀਕਾਕਰਨ ਦੀ ਡਿਜੀਟਲ ਰਾਸ਼ਟਰੀ ਟਰੈਕਿੰਗ।', badge: 'ਡਿਜੀਟਲ ਟੀਕਾ ਪਾਸ', url: 'https://uwin.mohfw.gov.in/', portal: 'uwin.mohfw.gov.in' },
    { icon: '🫁', title: 'ਨਿਕਸ਼ੈ ਟੀਬੀ ਯੋਜਨਾ', desc: 'ਮੁਫ਼ਤ ਜਾਂਚ, ₹500 ਪ੍ਰਤੀ ਮਹੀਨਾ ਪੋਸ਼ਣ ਸਹਾਇਤਾ ਅਤੇ ਸਿੱਧਾ ਬੈਂਕ ਲਾਭ (DBT)।', badge: 'ਟੋਲ-ਫ੍ਰੀ: 1800-11-6666', url: 'https://www.nikshay.in/', portal: 'nikshay.in' },
  ],
};

export default function HealthAwarenessHub({ lang = 'en' }) {
  const tHub = dict[lang]?.healthHub || dict.en.healthHub;
  const topics = topicsByLang[lang] || topicsByLang.en;
  const emergencyProtocols = emergencyProtocolsByLang[lang] || emergencyProtocolsByLang.en;
  const labPrepGuidelines = labPrepByLang[lang] || labPrepByLang.en;
  const vitalsTable = vitalsTableByLang[lang] || vitalsTableByLang.en;
  const schemes = schemesByLang[lang] || schemesByLang.en;

  const [activeTopic, setActiveTopic] = useState('cardio');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmiResult, setBmiResult] = useState(null);

  function calculateBmi(e) {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      const val = (w / (h * h)).toFixed(1);
      let cat = '';
      let tone = 'green';
      let advice = '';

      if (lang === 'hi') {
        if (val < 18.5) {
          cat = 'कम वजन (Underweight)';
          tone = 'amber';
          advice = 'पौष्टिक आहार के माध्यम से सुरक्षित रूप से स्वस्थ वजन बढ़ाएं।';
        } else if (val >= 18.5 && val <= 22.9) {
          cat = 'सामान्य / स्वस्थ सीमा (WHO दक्षिण एशियाई मानक)';
          tone = 'green';
          advice = 'उत्कृष्ट! संतुलित आहार और नियमित व्यायाम जारी रखें।';
        } else if (val >= 23.0 && val <= 27.4) {
          cat = 'अधिक वजन (Overweight / जोखिम)';
          tone = 'amber';
          advice = 'हृदय जोखिम बढ़ सकता है। दैनिक सैर और खानपान में फाइबर बढ़ाएं।';
        } else {
          cat = 'मोटापा (Obese / उच्च नैदानिक जोखिम)';
          tone = 'rose';
          advice = 'मधुमेह और उच्च रक्तचाप का गंभीर जोखिम। चिकित्सक से परामर्श लें।';
        }
      } else if (lang === 'ur') {
        if (val < 18.5) {
          cat = 'کم وزن (Underweight)';
          tone = 'amber';
          advice = 'غذائیت سے بھرپور غذا کے ذریعے محفوظ طریقے سے وزن بڑھائیں۔';
        } else if (val >= 18.5 && val <= 22.9) {
          cat = 'نارمل / صحت مند حد (جنوبی ایشیائی معیار)';
          tone = 'green';
          advice = 'بہترین! متوازن خوراک اور باقاعدہ ورزش جاری رکھیں۔';
        } else if (val >= 23.0 && val <= 27.4) {
          cat = 'زیادہ وزن (Overweight / خطرہ)';
          tone = 'amber';
          advice = 'دل کے امراض کا خطرہ۔ چہل قدمی اور فائبر والی غذائیں اپنائیں۔';
        } else {
          cat = 'موٹاپا (Obese / زیادہ خطرہ)';
          tone = 'rose';
          advice = 'شوگر اور بلڈ پریشر کا خطرہ۔ ڈاکٹر سے رجوع کریں۔';
        }
      } else if (lang === 'pa') {
        if (val < 18.5) {
          cat = 'ਘੱਟ ਭਾਰ (Underweight)';
          tone = 'amber';
          advice = 'ਪੌਸ਼ਟਿਕ ਖੁਰਾਕ ਨਾਲ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਭਾਰ ਵਧਾਓ।';
        } else if (val >= 18.5 && val <= 22.9) {
          cat = 'ਆਮ / ਸਿਹਤਮੰਦ ਸੀਮਾ (ਦੱਖਣੀ ਏਸ਼ੀਆਈ ਮਿਆਰ)';
          tone = 'green';
          advice = 'ਬਹੁਤ ਵਧੀਆ! ਸੰਤੁਲਿਤ ਖੁਰਾਕ ਅਤੇ ਰੋਜ਼ਾਨਾ ਕਸਰਤ ਜਾਰੀ ਰੱਖੋ।';
        } else if (val >= 23.0 && val <= 27.4) {
          cat = 'ਵੱਧ ਭਾਰ (Overweight / ਜੋਖਮ)';
          tone = 'amber';
          advice = 'ਦਿਲ ਦੀਆਂ ਬਿਮਾਰੀਆਂ ਦਾ ਖ਼ਤਰਾ। ਰੋਜ਼ਾਨਾ ਸੈਰ ਕਰੋ।';
        } else {
          cat = 'ਮੋਟਾਪਾ (Obese / ਉੱਚ ਜੋਖਮ)';
          tone = 'rose';
          advice = 'ਸ਼ੂਗਰ ਅਤੇ ਬੀਪੀ ਦਾ ਗੰਭੀਰ ਜੋਖਮ। ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਵੋ।';
        }
      } else {
        if (val < 18.5) {
          cat = 'Underweight';
          tone = 'amber';
          advice = 'Consult a nutritionist to safely build healthy muscle mass through nutrient-dense foods.';
        } else if (val >= 18.5 && val <= 22.9) {
          cat = 'Normal / Healthy Range (South Asian WHO Benchmark)';
          tone = 'green';
          advice = 'Excellent! Maintain balanced nutrition and 150 minutes of weekly cardiovascular exercise.';
        } else if (val >= 23.0 && val <= 27.4) {
          cat = 'Overweight / Increased Risk';
          tone = 'amber';
          advice = 'Moderate cardiovascular risk. Aim to trim 5–7% body weight through dietary fiber and brisk daily walks.';
        } else {
          cat = 'Obese / High Clinical Risk';
          tone = 'rose';
          advice = 'Significantly elevated risk of diabetes and hypertension. Please review your metrics with your ABHA-linked physician.';
        }
      }
      setBmiResult({ val, cat, tone, advice });
    }
  }

  const current = topics.find((t) => t.id === activeTopic) || topics[0];

  return (
    <div className="w-full space-y-24">
      {/* SECTION 1: WIDESCREEN DISEASE EDUCATION & WARNING SIGNS */}
      <section id="health-awareness" className="scroll-mt-24 w-full bg-slate-50 px-4 py-20 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="mx-auto w-full max-w-[1850px]">
          <Reveal>
            <div className="text-center max-w-4xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-1 text-xs font-bold text-teal-800 uppercase tracking-wider">
                {tHub.s1Badge}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
                {tHub.s1Title}
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                {tHub.s1Sub}
              </p>
            </div>
          </Reveal>

          {/* 4-COLUMN WIDESCREEN COMMAND CENTER */}
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            
            {/* COLUMN 1: LEFT END (3 Cols) — Topic Selector & National Health Survey Metrics */}
            <div className="lg:col-span-3 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 px-2 flex items-center justify-between">
                  <span>{tHub.categoriesTitle}</span>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-mono">{tHub.categoriesCount}</span>
                </div>
                <div className="space-y-1.5">
                  {topics.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setActiveTopic(t.id)}
                      className={`w-full flex items-center justify-between rounded-2xl p-3 text-left transition active:scale-95 ${
                        activeTopic === t.id
                          ? 'bg-teal-700 text-white shadow-md font-bold'
                          : 'text-slate-700 hover:bg-teal-50/70 font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span className="text-xl">{t.icon}</span>
                        <span className="text-xs sm:text-sm truncate">{t.title.split('&')[0].split('और')[0].split('ਅਤੇ')[0].trim()}</span>
                      </div>
                      <span className={`text-xs ${activeTopic === t.id ? 'text-white' : 'text-slate-400'}`}>
                        →
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* National Disease Stats Pill Card */}
              <div className="rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50/80 to-cyan-50/50 p-5 text-xs text-slate-700 space-y-2.5">
                <div className="font-bold text-teal-900 flex items-center gap-1.5 text-sm">
                  <span>📊</span> {tHub.nfhsTitle}
                </div>
                <div className="space-y-2 text-[11px] text-slate-600">
                  {tHub.nfhsItems.map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-white/80 border border-teal-100 shadow-xs">
                      <b className="text-teal-900 block">{item.bold}</b>
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>

              {/* Preventive Habit Checklist Pill */}
              <div className="rounded-3xl border border-slate-200 bg-white p-5 text-xs space-y-2">
                <div className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <span>🎯</span> {tHub.habitTitle}
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                  {tHub.habits.map((h, idx) => (
                    <div key={idx} className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-center">
                      <b className="text-teal-700 block text-xs">{h.bold}</b> {h.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMN 2: CENTER-LEFT (5 Cols) — Active Topic Deep-Dive */}
            <div className="lg:col-span-5">
              <Reveal key={current.id}>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                    <div className="flex items-center gap-3.5">
                      <span className="text-4xl">{current.icon}</span>
                      <div>
                        <h3 className="text-2xl font-black text-slate-900">{current.title}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">{current.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-teal-50 border border-teal-200 px-4 py-2.5 text-xs sm:text-sm font-semibold text-teal-900">
                    🎯 {current.target}
                  </div>

                  <div className="text-xs text-slate-500 font-medium italic">
                    {current.stat}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Warning Signs */}
                    <div className="rounded-2xl bg-rose-50/70 border border-rose-100 p-5">
                      <h4 className="font-bold text-rose-900 text-xs sm:text-sm flex items-center gap-2 mb-3">
                        <span>⚠️</span> {tHub.warningSignsTitle}
                      </h4>
                      <ul className="space-y-2.5">
                        {current.warningSigns.map((w, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-rose-950">
                            <span className="text-rose-500 font-bold shrink-0">•</span>
                            <span>{w}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Preventive Actions */}
                    <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-5">
                      <h4 className="font-bold text-emerald-900 text-xs sm:text-sm flex items-center gap-2 mb-3">
                        <span>🛡️</span> {tHub.preventionTitle}
                      </h4>
                      <ul className="space-y-2.5">
                        {current.prevention.map((p, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-emerald-950">
                            <span className="text-emerald-600 font-bold shrink-0">✔</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Emergency Tip */}
                  <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
                    <span className="text-lg shrink-0">💡</span>
                    <div>{current.emergencyTip}</div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* COLUMN 3: CENTER-RIGHT (2 Cols) — Life-Saving Emergency Protocols */}
            <div className="lg:col-span-2 space-y-3">
              <div className="rounded-3xl border border-rose-200 bg-rose-50/50 p-4 space-y-3">
                <div className="font-bold text-rose-950 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <span>🚨</span> {tHub.firstAidTitle}
                </div>
                <div className="space-y-2.5">
                  {emergencyProtocols.slice(0, 3).map((ep) => (
                    <div key={ep.name} className="p-3 rounded-2xl bg-white border border-rose-100 shadow-xs text-xs space-y-1">
                      <div className="flex items-center justify-between font-bold text-slate-900 text-[11px]">
                        <span className="flex items-center gap-1">{ep.icon} {ep.name}</span>
                      </div>
                      <p className="text-[10px] text-slate-600 leading-relaxed">{ep.action}</p>
                      <div className="text-[9px] font-mono font-bold text-rose-600 uppercase pt-0.5">
                        ⚡ {ep.badge}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Poison & Snakebite Quick Protocol */}
              <div className="rounded-3xl border border-slate-200 bg-white p-4 text-xs space-y-2">
                <div className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                  <span>🐍</span> {tHub.snakebiteTitle}
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {tHub.snakebiteDesc}
                </p>
              </div>
            </div>

            {/* COLUMN 4: RIGHT END (2 Cols) — Doctor Visit Checklist & Tele-Consult */}
            <div className="lg:col-span-2 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <span>📋</span> {tHub.checklistTitle}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {tHub.checklistSub}
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  {tHub.checklistItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-teal-600 font-bold">{idx + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Free Tele-Consultation Card */}
              <div className="rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 to-indigo-50/40 p-5 text-xs space-y-2.5">
                <div className="font-bold text-sky-900 text-sm flex items-center gap-1.5">
                  <span>🩺</span> {tHub.teleConsultTitle}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {tHub.teleConsultDesc}
                </p>
                <a
                  href="https://esanjeevani.mohfw.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-sky-700 hover:underline pt-1 text-xs"
                >
                  {tHub.teleConsultBtn}
                </a>
              </div>

              {/* Emergency Fast Dial Card */}
              <div className="rounded-3xl border border-teal-200 bg-teal-50/80 p-4 text-xs space-y-2">
                <div className="font-bold text-teal-950 flex items-center justify-between text-xs">
                  <span>📞 {tHub.nationalDialsTitle}</span>
                  <span className="text-emerald-700 font-mono">{tHub.tollFreeBadge}</span>
                </div>
                <div className="space-y-1 font-mono text-[11px] text-teal-900">
                  <div className="flex justify-between"><span>Emergency:</span> <b>112</b></div>
                  <div className="flex justify-between"><span>Ambulance:</span> <b>108</b></div>
                  <div className="flex justify-between"><span>Tele-MANAS:</span> <b>14416</b></div>
                  <div className="flex justify-between"><span>Health Help:</span> <b>104</b></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: WIDESCREEN CLINICAL VITALS & INTERACTIVE BMI CHECKER */}
      <section id="vitals-guide" className="scroll-mt-24 w-full bg-white px-4 py-16 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="mx-auto w-full max-w-[1850px]">
          <Reveal>
            <div className="text-center max-w-4xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-1 text-xs font-bold text-sky-800 uppercase tracking-wider">
                {tHub.s2Badge}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
                {tHub.s2Title}
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                {tHub.s2Sub}
              </p>
            </div>
          </Reveal>

          {/* 4-COLUMN FULL-WIDTH VITALS CANVAS */}
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            
            {/* COLUMN 1: LEFT END (3 Cols) — Blood Pressure Stages & Resting Pulse Benchmarks */}
            <div className="lg:col-span-3 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5 space-y-3">
                <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <span>🩸</span> {tHub.bpTitle}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {tHub.bpSub}
                </p>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                    <div className="font-bold">Normal: &lt; 120/80 mmHg</div>
                    <div className="text-[11px] text-emerald-700">Healthy cardiovascular function</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950">
                    <div className="font-bold">Elevated: 120–129 / &lt;80</div>
                    <div className="text-[11px] text-amber-700">Early pre-hypertensive trend</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-950">
                    <div className="font-bold">Stage 1: 130–139 / 80–89</div>
                    <div className="text-[11px] text-orange-700">Lifestyle interventions &amp; diet</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-950">
                    <div className="font-bold">Stage 2: ≥ 140 / ≥ 90</div>
                    <div className="text-[11px] text-rose-700">Prescription medication indicated</div>
                  </div>
                </div>
              </div>

              {/* Heart Rate Guide */}
              <div className="rounded-3xl border border-slate-200 bg-white p-5 text-xs text-slate-600 space-y-2">
                <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <span>💓</span> {tHub.pulseTitle}
                </div>
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-100"><b>{tHub.pulseAdult}</b></div>
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-100"><b>{tHub.pulseAthlete}</b></div>
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-rose-700"><b>{tHub.pulseTachy}</b></div>
              </div>
            </div>

            {/* COLUMN 2: CENTER (5 Cols) — Key Diagnostic Biomarkers Reference Table */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-200 overflow-hidden shadow-xl bg-white">
              <div className="border-b border-slate-100 bg-slate-50 px-6 py-4 flex items-center justify-between">
                <h3 className="font-bold text-slate-800 text-base">{tHub.biomarkersTitle}</h3>
                <span className="text-xs text-teal-700 font-semibold">{tHub.biomarkersUnits}</span>
              </div>
              <div className="scroll-thin overflow-x-auto">
                <table className="w-full min-w-[550px] text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5">Biomarker / Vital</th>
                      <th className="px-5 py-3.5 text-emerald-700">Normal</th>
                      <th className="px-5 py-3.5 text-amber-700">Elevated</th>
                      <th className="px-5 py-3.5 text-rose-700">Dangerous</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {vitalsTable.map((v) => (
                      <tr key={v.metric} className="hover:bg-slate-50/60 transition">
                        <td className="px-5 py-4 font-semibold text-slate-900">
                          <div>{v.metric}</div>
                          <div className="text-[11px] font-normal text-slate-400 mt-0.5">{v.note}</div>
                        </td>
                        <td className="px-5 py-4 font-medium text-emerald-700">{v.normal}</td>
                        <td className="px-5 py-4 font-medium text-amber-700">{v.elevated}</td>
                        <td className="px-5 py-4 font-medium text-rose-700">{v.dangerous}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* COLUMN 3: CENTER-RIGHT (2 Cols) — Interactive BMI Calculator */}
            <div className="lg:col-span-2 space-y-4">
              <div className="rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50/60 via-cyan-50/40 to-white p-5 shadow-xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">⚖️</span>
                  <h3 className="font-bold text-slate-900 text-base">{tHub.bmiTitle}</h3>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                  {tHub.bmiSub}
                </p>

                <form onSubmit={calculateBmi} className="space-y-3">
                  <div>
                    <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-600">
                      {tHub.weightLabel}
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="10"
                      max="300"
                      required
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="e.g. 68"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-600">
                      {tHub.heightLabel}
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="50"
                      max="250"
                      required
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="e.g. 172"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 py-2 text-xs font-bold text-white shadow hover:shadow-md active:scale-95 transition"
                  >
                    {tHub.calcBtn}
                  </button>
                </form>

                {bmiResult && (
                  <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm animate-fade-up">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-500 font-semibold uppercase">BMI</span>
                      <span className={`text-lg font-black ${bmiResult.tone === 'green' ? 'text-emerald-600' : bmiResult.tone === 'amber' ? 'text-amber-600' : 'text-rose-600'}`}>
                        {bmiResult.val}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] font-bold text-slate-800">
                      {bmiResult.cat}
                    </div>
                    <p className="mt-1 text-[10px] text-slate-600 leading-relaxed">
                      {bmiResult.advice}
                    </p>
                  </div>
                )}
              </div>

              {/* Water Intake Recommendation */}
              <div className="rounded-3xl border border-cyan-200 bg-cyan-50/50 p-4 text-xs text-cyan-950 space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-xs">
                  <span>💧</span> {tHub.hydrationTitle}
                </div>
                <p className="text-[10px] text-slate-600">
                  {tHub.hydrationDesc}
                </p>
              </div>
            </div>

            {/* COLUMN 4: RIGHT END (2 Cols) — Diagnostic Lab Prep Guidelines */}
            <div className="lg:col-span-2 space-y-3">
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
                <div className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center justify-between">
                  <span>🧪 {tHub.labPrepTitle}</span>
                  <span className="text-[10px] text-teal-600 font-bold">{tHub.labPrepSub}</span>
                </div>
                <div className="space-y-2">
                  {labPrepGuidelines.map((lp) => (
                    <div key={lp.test} className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                      <div className="font-bold text-slate-800 text-[11px] flex items-center gap-1">
                        <span>{lp.icon}</span> {lp.test}
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed">
                        {lp.rule}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upload to Locker Callout */}
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs space-y-2">
                <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                  <span>📁</span> {tHub.lockerTitle}
                </div>
                <p className="text-[10px] text-emerald-900 leading-relaxed">
                  {tHub.lockerDesc}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: WIDESCREEN NATIONAL HEALTH SCHEMES */}
      <section id="schemes" className="scroll-mt-24 w-full bg-gradient-to-br from-teal-950 via-slate-900 to-cyan-950 text-white px-4 py-20 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="mx-auto w-full max-w-[1850px]">
          <Reveal>
            <div className="text-center max-w-4xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 px-4 py-1 text-xs font-bold text-teal-300 border border-teal-500/30 uppercase tracking-wider">
                {tHub.s3Badge}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                {tHub.s3Title}
              </h2>
              <p className="mt-3 text-teal-100 text-sm sm:text-base leading-relaxed">
                {tHub.s3Sub}
              </p>
            </div>
          </Reveal>

          {/* 6 FULL-WIDTH SCHEMES ACROSS THE ENTIRE WIDESCREEN - CLICKABLE TO OFFICIAL GOVT PORTALS */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 2xl:grid-cols-6">
            {schemes.map((s) => (
              <a
                key={s.title}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`Open official ${s.title} government portal (${s.portal})`}
                className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-teal-400 hover:bg-white/10 hover:shadow-2xl hover:-translate-y-1.5 flex flex-col justify-between shadow-xl cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{s.icon}</span>
                    <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-white/10 group-hover:bg-teal-400 group-hover:text-teal-950 text-teal-300 transition-colors text-xs font-bold">
                      ↗
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-white group-hover:text-teal-200 transition-colors flex items-center gap-1.5">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-teal-300 font-semibold">{s.badge}</span>
                  <span className="text-[10px] text-slate-400 group-hover:text-teal-200 underline font-sans">
                    {s.portal} ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
