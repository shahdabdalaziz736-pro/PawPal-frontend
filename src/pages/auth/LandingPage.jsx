import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/layout/Navbar';
import Hero from '../../components/sections/Hero';
import CareFrame from '../../components/sections/CareFrame'; 
import HealthFrame from '../../components/sections/HealthFrame';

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
      
      {/* سكشن الكير - مربوط بالـ Navbar عن طريق الـ id */}
      <section id="care-section">
        <CareFrame />
      </section>
      
      {/* ✅ سكشن الهيلث - تم إضافة الـ id ليعمل السكرول من الناف بار */}
      <section id="health-section">
        <HealthFrame />
      </section>

    </div>
  );
};

export default LandingPage;