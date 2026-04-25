import React from 'react';
import { useTranslation } from 'react-i18next';
import heroImg from "../../assets/images/hero.png";
import pawIcon from "../../assets/images/logo.svg";

const Hero = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <main className="flex-1 flex flex-col lg:flex-row items-center w-full relative overflow-hidden min-h-[85vh]">
      
      {/* Content Area - يظهر يميناً في العربي بفضل dir الأصلي */}
      <div className="w-full lg:w-[55%] px-6 md:px-16 lg:px-24 py-12 lg:py-0 z-10">
        <div className="max-w-[800px] w-full">
          <div className="flex items-center gap-6 mb-8">
            <h1 className="text-[clamp(32px,5.5vw,65px)] font-bold text-[#363636] leading-[1.1] text-start">
              {t('hero.line1')} <br />
              {t('hero.line2')} <br />
              <span className="text-[#78a19b]">{t('hero.line3')}</span>
            </h1>
            {/* تكبير لوجو المخالب مع الحفاظ على مكانه */}
            <img 
              src={pawIcon} 
              alt="Paw" 
              className={`w-[110px] md:w-[clamp(110px,8vw,150px)] opacity-80 hidden sm:block object-contain ${isRtl ? '-rotate-12' : 'rotate-12'}`} 
            />
          </div>

          {/* زيادة عرض الزرار */}
          <button className="w-full sm:w-[550px] lg:w-[600px] h-[80px] bg-[#434D4B] text-white text-[24px] rounded-3xl font-bold shadow-xl hover:bg-[#353d3b] transition-all">
            {t('hero.learn_more')}
          </button>
        </div>
      </div>

      {/* Image Area - يظهر يساراً في العربي بفضل dir الأصلي */}
      <div className="w-full lg:w-[45%] flex relative mt-10 lg:mt-0 h-full justify-end">
        <div className={`absolute w-[45vw] h-[45vw] bg-[#b29ec7] rounded-full opacity-10 blur-[8vw] -z-10 
          ${isRtl ? 'left-[-15%]' : 'right-[-15%]'}`}></div>
        
        {/* تكبير صورة الهيرو بكتير (h-screen تقريباً) مع الحفاظ على مكانها */}
        <img
          src={heroImg}
          alt="Pets"
          className={`h-[clamp(65vh,95vh,115vh)] w-auto object-contain drop-shadow-2xl transition-all duration-500
            ${isRtl ? 'scale-x-[-1] lg:-ml-28' : 'lg:-mr-28'}`} 
          style={{ maxWidth: 'none' }} 
        />
      </div>
    </main>
  );
};

export default Hero;