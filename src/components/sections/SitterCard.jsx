import { useState } from "react";
import { Heart, Star } from "lucide-react"; 
import { useNavigate } from "react-router-dom";

const SitterCard = ({ sitter }) => {
  const navigate = useNavigate();
  const [isFav, setIsFav] = useState(false);

  // السيرفر اللي عليه الصور
  const baseUrl = "http://localhost:8092"; 
  
  const name = sitter?.fullName || sitter?.name || "Care Provider";
  // التأكد من قراءة التقييم من الداتا (لو مبعوت stars نغيرها لـ stars)
  const rating = sitter?.rating || sitter?.stars || 0; 
  const specialty = sitter?.title || "Pet Care";

  // بناء الرابط: لو الباك إند بيبعت /pawpal-uploads... بنضيف الدومين
  const rawImagePath = sitter?.profileImageUrl || sitter?.image || sitter?.profileImage;
  
  const profileImg = rawImagePath 
    ? (rawImagePath.startsWith('http') 
        ? rawImagePath 
        : `${baseUrl}${rawImagePath.startsWith('/') ? '' : '/'}${rawImagePath}`)
    : null;

  return (
    <div 
      onClick={() => sitter?.id && navigate(`/care-providers/${sitter.id}`)}
      className="bg-[#D9D9D9] rounded-[30px] p-5 relative flex flex-col items-center w-full max-w-[280px] shadow-sm transition-all duration-300 hover:scale-[1.03] cursor-pointer group"
    >
      <div 
        className="absolute top-4 right-5 z-10 p-2 bg-white/40 backdrop-blur-md rounded-full"
        onClick={(e) => { e.stopPropagation(); setIsFav(!isFav); }}
      >
        <Heart size={20} className={isFav ? "fill-[#FF4D4D] text-[#FF4D4D]" : "text-[#434D4B]"} />
      </div>

      <div className="w-full h-36 mb-4 overflow-hidden rounded-2xl bg-gray-300 shadow-inner">
        <img
          // بنحاول نحمل الصورة الحقيقية، ولو فشلت بنظهر Avatar
          src={profileImg} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          onError={(e) => { 
            // لو الصورة مرجعتش 200 OK من السيرفر، هيظهر ده كاحتياطي
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=434D4B&color=fff`;
          }}
        />
      </div>

      <h3 className="text-[20px] font-bold text-[#363636] mb-1 line-clamp-1 w-full text-center">
        {name}
      </h3>
      
      <div className="flex items-center justify-between w-full px-1 mb-6 mt-auto">
        <span className="text-[11px] text-[#434D4B] font-extrabold bg-white/60 px-3 py-1 rounded-xl border border-white/20">
          {specialty}
        </span>
        <div className="flex items-center gap-1">
          <Star size={16} className="text-[#FFB800] fill-[#FFB800]" />
          <span className="text-[15px] text-[#363636] font-bold">
            {parseFloat(rating).toFixed(1)}
          </span>
        </div>
      </div>

      <button className="w-full py-3.5 bg-[#434D4B] text-white rounded-[20px] font-bold hover:bg-[#353d3b] transition-all active:scale-95">
        View Profile
      </button>
    </div>
  );
};

export default SitterCard;