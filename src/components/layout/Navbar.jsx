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
  const { isAuthenticated, logout, user } = useContext(AuthContext); 
  const [showLang, setShowLang] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const isRtl = i18n.language === 'ar';

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng).then(() => setShowLang(false));
  };

  // قائمة اللينكات
  const navLinks = ["home", "care", "health", "shop", "videos", "about", "faq", "contact"];

  return (
    <header className="w-full pt-6 md:pt-10 px-4 md:px-10 lg:px-16 z-[100] shrink-0">
      <div className="max-w-[1800px] mx-auto w-full flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between relative">
        
        {/* القسم الأيسر: Logo */}
        <div className="flex items-center justify-between xl:justify-start w-full xl:w-1/4">
          <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => navigate('/')}>
            <img src={logoSub1} alt="Logo" className="w-[55px] md:w-[80px] xl:w-[95px] h-auto object-contain" />
            <span className="text-[22px] md:text-[30px] xl:text-[38px] font-Acme text-[#78a19b] font-black tracking-tight">PawPal</span>
          </div>

          {/* أيقونات الموبايل */}
          <div className="flex xl:hidden items-center gap-4 shrink-0">
             <ActionIcons 
                globeIcon={globeIcon} favIcon={favIcon} notifIcon={notifIcon} cartIcon={cartIcon} profileIcon={profileIcon}
                showLang={showLang} setShowLang={setShowLang} showProfileMenu={showProfileMenu} setShowProfileMenu={setShowProfileMenu}
                changeLanguage={changeLanguage} isAuthenticated={isAuthenticated} logout={logout} navigate={navigate} t={t}
                user={user} isRtl={isRtl}
             />
          </div>
        </div>

        {/* القسم الأوسط: Navigation Links */}
        <nav className="flex items-center justify-center flex-wrap gap-4 md:gap-7 xl:gap-9 w-full xl:w-2/4 order-3 xl:order-none">
          {navLinks.map((item) => (
            <button 
              key={item} 
              onClick={() => {
                if (item === 'home') navigate('/');
                else if (item === 'care') navigate('/care');
                // جوه مصفوفة navLinks في Navbar.jsx
                else if (item === 'shop') navigate('/market');
                else navigate(`/${item}`);
              }} 
              className="text-[16px] md:text-[19px] xl:text-[21px] text-[#363636] hover:text-[#78a19b] font-bold transition-all hover:scale-110 whitespace-nowrap px-1 bg-transparent border-none cursor-pointer"
            >
              {t(`nav.${item}`)}
            </button>
          ))}
        </nav>

        {/* القسم الأيمن: Desktop Action Icons */}
        <div className="hidden xl:flex items-center justify-end gap-6 md:gap-8 xl:w-1/4 shrink-0">
           <ActionIcons 
              globeIcon={globeIcon} favIcon={favIcon} notifIcon={notifIcon} cartIcon={cartIcon} profileIcon={profileIcon}
              showLang={showLang} setShowLang={setShowLang} showProfileMenu={showProfileMenu} setShowProfileMenu={setShowProfileMenu}
              changeLanguage={changeLanguage} isAuthenticated={isAuthenticated} logout={logout} navigate={navigate} t={t}
              user={user} isRtl={isRtl}
           />
        </div>
      </div>
    </header>
  );
};

const ActionIcons = ({ globeIcon, favIcon, notifIcon, cartIcon, profileIcon, showLang, setShowLang, showProfileMenu, setShowProfileMenu, changeLanguage, isAuthenticated, logout, navigate, t, user, isRtl }) => {
  const iconSize = "w-9 h-9 md:w-11 md:h-11"; 

  return (
    <>
      {/* Language */}
      <div className="relative flex items-center justify-center">
        <img 
          src={globeIcon} 
          alt="Lang" 
          className={`${iconSize} cursor-pointer transition-all hover:opacity-80`} 
          onClick={() => { setShowLang(!showLang); setShowProfileMenu(false); }} 
        />
        {showLang && (
          <div className={`absolute top-14 ${isRtl ? 'start-0' : 'end-0'} bg-white shadow-2xl border border-gray-100 rounded-xl p-2 w-40 z-[200]`}>
            <button onClick={() => changeLanguage('en')} className="block w-full p-3 hover:bg-gray-50 text-base font-bold text-start">English</button>
            <button onClick={() => changeLanguage('ar')} className="block w-full p-3 hover:bg-gray-50 text-base font-bold text-start font-Cairo">العربية</button>
          </div>
        )}
      </div>

      {/* Favorite Icon - تم التعديل هنا للربط */}
      <div className="flex items-center justify-center">
        <img 
          src={favIcon} 
          alt="Fav" 
          className={`${iconSize} cursor-pointer hover:scale-110 transition-transform active:scale-95`} 
          onClick={() => navigate('/favorites')} 
        />
      </div>

      <div className="flex items-center justify-center">
        <img src={notifIcon} alt="Notif" className={`${iconSize} cursor-pointer hover:scale-110 transition-transform`} />
      </div>

      <div className="flex items-center justify-center">
        <img src={cartIcon} alt="Cart" className={`${iconSize} cursor-pointer hover:scale-110 transition-transform`} />
      </div>
      
      {/* Profile Section */}
      <div className="relative flex items-center justify-center">
        {isAuthenticated ? (
          <div 
            className={`${iconSize} rounded-full border-2 border-[#78a19b] overflow-hidden cursor-pointer hover:ring-4 ring-[#78a19b]/20 transition-all`}
            onClick={() => { setShowProfileMenu(!showProfileMenu); setShowLang(false); }}
          >
            <img 
              src={user?.profileImageUrl || profileIcon} 
              alt="Profile" 
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = profileIcon; }} 
            />
          </div>
        ) : (
          <img 
            src={profileIcon} 
            alt="Profile" 
            className={`${iconSize} cursor-pointer hover:scale-110 transition-transform`} 
            onClick={() => { setShowProfileMenu(!showProfileMenu); setShowLang(false); }} 
          />
        )}

        {showProfileMenu && (
          <div className={`absolute top-14 ${isRtl ? 'start-0' : 'end-0'} bg-white shadow-2xl border border-gray-100 rounded-2xl py-4 w-64 z-[200]`}>
            {isAuthenticated ? (
              <>
                <div className="px-6 py-2 mb-2 border-b border-gray-50">
                  <p className="text-[10px] text-gray-400 uppercase font-black">{t('nav.welcome', 'Welcome')}</p>
                  <p className="text-md font-bold text-[#363636] truncate">{user?.userName || 'User'}</p>
                </div>
                <button onClick={() => {navigate('/profile'); setShowProfileMenu(false);}} className="w-full px-6 py-3 hover:bg-gray-50 font-bold text-start text-base">
                  {isRtl ? 'الملف الشخصي' : 'Profile'}
                </button>
                <button onClick={() => {logout(); setShowProfileMenu(false);}} className="w-full px-6 py-3 hover:bg-red-50 text-red-500 font-bold text-start text-base">
                  {isRtl ? 'تسجيل الخروج' : 'Log Out'}
                </button>
              </>
            ) : (
              <div className="flex flex-col">
                <button onClick={() => {navigate('/signin'); setShowProfileMenu(false);}} className="w-full px-6 py-3 hover:bg-gray-50 font-bold text-start">{t('sign_in', 'Sign In')}</button>
                <button onClick={() => {navigate('/signup'); setShowProfileMenu(false);}} className="w-full px-6 py-3 hover:bg-gray-50 text-[#78a19b] font-bold text-start">{t('sign_up', 'Sign Up')}</button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;