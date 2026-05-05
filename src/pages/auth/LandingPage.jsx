import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/layout/Navbar';
import Hero from '../../components/sections/Hero';
import CareFrame from '../../components/sections/CareFrame'; 
import HealthFrame from '../../components/sections/HealthFrame';
import VideoFrame from '../../components/sections/VideoFrame'; // ✅ السطر ده كان ناقص وهو سبب الايرور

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
      
      {/* سكشن الكير */}
      <section id="care-section">
        <CareFrame />
      </section>
      
      {/* سكشن الهيلث */}
      <section id="health-section">
        <HealthFrame />
      </section>

      {/* سكشن الفيديوهات */}
      <section id="videos-section" className="min-h-screen w-full flex items-center bg-white">
        <VideoFrame />
      </section>

    </div>
  );
};

export default LandingPage;