import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next"; 
import { addPet, uploadPetImage, getUserPets, updatePet } from "../../services/api"; 
import { ChevronDown, Loader2, Trash2, ImageIcon } from "lucide-react"; 
import Footer from "../../components/layout/Footer";
import PawIconPath from "../../assets/images/logo.svg"; 

export const AddPet = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(isEditMode);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    type: "Dog",
    breed: "",
    gender: "Male",
    ageYears: "",
    ageMonths: "",
    weight: "",
    pottySchedule: "Every 2-3 hours",
    energyLevel: "Low",
    feedingSchedule: "Morning & Evening",
    medication: "None",
    sitterNotes: "",
    vetInfo: ""
  });

  useEffect(() => {
    if (isEditMode) {
      const fetchPetData = async () => {
        try {
          const response = await getUserPets(); 
          const pet = response.data.find(p => (p.id || p.petId).toString() === id);
          
          if (pet) {
            setFormData({
              name: pet.name || "",
              type: pet.petType || "Dog",
              breed: pet.breed || "",
              gender: pet.gender || "Male",
              ageYears: pet.ageYears || "",
              ageMonths: pet.ageMonths || "",
              weight: pet.weight || "",
              pottySchedule: pet.pottySchedule || "Every 2-3 hours",
              energyLevel: pet.energyLevel || "Low",
              feedingSchedule: pet.feedingSchedule || "Morning & Evening",
              medication: pet.medication || "None",
              sitterNotes: pet.notes || "",
              vetInfo: pet.veterinaryInfo || ""
            });
            if (pet.petImageUrl) {
                const fullUrl = pet.petImageUrl.startsWith('http') 
                    ? pet.petImageUrl 
                    : `http://localhost:8092/pawpal-uploads/pet-images/${pet.petImageUrl}`;
                setPreviewUrl(fullUrl);
            }
          }
        } catch (error) {
          console.error("Error fetching pet data:", error);
        } finally {
          setFetchingData(false);
        }
      };
      fetchPetData();
    }
  }, [id, isEditMode]);

  useEffect(() => {
    return () => {
      if (previewUrl && imageFile) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl, imageFile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert(t('addPet.image_size_error'));
        return;
      }
      if (previewUrl && imageFile) URL.revokeObjectURL(previewUrl);
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    if (previewUrl && imageFile) URL.revokeObjectURL(previewUrl);
    setImageFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    try {
      const petPayload = {
        name: formData.name,
        petType: formData.type, 
        breed: formData.breed,
        gender: formData.gender,
        ageYears: parseInt(formData.ageYears) || 0,
        ageMonths: parseInt(formData.ageMonths) || 0,
        weight: parseFloat(formData.weight) || 0,
        pottySchedule: formData.pottySchedule,
        energyLevel: formData.energyLevel,
        feedingSchedule: formData.feedingSchedule,
        medication: formData.medication,
        notes: formData.sitterNotes,
        veterinaryInfo: formData.vetInfo
      };

      let response;
      if (isEditMode) {
        response = await updatePet(id, petPayload);
      } else {
        response = await addPet(petPayload);
      }

      const savedPet = response.data;
      const targetId = savedPet.id || savedPet.petId || id;

      if (imageFile && targetId) {
        const imageFormData = new FormData();
        imageFormData.append("file", imageFile);
        await uploadPetImage(targetId, imageFormData);
      }

      navigate("/profile");
    } catch (error) {
      console.error("Error saving pet:", error);
      alert(t('addPet.save_error'));
    } finally {
      setLoading(false);
    }
  };

  if (fetchingData) {
    return (
      <div className={`min-h-screen flex items-center justify-center text-[#5D6D6A] font-['Poppins']`} dir={isRtl ? "rtl" : "ltr"}>
        <Loader2 className={`animate-spin ${isRtl ? 'ml-2' : 'mr-2'}`} /> {t('addPet.loading_data')}
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[#FCFAFA] flex flex-col font-['Poppins'] w-full overflow-x-hidden ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? "rtl" : "ltr"}>
      <main className="flex-grow py-10 px-4 flex flex-col items-center w-full">
        <form onSubmit={handleSubmit} className="w-full max-w-[930px] bg-white rounded-[35px] shadow-[0px_10px_30px_rgba(0,0,0,0.05)] p-6 md:p-12 space-y-8 border border-gray-50 box-border">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-[28px] md:text-[38px] font-bold text-[#1E1E1E] flex items-center gap-3">
              {isEditMode ? t('addPet.title_edit') : t('addPet.title_add')} 
              <img src={PawIconPath} alt="Paw Icon" className="w-12 h-12" />
            </h1>
            <p className="text-[#5D6D6A] text-base md:text-[17px] font-medium">
              {t('addPet.subtitle')}
            </p>
          </div>

          {/* Image Upload Area */}
          <div className="flex items-center gap-6">
            <div className="relative w-36 h-36 rounded-full bg-[#F5F5F5] flex items-center justify-center overflow-hidden border border-gray-100 shadow-inner">
              {previewUrl ? (
                <img src={previewUrl} className="w-full h-full object-cover" alt="Pet Preview" />
              ) : (
                <img src={PawIconPath} className="w-16 h-16 opacity-20" alt="Placeholder" />
              )}
            </div>
            <div className="flex flex-col gap-2 items-start">
              <button type="button" onClick={() => fileInputRef.current.click()} className="flex items-center gap-2 text-[#5D6D6A] text-[15px] font-semibold hover:text-[#B59ECC] transition-colors">
                <ImageIcon size={19} /> {t('addPet.upload_photo')}
              </button>
              {previewUrl && (
                <button type="button" onClick={handleRemoveImage} className="text-[#FF5F5F] font-semibold text-[14px] flex items-center gap-1 hover:text-red-600 transition-colors">
                  <Trash2 size={16} /> {t('addPet.remove_photo')}
                </button>
              )}
              <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
            </div>
          </div>

          {/* Pet Details Section */}
          <section className="space-y-6">
            <h2 className="text-[20px] font-bold text-[#1E1E1E] border-b border-gray-100 pb-2">{t('addPet.details_section')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.pet_type')}</label>
                <div className="relative">
                  <select name="type" value={formData.type} onChange={handleChange} className="w-full h-11 bg-white rounded-xl border border-[#CCCCCC] px-4 outline-none appearance-none focus:border-[#B59ECC] text-[15px]">
                    <option value="Dog">{t('addPet.dog')}</option>
                    <option value="Cat">{t('addPet.cat')}</option>
                  </select>
                  <ChevronDown className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-3 text-gray-400 pointer-events-none`} size={18} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.pet_name')}</label>
                <input name="name" required placeholder={t('addPet.name_placeholder')} value={formData.name} onChange={handleChange} className="h-11 bg-white rounded-xl border border-[#CCCCCC] px-4 outline-none focus:border-[#B59ECC] text-[15px]" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.gender')}</label>
                <div className="relative">
                  <select name="gender" value={formData.gender} onChange={handleChange} className="w-full h-11 bg-white rounded-xl border border-[#CCCCCC] px-4 outline-none appearance-none focus:border-[#B59ECC] text-[15px]">
                    <option value="Male">{t('addPet.male')}</option>
                    <option value="Female">{t('addPet.female')}</option>
                  </select>
                  <ChevronDown className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-3 text-gray-400 pointer-events-none`} size={18} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.weight')}</label>
                <input name="weight" type="number" step="0.1" placeholder="e.g. 10.5" value={formData.weight} onChange={handleChange} className="h-11 bg-white rounded-xl border border-[#CCCCCC] px-4 outline-none focus:border-[#B59ECC] text-[15px]" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.age')}</label>
                <div className="flex gap-2 w-full">
                  <input name="ageYears" type="number" placeholder={t('addPet.years')} value={formData.ageYears} onChange={handleChange} className="w-1/2 h-11 bg-white rounded-xl border border-[#CCCCCC] px-3 outline-none focus:border-[#B59ECC] text-[15px]" />
                  <input name="ageMonths" type="number" placeholder={t('addPet.months')} value={formData.ageMonths} onChange={handleChange} className="w-1/2 h-11 bg-white rounded-xl border border-[#CCCCCC] px-3 outline-none focus:border-[#B59ECC] text-[15px]" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.breed')}</label>
                <input name="breed" placeholder={t('addPet.breed_placeholder')} value={formData.breed} onChange={handleChange} className="h-11 bg-white rounded-xl border border-[#CCCCCC] px-4 outline-none focus:border-[#B59ECC] text-[15px]" />
              </div>
            </div>
          </section>

          {/* Care Info Section */}
          <section className="space-y-6">
            <h2 className="text-[20px] font-bold text-[#1E1E1E] border-b border-gray-100 pb-2">{t('addPet.care_section')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.potty_schedule')}</label>
                <div className="relative">
                  <select name="pottySchedule" value={formData.pottySchedule} onChange={handleChange} className="w-full h-11 bg-white rounded-xl border border-[#CCCCCC] px-4 outline-none appearance-none focus:border-[#B59ECC] text-[15px]">
                    <option value="Every 2-3 hours">{t('addPet.potty_2_3')}</option>
                    <option value="Every 4-6 hours">{t('addPet.potty_4_6')}</option>
                    <option value="3+ times a day">{t('addPet.potty_3_plus')}</option>
                  </select>
                  <ChevronDown className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-3 text-gray-400 pointer-events-none`} size={18} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.energy_level')}</label>
                <div className="relative">
                  <select name="energyLevel" value={formData.energyLevel} onChange={handleChange} className="w-full h-11 bg-white rounded-xl border border-[#CCCCCC] px-4 outline-none appearance-none focus:border-[#B59ECC] text-[15px]">
                    <option value="Low">{t('addPet.low')}</option>
                    <option value="Medium">{t('addPet.medium')}</option>
                    <option value="High">{t('addPet.high')}</option>
                  </select>
                  <ChevronDown className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-3 text-gray-400 pointer-events-none`} size={18} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.feeding_schedule')}</label>
                <div className="relative">
                  <select name="feedingSchedule" value={formData.feedingSchedule} onChange={handleChange} className="w-full h-11 bg-white rounded-xl border border-[#CCCCCC] px-4 outline-none appearance-none focus:border-[#B59ECC] text-[15px]">
                    <option value="Morning & Evening">{t('addPet.morning_evening')}</option>
                    <option value="Once a day">{t('addPet.once_day')}</option>
                    <option value="Custom">{t('addPet.custom')}</option>
                  </select>
                  <ChevronDown className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-3 text-gray-400 pointer-events-none`} size={18} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.medication')}</label>
                <div className="relative">
                  <select name="medication" value={formData.medication} onChange={handleChange} className="w-full h-11 bg-white rounded-xl border border-[#CCCCCC] px-4 outline-none appearance-none focus:border-[#B59ECC] text-[15px]">
                    <option value="None">{t('addPet.none')}</option>
                    <option value="Once daily">{t('addPet.once_daily')}</option>
                    <option value="Multiple times">{t('addPet.multiple_times')}</option>
                  </select>
                  <ChevronDown className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-3 text-gray-400 pointer-events-none`} size={18} />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-4">
              <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.sitter_notes')}</label>
              <textarea name="sitterNotes" rows="4" placeholder={t('addPet.sitter_notes_placeholder')} value={formData.sitterNotes} onChange={handleChange} className="w-full bg-white rounded-xl border border-[#CCCCCC] p-4 outline-none resize-none focus:border-[#B59ECC] text-[15px]" />
            </div>
          </section>

          {/* Health Info Section */}
          <section className="space-y-6">
            <h2 className="text-[20px] font-bold text-[#1E1E1E] border-b border-gray-100 pb-2">{t('addPet.health_section')}</h2>
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-bold text-[#1E1E1E]">{t('addPet.vet_info')}</label>
              <textarea name="vetInfo" rows="3" placeholder={t('addPet.vet_info_placeholder')} value={formData.vetInfo} onChange={handleChange} className="w-full bg-white rounded-xl border border-[#CCCCCC] p-4 outline-none resize-none focus:border-[#B59ECC] text-[15px]" />
            </div>
          </section>

          {/* Form Actions */}
          <div className="flex flex-col md:flex-row gap-4 pt-4 w-full">
            <button 
              type="button" 
              onClick={() => navigate(-1)} 
              className={`flex-1 h-13 bg-[#F0F0F0] text-[#434D4B] rounded-xl text-[15px] font-bold hover:bg-gray-200 transition-all shadow-sm ${isRtl ? 'order-2 md:order-1' : 'order-2'}`}
            >
              {t('common.cancel')}
            </button>
            <button 
              type="submit" 
              disabled={loading} 
              className={`flex-1 h-13 bg-[#434D4B] text-white rounded-xl text-[15px] font-bold hover:bg-[#353d3b] transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-70 ${isRtl ? 'order-1 md:order-2' : 'order-1'}`}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : (isEditMode ? t('addPet.save_changes') : t('addPet.save_pet'))}
            </button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
};