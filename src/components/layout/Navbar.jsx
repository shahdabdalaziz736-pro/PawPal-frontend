import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthContext } from "../../context/AuthContext";

// Assets
import logoSub1 from "../../assets/images/Logo-Sub-1.svg";
import globeIcon from "../../assets/icons/languages.svg";
import favIcon from "../../assets/icons/favourite.svg";
import notifIcon from "../../assets/icons/main-notifications.svg";
import cartIcon from "../../assets/icons/cart.svg";
import profileIcon from "../../assets/icons/profile.svg";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useContext(AuthContext);
  const [showLang, setShowLang] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const isRtl = i18n.language === 'ar';

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng).then(() => setShowLang(false));
  };

  const navLinks = ["home", "care", "health", "shop", "videos", "about", "faq", "contact"];

  return (
    <header className="w-full pt-6 md:pt-10 px-4 md:px-12 lg:px-24 z-[100] shrink-0">
      <div className="max-w-[1440px] mx-auto w-full flex flex-col gap-6 xl:gap-0 xl:flex-row xl:items-center xl:justify-between relative">
        
        {/* السطر العلوي: اللوجو والأيكونز (بيكونوا في سطر واحد في الموبايل والتابلت) */}
        <div className="flex items-center justify-between w-full xl:w-auto">
          {/* Logo Section */}
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => navigate('/')}>
            <img src={logoSub1} alt="Logo" className="w-[50px] md:w-[70px] xl:w-[85px] h-auto object-contain" />
            <span className="text-[20px] md:text-[26px] xl:text-[32px] font-Acme text-[#78a19b] font-bold">PawPal</span>
          </div>

          {/* Icons Area (Desktop Hidden, Mobile/Tablet Visible) */}
          <div className="flex xl:hidden items-center gap-3 md:gap-4 shrink-0">
             {/* هنسيب الأيكونز هنا عشان تبقى واضحة في الموبايل والتابلت فوق */}
             <ActionIcons 
                globeIcon={globeIcon} favIcon={favIcon} notifIcon={notifIcon} cartIcon={cartIcon} profileIcon={profileIcon}
                showLang={showLang} setShowLang={setShowLang} showProfileMenu={showProfileMenu} setShowProfileMenu={setShowProfileMenu}
                changeLanguage={changeLanguage} isAuthenticated={isAuthenticated} logout={logout} navigate={navigate} t={t}
             />
          </div>
        </div>

        {/* Links Section: بينزل تحت في التابلت والموبايل وبيرجع مكانه في الشاشات الكبيرة */}
        <nav className="flex items-center justify-center flex-wrap gap-4 md:gap-6 xl:gap-10 w-full xl:w-auto order-3 xl:order-none">
          {navLinks.map((item) => (
            <a key={item} href="#" className="text-[15px] md:text-[17px] xl:text-[19px] text-[#363636] hover:text-[#78a19b] font-medium no-underline transition-colors whitespace-nowrap">
              {t(`nav.${item}`)}
            </a>
          ))}
        </nav>

        {/* Icons Area (Desktop Visible only) */}
        <div className="hidden xl:flex items-center gap-5 shrink-0">
           <ActionIcons 
              globeIcon={globeIcon} favIcon={favIcon} notifIcon={notifIcon} cartIcon={cartIcon} profileIcon={profileIcon}
              showLang={showLang} setShowLang={setShowLang} showProfileMenu={showProfileMenu} setShowProfileMenu={setShowProfileMenu}
              changeLanguage={changeLanguage} isAuthenticated={isAuthenticated} logout={logout} navigate={navigate} t={t}
           />
        </div>
      </div>
    </header>
  );
};

// Component صغير عشان مكررش كود الأيكونز مرتين
const ActionIcons = ({ globeIcon, favIcon, notifIcon, cartIcon, profileIcon, showLang, setShowLang, showProfileMenu, setShowProfileMenu, changeLanguage, isAuthenticated, logout, navigate, t }) => (
  <>
    <div className="relative">
      <img src={globeIcon} alt="Lang" className="w-7 h-7 md:w-9 md:h-9 cursor-pointer" onClick={() => { setShowLang(!showLang); setShowProfileMenu(false); }} />
      {showLang && (
        <div className="absolute top-12 start-0 bg-white shadow-2xl border border-gray-100 rounded-xl p-2 w-36 z-[200]">
          <button onClick={() => changeLanguage('en')} className="block w-full p-2 hover:bg-gray-50 text-sm text-start font-medium">English</button>
          <button onClick={() => changeLanguage('ar')} className="block w-full p-2 hover:bg-gray-100 text-sm text-start font-Cairo font-medium">العربية</button>
        </div>
      )}
    </div>
    <img src={favIcon} alt="Fav" className="w-7 h-7 md:w-9 md:h-9 cursor-pointer" />
    <img src={notifIcon} alt="Notif" className="w-7 h-7 md:w-9 md:h-9 cursor-pointer" />
    <img src={cartIcon} alt="Cart" className="w-7 h-7 md:w-9 md:h-9 cursor-pointer" />
    <div className="relative">
      <img src={profileIcon} alt="Profile" className="w-7 h-7 md:w-9 md:h-9 cursor-pointer hover:opacity-80" onClick={() => { setShowProfileMenu(!showProfileMenu); setShowLang(false); }} />
      {showProfileMenu && (
        <div className="absolute top-12 start-0 bg-white shadow-2xl border border-gray-100 rounded-2xl py-4 w-56 z-[200]">
          {isAuthenticated ? (
            <>
              <button onClick={() => {navigate('/profile'); setShowProfileMenu(false);}} className="w-full px-6 py-3 hover:bg-gray-50 font-semibold text-start text-base">Profile</button>
              <button onClick={() => {logout(); setShowProfileMenu(false);}} className="w-full px-6 py-3 hover:bg-red-50 text-red-500 font-semibold text-start text-base border-t border-gray-50">Log Out</button>
            </>
          ) : (
            <>
              <button onClick={() => {navigate('/signin'); setShowProfileMenu(false);}} className="w-full px-6 py-3 hover:bg-gray-50 font-semibold text-start text-base">{t('sign_in')}</button>
              <button onClick={() => {navigate('/signup'); setShowProfileMenu(false);}} className="w-full px-6 py-3 hover:bg-gray-50 text-[#78a19b] font-semibold text-start text-base">{t('sign_up')}</button>
            </>
          )}
        </div>
      )}
    </div>
  </>
);

export default Navbar;