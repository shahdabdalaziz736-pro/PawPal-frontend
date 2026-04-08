import React from "react";
import { useTranslation } from "react-i18next";
import logoSub from "../../assets/images/Logo-Sub-1.svg"; 
import pawPattern from "../../assets/images/footer-background.jpg"; 
import dogImage from "../../assets/images/footer-image.png"; 
import facebookIcon from "../../assets/icons/FacebookLogo.svg";
import instagramIcon from "../../assets/icons/InstagramLogo.svg";
import mailIcon from "../../assets/icons/mail.svg";
import phoneIcon from "../../assets/icons/phone.svg";

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  return (
    <footer 
      className="bg-[#B6A6D3] pt-16 pb-0 relative text-[#363636] 
                 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]"
    >
      {/* خلفية الكفوف */}
      <img 
        src={pawPattern} 
        alt="" 
        className="absolute inset-0 w-full h-full object-cover opacity-100 pointer-events-none z-0" 
      />

      <div className={`max-w-[1400px] mx-auto flex flex-col lg:flex-row justify-between items-center gap-12 relative z-10 px-6 md:px-16 ${isAr ? "lg:flex-row-reverse" : ""}`}>
        
        {/* العمود الأول */}
        <div className={`flex flex-col ${isAr ? "items-end text-right" : "items-start text-left"} max-w-sm`}>
          <img src={logoSub} alt="PawPal" className="w-[140px] mb-4 object-contain" />
          <p className="text-[17px] mb-6 leading-relaxed font-medium text-[#4A4A4A]">
            {t('footer.description', 'Welcome to PawPal. Everything your pet needs to live their best life.')}
          </p>
          <div className={`space-y-3 mb-6 flex flex-col ${isAr ? "items-end" : "items-start"}`}>
             <div className={`flex items-center gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
              <img src={mailIcon} alt="mail" className="w-5 h-5 opacity-80" />
              <span className="text-[16px] font-medium border-b border-[#363636]" dir="ltr">graduation8126@gmail.com</span>
            </div>
            <div className={`flex items-center gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
              <img src={phoneIcon} alt="phone" className="w-5 h-5 opacity-80" />
              <span className="text-[16px] font-medium border-b border-[#363636]" dir="ltr">+20 1021327912</span>
            </div>
          </div>
          <div className={`flex gap-5 ${isAr ? "flex-row-reverse" : ""}`}>
            <a href="#"><img src={instagramIcon} alt="instagram" className="w-7 h-7" /></a>
            <a href="#"><img src={facebookIcon} alt="facebook" className="w-7 h-7" /></a>
          </div>
        </div>

        {/* العمود الثاني - صورة الكلب (بدون أي إضافات) */}
        <div className="relative flex items-center justify-center">
          {/* تم إزالة جميع الـ divs الإضافية والبراويز والظلال والتدوير */}
          <div className="w-[300px] h-[350px] rounded-[40px] overflow-hidden">
            <img 
              src={dogImage} 
              className="w-full h-full object-cover" 
              alt="Happy Dog" 
            />
          </div>
        </div>

        {/* العمود الثالث */}
        <div className={`min-w-[250px] ${isAr ? "text-right" : "text-left"}`}>
          <h4 className="text-[24px] font-bold mb-8">{t('footer.quickLinks', 'Quick links')}</h4>
          <div className="grid grid-cols-2 gap-x-12 gap-y-4">
            {['home', 'videos', 'care', 'about', 'health', 'faq', 'shop', 'contact'].map((link) => (
              <a key={link} href={`/${link}`} className="text-[17px] font-semibold text-[#4A4A4A] hover:text-[#6750A4]">
                {t(`nav.${link}`, link)}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* حقوق النشر */}
      <div className="mt-16 pt-6 pb-10 border-t border-[#363636]/5 text-center text-[14px] font-medium opacity-50 relative z-10">
        © 2026 PawPal Project. All rights reserved.
      </div>
    </footer>
  );
}