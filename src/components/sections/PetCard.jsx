import React from "react";
import { Edit3, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

const PetCard = ({ pet, onEdit, onDelete }) => {
  const { t } = useTranslation();
  const petId = pet.id || pet.petId;

  const getPetImage = () => {
    const imgPath = pet.petImageUrl || pet.imageUrl;
    if (imgPath) {
      if (imgPath.startsWith("http")) return imgPath;
      // تأكدي أن المنفذ 8092 هو الصحيح للباك إند عندك
      return `http://localhost:8092/pawpal-uploads/pet-images/${imgPath}?t=${new Date().getTime()}`;
    }
    return "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=400&h=300&auto=format&fit=crop"; 
  };

  return (
    <div className="bg-white rounded-[20px] overflow-hidden shadow-sm flex flex-col group transition-all duration-300 hover:shadow-md border border-gray-100 relative h-full">
      
      {/* منطقة الصورة - بدون علامة التحميل */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={getPetImage()}
          alt={pet.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* زرار المسح - يظهر عند الهوفر فقط */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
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

      {/* الشريطة الرصاصي (نفس ديزاين Figma) */}
      <div className="bg-[#D1D5D8] p-4 flex justify-between items-center relative">
        <div className="flex flex-col">
          <h3 className="text-[18px] font-bold text-[#333] leading-tight capitalize">
            {pet.name}
          </h3>
          <p className="text-[14px] text-[#666] font-medium">
            {pet.breed || pet.petType || "Pet"}
          </p>
        </div>

        {/* زرار الايديت - تم إصلاح مشكلة التحويل للاندينج */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onEdit(petId);
          }}
          className="text-[#434D4B] hover:scale-120 transition-transform p-2 bg-white/30 rounded-full hover:bg-white/50"
        >
          <Edit3 size={18} />
        </button>
      </div>
    </div>
  );
};

export default PetCard;