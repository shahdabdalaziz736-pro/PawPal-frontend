import React, { useEffect, useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthContext } from "../../context/AuthContext";

// Assets
import logoSub1 from "../../assets/images/Logo-Sub-1.svg";
import favIcon from "../../assets/icons/favourite.svg";
import cartIcon from "../../assets/icons/cart.svg";
import profileIcon from "../../assets/icons/profile.svg";

const Navbar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, logout, user } = useContext(AuthContext);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // مراقبة السكرول لتغيير شكل الناف بار
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 150); 
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ["home", "care", "health", "shop", "videos", "about", "faq", "contact"];

  const handleNavClick = (item) => {
    // 1. التعامل مع Home
    if (item === 'home') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
      }
    } 
    // 2. التعامل مع Shop والسكشنز الداخلية في الـ Landing Page
    else if (['care', 'health', 'videos', 'about', 'shop'].includes(item)) {
      // تحديد الـ ID بناءً على السكشن (لو shop هيروح لـ ProductShop-section)
      const sectionId = item === 'shop' ? 'ProductShop-section' : `${item}-section`;
      
      if (location.pathname === '/') {
        const element = document.getElementById(sectionId);
        if (element) {
          const offset = 80; 
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
        }
      } else {
        // لو في صفحة تانية، ارجع للرئيسية وبعدين انزل للسكشن
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(sectionId);
          if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
          }
        }, 150);
      }
    } 
    // 3. باقي الصفحات المستقلة
    else {
      navigate(`/${item}`);
    }
  };

  return (
    <>
      {/* 1. الناف بار الأساسي (العلوي) */}
      <header className={`w-full pt-4 md:pt-8 px-4 md:px-8 lg:px-12 z-[100] transition-opacity duration-500 ${isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between relative">
          
          {/* Logo */}
          <div className="flex items-center justify-between xl:justify-start w-full xl:w-auto shrink-0">
            <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => navigate('/')}>
              <img src={logoSub1} alt="Logo" className="w-[45px] md:w-[65px] xl:w-[80px] h-auto object-contain" />
              <span className="text-[20px] md:text-[28px] xl:text-[34px] font-Acme text-[#78a19b] font-black tracking-tight">PawPal</span>
            </div>
            <div className="xl:hidden">
              <ActionIcons favIcon={favIcon} cartIcon={cartIcon} profileIcon={profileIcon} showProfileMenu={showProfileMenu} setShowProfileMenu={setShowProfileMenu} isAuthenticated={isAuthenticated} logout={logout} navigate={navigate} t={t} user={user} />
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center justify-center flex-wrap gap-x-4 gap-y-2 md:gap-x-6 xl:gap-x-8 w-full order-3 xl:order-none py-2">
            {navLinks.map((item) => (
              <button 
                key={item} 
                onClick={() => handleNavClick(item)} 
                className="text-[14px] md:text-[17px] xl:text-[19px] text-[#363636] hover:text-[#78a19b] font-bold transition-all hover:scale-110 px-1 bg-transparent border-none cursor-pointer capitalize"
              >
                {t(`nav.${item}`, item)}
              </button>
            ))}
          </nav>

          {/* Desktop Action Icons */}
          <div className="hidden xl:flex items-center justify-end gap-5 xl:w-auto shrink-0">
             <ActionIcons favIcon={favIcon} cartIcon={cartIcon} profileIcon={profileIcon} showProfileMenu={showProfileMenu} setShowProfileMenu={setShowProfileMenu} isAuthenticated={isAuthenticated} logout={logout} navigate={navigate} t={t} user={user} />
          </div>
        </div>
      </header>

      {/* 2. الناف بار العائم (الكبسولة) */}
      <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-[1000] transition-all duration-500 ease-in-out ${isScrolled ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'}`}>
        <nav className="bg-white/80 backdrop-blur-lg border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)] rounded-full px-6 py-3 flex items-center gap-6">
          {navLinks.map((item) => (
            <button 
              key={item} 
              onClick={() => handleNavClick(item)} 
              className="text-[13px] md:text-[15px] text-[#363636] hover:text-[#78a19b] font-black transition-all hover:scale-110 whitespace-nowrap capitalize"
            >
              {t(`nav.${item}`, item)}
            </button>
          ))}
          <div className="w-[1px] h-4 bg-gray-300 mx-2 shadow-sm"></div>
          <div className="flex gap-3">
             <img src={favIcon} className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" onClick={() => navigate('/favorites')} alt="fav" />
             <img src={cartIcon} className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" onClick={() => navigate('/check')} alt="cart" />
          </div>
        </nav>
      </div>
    </>
  );
};

const ActionIcons = ({ favIcon, cartIcon, profileIcon, showProfileMenu, setShowProfileMenu, isAuthenticated, logout, navigate, t, user }) => {
  const iconSize = "w-8 h-8 md:w-10 md:h-10"; 
  const isRtl = document.dir === 'rtl';

  return (
    <div className="flex items-center gap-2 md:gap-4">
      <img src={favIcon} alt="Fav" className={`${iconSize} cursor-pointer hover:scale-110 transition-transform`} onClick={() => navigate('/favorites')} />
      <img src={cartIcon} alt="Cart" className={`${iconSize} cursor-pointer hover:scale-110 transition-transform`} onClick={() => navigate('/check')} />
      
      <div className="relative flex items-center justify-center">
        {isAuthenticated ? (
          <div className={`${iconSize} rounded-full border-2 border-[#78a19b] overflow-hidden cursor-pointer hover:ring-4 ring-[#78a19b]/20 transition-all`} onClick={() => setShowProfileMenu(!showProfileMenu)}>
            <img src={user?.profileImageUrl || profileIcon} alt="Profile" className="w-full h-full object-cover" onError={(e) => { e.target.src = profileIcon; }} />
          </div>
        ) : (
          <img src={profileIcon} alt="Profile" className={`${iconSize} cursor-pointer hover:scale-110 transition-transform`} onClick={() => setShowProfileMenu(!showProfileMenu)} />
        )}

        {showProfileMenu && (
          <div className={`absolute top-12 ${isRtl ? 'left-0' : 'right-0'} bg-white shadow-2xl border border-gray-100 rounded-2xl py-3 w-48 md:w-56 z-[200]`}>
            {isAuthenticated ? (
              <>
                <div className="px-5 py-2 mb-2 border-b border-gray-50">
                  <p className="text-[10px] text-gray-400 uppercase font-black">{t('nav.welcome', 'Welcome')}</p>
                  <p className="text-sm font-bold text-[#363636] truncate">{user?.userName || 'User'}</p>
                </div>
                <button onClick={() => {navigate('/profile'); setShowProfileMenu(false);}} className="w-full px-5 py-2.5 hover:bg-gray-50 font-bold text-start text-sm">{t('nav.profile', 'Profile')}</button>
                <button onClick={() => {logout(); setShowProfileMenu(false);}} className="w-full px-5 py-2.5 hover:bg-red-50 text-red-500 font-bold text-start text-sm">{t('nav.logout', 'Log Out')}</button>
              </>
            ) : (
              <div className="flex flex-col">
                <button onClick={() => {navigate('/signin'); setShowProfileMenu(false);}} className="w-full px-5 py-2.5 hover:bg-gray-50 font-bold text-start text-sm">{t('nav.sign_in', 'Sign In')}</button>
                <button onClick={() => {navigate('/signup'); setShowProfileMenu(false);}} className="w-full px-5 py-2.5 hover:bg-gray-50 text-[#78a19b] font-bold text-start text-sm">{t('nav.sign_up', 'Sign Up')}</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;