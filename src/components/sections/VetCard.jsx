import { useState } from "react";
import { Heart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const VetCard = ({ vet }) => {
  const navigate = useNavigate();
  const [isFav, setIsFav] = useState(false);

  // الرابط الأساسي للباكيند
  const baseUrl = "http://localhost:8092";

  // استخراج المعرف (ID)
  const vetId = 
    vet?.id || 
    vet?.vetId || 
    vet?.userId || 
    null;

  const name = vet?.name || "Dr. Professional";
  const specialty = vet?.specialization || vet?.title || "Specialist";
  
  const rating =
    vet?.rating !== undefined && vet?.rating !== null
      ? vet.rating
      : 0.0;

  // معالجة مسار الصورة
  const rawImagePath = 
    vet?.profileImageUrl || 
    vet?.imagePath || 
    vet?.profile_image;

  const profileImg = rawImagePath
    ? rawImagePath.startsWith("http")
      ? rawImagePath
      : `${baseUrl}/pawpal-uploads/profile_images/${rawImagePath}`
    : null;

  // الانتقال لبروفايل الدكتور
  const goToProfile = () => {
    if (vetId) {
      navigate(`/health-profile/${vetId}`); 
    } else {
      console.error("Vet ID is missing!");
    }
  };

  return (
    <div
      onClick={goToProfile}
      // ✅ تطابق تام مع SitterCard: bg-[#D9D9D9] و rounded-[30px] و p-6 و max-w-[260px]
      className="bg-[#D9D9D9] rounded-[30px] p-6 relative flex flex-col items-center w-full max-w-[260px] shadow-sm transition-all duration-300 hover:scale-[1.02] cursor-pointer group h-full"
    >
      {/* أيقونة المفضلة - نفس مكان وحجم SitterCard */}
      <div
        className="absolute top-4 right-5 z-10 cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          setIsFav(!isFav);
        }}
      >
        <Heart
          size={18}
          className={
            isFav
              ? "fill-[#FF4D4D] text-[#FF4D4D]"
              : "text-[#363636]"
          }
        />
      </div>

      {/* ✅ حاوية الصورة - نفس أبعاد SitterCard بالضبط (100x55) */}
      <div className="w-[100px] h-[55px] mb-4 overflow-hidden rounded-[12px] bg-white flex items-center justify-center">
        <img
          src={profileImg}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
              name
            )}&background=434D4B&color=fff`;
          }}
        />
      </div>

      {/* اسم الدكتور - نفس حجم SitterCard (18px) */}
      <h3 className="text-[18px] font-bold text-[#363636] mb-3 text-center line-clamp-1">
        {name}
      </h3>

      {/* التخصص والتقييم - نفس توزيع المسافات في SitterCard */}
      <div className="flex items-center justify-center gap-4 w-full mb-6">
        <span className="text-[12px] text-[#363636] font-medium">
          {specialty}
        </span>

        <div className="flex items-center gap-1">
          <Star
            size={14}
            className="text-[#FFB800] fill-[#FFB800]"
          />
          <span className="text-[12px] text-[#363636] font-medium">
            ({Number(rating).toFixed(1)})
          </span>
        </div>
      </div>

      {/* زر View Profile - نفس rounded-[12px] وحجم خط SitterCard */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          goToProfile();
        }}
        className="w-full py-2.5 bg-[#434D4B] text-white rounded-[12px] font-bold text-[14px] hover:bg-[#353d3b] transition-all active:scale-95 mt-auto"
      >
        View Profile
      </button>
    </div>
  );
};

export default VetCard;