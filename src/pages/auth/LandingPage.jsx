import React from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '../../components/layout/Navbar';
import Hero from '../../components/sections/Hero';
import CareFrame from '../../components/sections/CareFrame'; 
import HealthFrame from '../../components/sections/HealthFrame';
import VideoFrame from '../../components/sections/VideoFrame'; 
import AboutFrame from '../../components/sections/AboutFrame';
import ProductShopFrame from '../../components/sections/ProductShopFrame';
import ContactFrame from '../../components/sections/ContactFrame';
import FaqFrame from '../../components/sections/FaqFrame';
import Footer from '../../components/layout/Footer';
const LandingPage = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <div 
      className={`w-full min-h-screen bg-[#fcfafa] flex flex-col overflow-x-hidden ${isRtl ? 'font-Cairo' : 'font-Poppins'}`} 
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <Navbar />
      
      {/* سكشن الهيرو */}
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

      <section id="ProductShop-section">
        <ProductShopFrame />
      </section>
  

      {/* سكشن عنّا (About Us) */}
      <section id="about-section">
        <AboutFrame />
      </section>
<section id="faq">
   <FaqFrame />
</section>
        <section id="contact" >
          <ContactFrame />
        </section>
<Footer/>
      
    </div>
  );
};

export default LandingPage;