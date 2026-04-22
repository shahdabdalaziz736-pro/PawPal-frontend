import React, { useEffect, useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Loader2, ImageIcon, Trash2 } from "lucide-react"; 
import { fetchProfile, updateUserProfile, uploadImage, removeImage } from "../../services/authService"; 
import { AuthContext } from "../../context/AuthContext";
import Footer from "../../components/layout/Footer";

import logoSub1 from "../../assets/images/Mask-group.jpg";
import PawLogo from "../../assets/images/logo.svg"; 

export default function EditProfile() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { refreshUserData, updateUserLocally } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [previewImage, setPreviewImage] = useState(logoSub1);
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phone: "", 
    address: "",
    profileImage: null, 
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchProfile();
        setFormData({
          userName: data.userName || "",
          email: data.email || "",
          phone: data.phone || "", 
          address: data.address || "",
          profileImage: null,
        });
        if (data.profileImageUrl) setPreviewImage(data.profileImageUrl);
      } catch (err) { 
        console.error("Error fetching profile:", err); 
      } finally { setLoading(false); }
    };
    loadData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert(isAr ? "حجم الصورة كبير جداً" : "Image size is too large");
        return;
      }
      setFormData({ ...formData, profileImage: file });
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setFormData({ ...formData, profileImage: "DELETE_IMAGE" }); 
    setPreviewImage(logoSub1); 
    if (fileInputRef.current) fileInputRef.current.value = ""; 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      if (formData.profileImage === "DELETE_IMAGE") {
        await removeImage();
        if (updateUserLocally) updateUserLocally({ profileImageUrl: null });
      } else if (formData.profileImage instanceof File) {
        const newImageUrl = await uploadImage(formData.profileImage);
        if (updateUserLocally) updateUserLocally({ profileImageUrl: newImageUrl });
      }

      const dataToSend = new FormData();
      dataToSend.append("userName", formData.userName);
      dataToSend.append("email", formData.email); 
      dataToSend.append("phone", formData.phone); 
      dataToSend.append("address", formData.address || ""); 

      await updateUserProfile(dataToSend);
      
      if (refreshUserData) await refreshUserData(); 
      
      navigate("/profile", { replace: true });

    } catch (err) {
      console.error("Update failed:", err);
      alert(isAr ? "حدث خطأ أثناء تحديث البيانات" : "Error updating profile");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center font-Poppins text-[#5D6D6A]">
      <Loader2 className="animate-spin mr-2" /> {t('profile.loading')}
    </div>
  );

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: isAr ? 'Cairo, sans-serif' : 'Poppins, sans-serif', overflowX: 'hidden' }} dir={isAr ? "rtl" : "ltr"}>
      <main style={{ flexGrow: 1, padding: '60px 0', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ backgroundColor: '#FCFAFA', width: '90%', maxWidth: '850px', borderRadius: '30px', boxShadow: '0px 10px 40px rgba(0,0,0,0.03)', padding: isAr ? '60px 40px' : '60px', border: '1px solid #F0F0F0', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '45px' }}>
            <h1 style={{ fontSize: '38px', fontWeight: '700', color: '#1E1E1E', margin: 0 }}>{t('profile.edit_button')}</h1>
            <img src={PawLogo} alt="Paw" style={{ width: '35px', height: '35px' }} />
          </div>
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '30px', marginBottom: '50px' }}>
              <div style={{ width: '150px', height: '150px', borderRadius: '50%', overflow: 'hidden', border: '4px solid white', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', flexShrink: 0 }}>
                <img 
                  src={previewImage} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  alt="Profile" 
                  onError={(e) => { e.target.src = logoSub1; }} 
                />
              </div>
              <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <button type="button" onClick={() => fileInputRef.current.click()} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#5D6D6A', fontSize: '16px', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '500' }}>
                  <ImageIcon size={20} /> {t('profile.change_photo')}
                </button>
                {previewImage !== logoSub1 && (
                  <button type="button" onClick={handleRemoveImage} style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#FF5F5F', fontSize: '15px', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '500' }}>
                    <Trash2 size={18} /> {isAr ? "مسح" : "Remove"}
                  </button>
                )}
              </div>
              <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleImageChange} />
            </div>

            <div className="space-y-6">
              <div className="flex flex-col gap-2">
                <label className="text-lg font-semibold text-[#434D4B]">{t('auth.name_label')}</label>
                <input name="userName" value={formData.userName} onChange={handleChange} required className="w-full p-4 rounded-xl border border-gray-200 outline-none" style={{ textAlign: isAr ? 'right' : 'left' }} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-lg font-semibold text-[#434D4B]">{t('auth.email_label')}</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange} required className="w-full p-4 rounded-xl border border-gray-200 outline-none" style={{ textAlign: isAr ? 'right' : 'left' }} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-lg font-semibold text-[#434D4B]">{t('auth.phone_label')}</label>
                <div style={{ display: 'flex', flexDirection: isAr ? 'row-reverse' : 'row', alignItems: 'center', backgroundColor: 'white', border: '1px solid #E0E0E0', borderRadius: '15px', padding: '0 20px' }}>
                  <span className="text-[#A1BE97] font-bold">+20</span>
                  <div className="w-px h-6 bg-gray-200 mx-4"></div>
                  <input name="phone" value={formData.phone} onChange={handleChange} maxLength={11} className="flex-1 py-4 border-none outline-none" style={{ textAlign: isAr ? 'right' : 'left' }} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-lg font-semibold text-[#434D4B]">{t('profile.address')}</label>
                <input name="address" value={formData.address} onChange={handleChange} className="w-full p-4 rounded-xl border border-gray-200 outline-none" style={{ textAlign: isAr ? 'right' : 'left' }} />
              </div>
            </div>

            <div className="flex gap-5 mt-12">
              <button type="button" onClick={() => navigate(-1)} style={{ flex: 1, padding: '18px', backgroundColor: '#CCCCCC', color: '#434D4B', fontWeight: '700', borderRadius: '15px', border: 'none', cursor: 'pointer', fontSize: '18px' }}>{t('common.cancel')}</button>
              <button type="submit" disabled={updating} style={{ flex: 1, padding: '18px', backgroundColor: '#434D4B', color: 'white', fontWeight: '700', borderRadius: '15px', border: 'none', cursor: 'pointer', fontSize: '18px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {updating ? <Loader2 className="animate-spin" size={24} /> : t('profile.update')}
              </button>
            </div>
          </form>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}