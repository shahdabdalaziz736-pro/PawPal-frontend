import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enTrans from "./locales/en.json";
import arTrans from "./locales/ar.json";

i18n
  .use(LanguageDetector) 
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTrans },
      ar: { translation: arTrans }
    },
    fallbackLng: "en",
    detection: {
      // الترتيب اللي البرنامج بيدور بيه على اللغة
      order: ['localStorage', 'cookie', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage', 'cookie'] 
    },
    interpolation: { 
      escapeValue: false 
    }
  });

// --- إضافة تكة الـ Direction ---
// دي وظيفتها تخلي الـ <html> tag ياخد dir="rtl" أو dir="ltr" تلقائياً
i18n.on('languageChanged', (lng) => {
  const dir = lng === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dir = dir;
  document.documentElement.lang = lng;
  
  // اختياري: لو حابة تغيري الـ Font-Family للجسم كله بناءً على اللغة
  if (lng === 'ar') {
    document.body.classList.add('font-cairo'); // تأكدي إنك معرفة الفونت في Tailwind
    document.body.classList.remove('font-poppins');
  } else {
    document.body.classList.add('font-poppins');
    document.body.classList.remove('font-cairo');
  }
});

export default i18n;