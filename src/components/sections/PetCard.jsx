import React from "react";
import { Edit3, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import PawIconPath from "../../assets/images/logo.svg";

//=========JAna===============
import { useNavigate } from "react-router-dom";

const PetCard = ({ pet, onEdit, onDelete }) => {
  const { t, i18n } = useTranslation();
  //=====jana
  const navigate = useNavigate();
  const isRtl = i18n.language === "ar";
  const petId = pet.id || pet.petId;

  const getPetImage = () => {
    const imgPath = pet.petImageUrl || pet.imageUrl;
    if (imgPath) {
      if (imgPath.startsWith("http")) return imgPath;
      return `http://localhost:8092/pawpal-uploads/pet-images/${imgPath}?t=${new Date().getTime()}`;
    }
    return null;
  };

  return (
    /* الكارت الخارجي واخد Rounded-xl (أو 24px) حسب فيجما */

    <div
      ///////////Jana===================
      onClick={() => navigate(`/pet-details/${petId}`)}
      className="w-full max-w-[208px] h-[256px] relative bg-[#CCCCCC] rounded-[20px] shadow-sm group transition-all hover:shadow-md overflow-hidden border border-gray-200"
    >
      {/* منطقة الصورة - واخدة rounded-xl وكامل العرض ومكانها فوق */}
      <div className="w-full h-[144px] left-0 top-0 absolute overflow-hidden rounded-[20px] bg-[#F5F5F5] flex items-center justify-center border-b border-gray-100">
        {getPetImage() ? (
          <img
            src={getPetImage()}
            alt={pet.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-[20px]"
          />
        ) : (
          <img
            src={PawIconPath}
            alt="Placeholder"
            className="w-12 h-12 opacity-15 grayscale"
          />
        )}

        {/* زرار الحذف عند الهوفر فوق الصورة */}
        <div
          className={`absolute top-2 ${isRtl ? "left-2" : "right-2"} opacity-0 group-hover:opacity-100 transition-opacity z-20`}
        >
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete(petId);
            }}
            className="p-1.5 bg-white/90 hover:bg-red-500 hover:text-white rounded-full text-red-500 transition-all shadow-sm"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* اسم الأليف - Luna / Buddy */}
      <div
        className={`absolute left-[21px] top-[166px] w-[70%] ${isRtl ? "right-[21px] text-right" : "text-left"}`}
      >
        <h3 className="text-black text-[20px] font-normal font-['Poppins'] leading-tight truncate capitalize">
          {pet.name}
        </h3>
      </div>

      {/* نوع الأليف - Persian / Golden Retriever */}
      <div
        className={`absolute left-[21px] top-[202px] w-[70%] ${isRtl ? "right-[21px] text-right" : "text-left"}`}
      >
        <p className="text-[#434D4B] text-[20px] font-normal font-['Poppins'] leading-tight truncate opacity-80">
          {pet.breed || pet.petType || "Pet"}
        </p>
      </div>

      {/* زرار التعديل - وضعته في زاوية الجزء الرمادي ليكون عملياً */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onEdit(petId);
        }}
        className={`absolute bottom-4 ${isRtl ? "left-4" : "right-4"} text-[#434D4B] hover:scale-110 transition-transform p-2.5 bg-white/20 rounded-full hover:bg-white/40 shrink-0`}
      >
        <Edit3 size={18} />
      </button>
    </div>
  );
};

export default PetCard;
