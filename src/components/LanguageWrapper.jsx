import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const LanguageWrapper = ({ children }) => {
  const { i18n } = useTranslation();

  useEffect(() => {
    // التأكد من وجود لغة ديفولت لو حصل مشكلة في التحميل
    const lang = i18n.language || "en";
    const dir = lang === "ar" ? "rtl" : "ltr";

    // 1. تحديث الخصائص الأساسية للـ HTML والـ Body
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    document.body.dir = dir;

    // 2. إدارة الـ Classes والاتجاهات
    // بنشيل القديم ونحط الجديد عشان Tailwind 4 يفهم الـ RTL
    document.body.classList.remove("rtl", "ltr");
    document.body.classList.add(dir);

    // 3. إدارة الخطوط (Font Management)
    // بنعتمد على الكلاسات اللي عرفناها في الـ config أو الـ CSS الأساسي
    if (lang === "ar") {
      document.body.classList.remove("font-poppins");
      document.body.classList.add("font-cairo");
    } else {
      document.body.classList.remove("font-cairo");
      document.body.classList.add("font-poppins");
    }

    // 4. تحديث الـ title بتاع المتصفح (اختياري بس احترافي)
    document.title = lang === "ar" ? "باو بال - رفيق أليفك" : "PawPal - Your Pet's Best Friend";

  }, [i18n.language]);

  return (
    // الـ key هنا بيخلي React تمسح الـ DOM القديم وتبني الجديد بالاتجاه الصح (RTL/LTR)
    <div key={i18n.language} className="min-h-screen flex flex-col transition-colors duration-300">
      {children}
    </div>
  );
};

export default LanguageWrapper;