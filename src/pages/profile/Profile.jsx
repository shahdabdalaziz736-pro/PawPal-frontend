import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import { Plus, Edit3 } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Footer from "../../components/layout/Footer";

// Assets
import logoSub1 from "../../assets/images/Mask-group.jpg"; 
import pawLogo from "../../assets/images/logo.svg"; 

// Icons
import MailIcon from "../../assets/icons/mail.svg"; 
import MarkerIcon from "../../assets/icons/marker.svg";
import PhoneIcon from "../../assets/icons/phone.svg";

export default function Profile() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/users/profile")
      .then((res) => {
        setUserData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching profile", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[#5D6D6A] text-xl font-Poppins">
        {t('profile.loading', 'Loading...')}
      </div>
    );
  }

  return (
    <div className={`flex flex-col min-h-screen bg-white overflow-x-hidden ${isAr ? 'font-Cairo' : 'font-Poppins'}`} dir={isAr ? "rtl" : "ltr"}>
      
      <main className="flex-grow py-16 px-6">
        <div className="max-w-[1350px] mx-auto flex flex-col lg:flex-row gap-10 items-start justify-center">
          
          {/* كارت المعلومات الشخصية */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-[420px] bg-[#FCFCFC] rounded-[35px] shadow-[0px_10px_30px_rgba(0,0,0,0.05)] p-10 border border-gray-50 flex flex-col items-center h-auto"
          >
            <h2 className="text-[30px] font-bold text-[#1E1E1E] mb-10 text-center">
              {t('profile.personal_info', 'Personal Info')}
            </h2>

            <div className="relative mb-8">
              {/* تم إزالة border-dashed و border-[1.5px] من هنا */}
              <div className="w-32 h-32 rounded-full p-1 flex items-center justify-center">
                  <img
                    className="w-full h-full rounded-full object-cover shadow-sm"
                    alt="Profile"
                    src={userData?.profileImage || logoSub1} 
                  />
              </div>
            </div>

            <h3 className="text-[24px] font-semibold text-[#1E1E1E] mb-8">
              {userData?.userName || t('profile.no_name', 'No Name Set')}
            </h3>

            <div className="w-full space-y-6 px-4">
              <div className="flex items-center gap-4 text-[#5D6D6A]">
                <img src={MailIcon} alt="mail" className="w-5 h-5 opacity-80" />
                <span className="text-[16px] truncate">{userData?.email || "-"}</span>
              </div>
              <div className="flex items-center gap-4 text-[#5D6D6A]">
                <img src={PhoneIcon} alt="phone" className="w-5 h-5 opacity-80" />
                <span className="text-[16px]" dir="ltr">{userData?.phone || "-"}</span>
              </div>
              <div className="flex items-center gap-4 text-[#5D6D6A]">
                <img src={MarkerIcon} alt="marker" className="w-5 h-5 opacity-80" />
                <span className="text-[16px]">{userData?.address || "-"}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate("/edit-profile")}
              className="mt-10 w-full py-3.5 bg-[#434D4B] text-white text-[18px] font-medium rounded-2xl hover:bg-[#353d3b] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Edit3 size={18} /> {t('profile.edit_button', 'Edit Profile')}
            </button>
          </motion.div>

          {/* كارت الحيوانات */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 w-full bg-[#FCFCFC] rounded-[35px] shadow-[0px_10px_30px_rgba(0,0,0,0.05)] p-10 border border-gray-50 min-h-[600px]"
          >
            <div className="flex items-center justify-between mb-6 px-2">
              <div className="flex items-center gap-3">
                <h2 className="text-[32px] font-bold text-[#1E1E1E]">
                  {t('profile.my_pets', 'My Pets')}
                </h2>
                <img src={pawLogo} alt="Paw" className="w-10 h-10 opacity-90" />
              </div>

              <button 
                onClick={() => navigate("/add-pet")}
                className="bg-[#8FA7A3] text-white px-7 py-2.5 rounded-2xl text-[17px] font-medium flex items-center gap-2 hover:brightness-105 transition-all shadow-sm"
              >
                <Plus size={20} /> {t('profile.add_pet', 'Add a Pet')}
              </button>
            </div>

            <div className="w-full h-[1px] bg-gray-200 mb-10" />

            {userData?.pets && userData.pets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {userData.pets.map((pet) => (
                  <div key={pet.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-50 transition-all hover:shadow-md">
                    <img src={pet.imageUrl} className="w-full h-40 object-cover" alt={pet.name} />
                    <div className="p-5">
                      <p className="font-bold text-[20px] text-black">{pet.name}</p>
                      <p className="text-[15px] text-[#5D6D6A]">{pet.breed}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-[350px] flex items-center justify-center text-gray-400 text-lg italic text-center">
                 {t('profile.no_pets', 'You haven\'t added any pets yet.')}
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}