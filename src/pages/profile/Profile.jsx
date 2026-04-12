import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext"; 
import { Plus, Edit3, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Footer from "../../components/layout/Footer";
import { getUserPets, deletePet } from "../../services/api"; 
import PetCard from "../../components/sections/PetCard"; 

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
  const navigate = useNavigate();

  // سحب بيانات اليوزر من الـ Context
  const { user: userData, loadingUser: loading } = useContext(AuthContext);
  
  // State محلية لتخزين الحيوانات
  const [pets, setPets] = useState([]);
  const [loadingPets, setLoadingPets] = useState(false);

  // جلب الحيوانات من الباك إيند
  useEffect(() => {
    const fetchPets = async () => {
      if (!userData) return;

      try {
        setLoadingPets(true);
        const response = await getUserPets();
        setPets(response.data || []);
      } catch (error) {
        console.error("Error fetching pets:", error);
      } finally {
        setLoadingPets(false);
      }
    };

    fetchPets();
  }, [userData]); 

  // دالة المسح
  const handleDeletePet = async (petId) => {
    if (window.confirm(t('profile.confirm_delete', 'Are you sure you want to delete this pet?'))) {
      try {
        await deletePet(petId);
        // تحديث القائمة محلياً
        setPets(prevPets => prevPets.filter(pet => (pet.id || pet.petId) !== petId));
      } catch (error) {
        console.error("Delete error:", error);
        alert(t('profile.delete_failed', 'Failed to delete pet.'));
      }
    }
  };

  const getProfileImage = () => {
    if (userData?.profileImageUrl) {
      return `${userData.profileImageUrl}?t=${new Date().getTime()}`;
    }
    return logoSub1; 
  };

  if (loading && !userData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[#5D6D6A] text-xl font-Poppins">
        <Loader2 className="animate-spin mr-2" /> {t('profile.loading', 'Loading...')}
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
              <div className="w-40 h-40 rounded-full border-4 border-[#78a19b]/30 flex items-center justify-center overflow-hidden bg-gray-100 shadow-sm transition-transform hover:scale-105">
                  <img
                    className="w-full h-full object-cover" 
                    alt="Profile"
                    src={getProfileImage()} 
                    onError={(e) => { e.target.src = logoSub1; }} 
                  />
              </div>
            </div>

            <h3 className="text-[24px] font-semibold text-[#1E1E1E] mb-8">
              {userData?.userName || t('profile.no_name', 'No Name Set')}
            </h3>

            <div className="w-full space-y-6 px-4">
              <div className="flex items-center gap-4 text-[#5D6D6A]">
                <img src={MailIcon} alt="mail" className="w-5 h-5 opacity-80" />
                <span className="text-[16px] truncate" title={userData?.email}>
                  {userData?.email || "-"}
                </span>
              </div>
              <div className="flex items-center gap-4 text-[#5D6D6A]">
                <img src={PhoneIcon} alt="phone" className="w-5 h-5 opacity-80" />
                <span className="text-[16px]" dir="ltr">
                  {userData?.phone || t('profile.no_phone', 'No Phone')}
                </span>
              </div>
              <div className="flex items-center gap-4 text-[#5D6D6A]">
                <img src={MarkerIcon} alt="marker" className="w-5 h-5 opacity-80" />
                <span className="text-[16px]">
                  {userData?.address || t('profile.no_address', 'No Address')}
                </span>
              </div>
            </div>

            <button 
              onClick={() => navigate("/edit-profile")} 
              className="mt-10 w-full py-3.5 bg-[#434D4B] text-white text-[18px] font-medium rounded-2xl hover:bg-[#353d3b] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Edit3 size={18} /> {t('profile.edit_button', 'Edit Profile')}
            </button>
          </motion.div>

          {/* قسم الحيوانات الأليفة (My Pets) */}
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

            {loadingPets ? (
              <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-[#8FA7A3]" size={40} />
              </div>
            ) : (pets && pets.length > 0) ? (
              /* التعديل هنا: الـ Gap بقى 4 والـ Columns زادت لـ 4 لتقريب الكروت من بعضها */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {pets.map((pet) => (
                  <PetCard 
                    key={pet.id || pet.petId} 
                    pet={pet} 
                    onEdit={(id) => navigate(`/edit-pet/${id}`)}
                    onDelete={handleDeletePet}
                  />
                ))}
              </div>
            ) : (
              <div className="h-[350px] flex flex-col items-center justify-center text-gray-400 text-center bg-white/50 rounded-3xl border-2 border-dashed border-gray-100">
                  <p className="text-[20px] font-medium mb-2">{t('profile.no_pets_title', 'Your pet list is empty')}</p>
                  <p className="text-[16px] mb-6">{t('profile.no_pets_desc', 'Add your first pet to start tracking their care!')}</p>
                  <span className="text-5xl opacity-20 animate-bounce">🐾</span>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}