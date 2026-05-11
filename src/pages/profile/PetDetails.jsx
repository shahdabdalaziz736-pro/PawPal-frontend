import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPetById } from "../../services/api";
import {
  Loader2,
  ArrowLeft,
  Calendar,
  Weight,
  Dog,
  HeartPulse,
  Info,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import Footer from "../../components/layout/Footer";

// استيراد صورة الـ Placeholder
import PawIconPath from "../../assets/images/logo.svg";

export default function PetDetails() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  const navigate = useNavigate();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPetData = async () => {
      try {
        setLoading(true);
        const response = await getPetById(id);
        setPet(response.data?.data || response.data);
      } catch (error) {
        console.error("Error fetching pet details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPetData();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-[#5D6D6A]">
        <Loader2 className="animate-spin mr-2" />{" "}
        {t("common.loading", "Loading...")}
      </div>
    );

  if (!pet)
    return <div className="text-center py-20 text-gray-500">Pet not found</div>;

  const getPetImageUrl = () => {
    const imgPath = pet.petImageUrl;
    if (imgPath) {
      if (imgPath.startsWith("http")) return imgPath;
      return `http://localhost:8092/pawpal-uploads/pet-images/${imgPath}`;
    }
    return null;
  };

  const cardStyle =
    "bg-white rounded-[35px] shadow-[0px_10px_30px_rgba(0,0,0,0.03)] p-8 md:p-10 border border-gray-50";

  return (
    <div
      className={`min-h-screen bg-[#FCFAFA] overflow-x-hidden ${isRtl ? "font-Cairo" : "font-Poppins"}`}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <main className="max-w-[930px] mx-auto py-12 px-4 md:px-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#5D6D6A] mb-8 hover:text-[#B59ECC] transition-colors font-medium text-[15px]"
        >
          <ArrowLeft size={19} className={isRtl ? "rotate-180" : ""} />
          {t("common.back", "Back to Profile")}
        </button>

        <div className="space-y-10">
          {/* كارت الصورة والبيانات الأساسية */}
          <div
            className={`${cardStyle} flex flex-col md:flex-row items-center gap-10`}
          >
            <div className="relative w-48 h-48 rounded-full bg-[#F5F5F5] flex items-center justify-center overflow-hidden border-4 border-white shadow-lg flex-shrink-0">
              {getPetImageUrl() ? (
                <img
                  src={getPetImageUrl()}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = PawIconPath;
                    e.target.classList.add("opacity-15", "grayscale", "p-10");
                  }}
                />
              ) : (
                <img
                  src={PawIconPath}
                  alt="Placeholder"
                  className="w-20 h-20 opacity-15 grayscale"
                />
              )}
            </div>

            <div
              className={`text-center ${isRtl ? "md:text-right" : "md:text-left"} flex-1 space-y-3`}
            >
              <h1 className="text-[40px] md:text-[48px] font-bold text-[#1E1E1E] leading-tight capitalize">
                {pet.name}
              </h1>
              {/* التعديل هنا: تم حذف الـ Breed من هنا */}
              <p className="text-[#B59ECC] font-semibold text-2xl flex items-center justify-center md:justify-start gap-2 capitalize">
                <Dog size={22} />
                {pet.petType || "Pet"}
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-3 text-[15px] font-medium text-[#434D4B]">
                <InfoTag
                  icon={Calendar}
                  label={`${pet.ageYears || 0}y ${pet.ageMonths || 0}m`}
                />
                <InfoTag icon={Weight} label={`${pet.weight || 0} kg`} />
                <InfoTag label={pet.gender || "Unknown"} />
              </div>
            </div>
          </div>

          {/* تفاصيل الـ Care والـ Health */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* قسم بيانات الحيوان */}
            <section>
              <h2 className="text-[24px] font-bold text-[#1E1E1E] mb-6 flex items-center gap-3">
                {t("addPet.details_section", "Pet Details")}{" "}
                <Info size={20} className="text-[#B59ECC]" />
              </h2>
              <div className="space-y-5 bg-white p-8 rounded-[30px] border border-gray-50 shadow-sm">
                {/* التعديل هنا: إضافة الـ Breed هنا */}
                <DetailItem
                  label={t("addPet.breed", "Breed")}
                  value={pet.breed}
                />
                <DetailItem
                  label={t("addPet.energy_level", "Energy Level")}
                  value={pet.energyLevel}
                />
                <DetailItem
                  label={t("addPet.feeding_schedule", "Feeding Schedule")}
                  value={pet.feedingSchedule}
                />
                <DetailItem
                  label={t("addPet.potty_schedule", "Potty Schedule")}
                  value={pet.pottyBreakSchedule}
                />
              </div>
            </section>

            {/* قسم الصحة */}
            <section>
              <h2 className="text-[24px] font-bold text-[#1E1E1E] mb-6 flex items-center gap-3">
                {t("addPet.health_section", "Health Info")}{" "}
                <HeartPulse size={20} className="text-[#B59ECC]" />
              </h2>
              <div className="space-y-5 bg-white p-8 rounded-[30px] border border-gray-50 shadow-sm">
                <DetailItem
                  label={t("addPet.medication", "Medication")}
                  value={pet.medication}
                />
                <div className="pt-2">
                  <label className="text-[14px] font-bold text-[#1E1E1E] mb-2 block">
                    {t("addPet.vet_info", "Veterinary Info")}
                  </label>
                  <p className="text-[15px] text-[#434D4B] bg-[#f8f9f8] p-4 rounded-xl min-h-[80px]">
                    {pet.veterinaryInfo ||
                      t("common.none", "No veterinary info available")}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* ملاحظات إضافية */}
          {pet.notes && (
            <div className={cardStyle}>
              <h2 className="text-[20px] font-bold text-[#1E1E1E] border-b border-gray-100 pb-2 mb-6">
                {t(
                  "addPet.sitter_notes",
                  "Anything else a sitter should know?",
                )}
              </h2>
              <p className="text-[16px] text-[#434D4B] leading-relaxed">
                {pet.notes}
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

// Helpers
function InfoTag({ icon: Icon, label }) {
  return (
    <span className="bg-white px-5 py-2.5 rounded-2xl shadow-[0px_2px_10px_rgba(0,0,0,0.02)] flex items-center gap-2 border border-gray-50">
      {Icon && <Icon size={17} className="text-[#B59ECC]" />}
      {label}
    </span>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="flex justify-between items-center py-1 gap-3 border-b border-gray-50 pb-3">
      <span className="text-[15px] font-bold text-[#1E1E1E]">{label}</span>
      <span className="text-[15px] text-[#434D4B] font-medium text-right capitalize">
        {value || "None"}
      </span>
    </div>
  );
}