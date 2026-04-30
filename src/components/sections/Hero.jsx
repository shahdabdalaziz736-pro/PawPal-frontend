import React from 'react';
import { useTranslation } from 'react-i18next';
import heroImg from "../../assets/images/hero.png";
import pawIcon from "../../assets/images/logo.svg";

const Hero = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <main className="flex-1 flex flex-col lg:flex-row items-center w-full relative overflow-hidden min-h-[80vh] lg:min-h-screen">
      
      {/* Content Area */}
      <div className="w-full lg:w-[55%] px-6 md:px-12 lg:px-20 py-10 lg:py-0 z-10">
        <div className="max-w-[750px] w-full mx-auto lg:mx-0">
          <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-10">
            <h1 className="text-[clamp(28px,4.8vw,60px)] font-bold text-[#363636] leading-[1.15] text-start">
              {t('hero.line1')} <br />
              {t('hero.line2')} <br />
              <span className="text-[#78a19b]">{t('hero.line3')}</span>
            </h1>
            <img 
              src={pawIcon} 
              alt="Paw" 
              className={`w-[80px] md:w-[clamp(90px,7vw,140px)] opacity-80 hidden sm:block object-contain transition-transform ${isRtl ? '-rotate-12' : 'rotate-12'}`} 
            />
          </div>

          {/* Button: Flexible width with max-limit */}
          <button className="w-full md:max-w-[480px] lg:max-w-[550px] h-[65px] md:h-[80px] bg-[#434D4B] text-white text-[18px] md:text-[24px] rounded-2xl md:rounded-3xl font-bold shadow-xl hover:bg-[#353d3b] transition-all transform hover:scale-[1.01] active:scale-95">
            {t('hero.learn_more')}
          </button>
        </div>
      </div>

      {/* Image Area */}
      <div className="w-full lg:w-[45%] flex relative mt-6 lg:mt-0 h-full justify-center lg:justify-end">
        {/* Decorative Background Blur */}
        <div className={`absolute w-[45vw] h-[45vw] bg-[#b29ec7] rounded-full opacity-10 blur-[8vw] -z-10 
          ${isRtl ? 'left-[-10%]' : 'right-[-10%]'}`}></div>
        
        {/* Hero Image: Adjusted for smaller laptops */}
        <img
          src={heroImg}
          alt="Pets"
          className={`h-[45vh] md:h-[65vh] lg:h-[88vh] w-auto object-contain drop-shadow-2xl transition-all duration-500
            ${isRtl ? 'scale-x-[-1] lg:-ml-24' : 'lg:-mr-24'}`} 
          style={{ maxWidth: '100%' }} 
        />
      </div>
    </main>
  );
};

export default Hero;