import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/layout/Navbar';
import Hero from '../../components/sections/Hero';

const LandingPage = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <div 
      className={`w-full min-h-screen bg-[#fcfafa] flex flex-col overflow-x-hidden ${isRtl ? 'font-Cairo' : 'font-Poppins'}`} 
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <Navbar />
      <Hero />
    </div>
  );
};

export default LandingPage;