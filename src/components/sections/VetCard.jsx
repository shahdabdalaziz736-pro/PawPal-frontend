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
  const specialty = vet?.specialization || vet?.title || "Veterinary Specialist";
  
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
      className="bg-[#D9D9D9] rounded-[30px] p-6 relative flex flex-col items-center w-full max-w-[260px] shadow-sm transition-all duration-300 hover:shadow-md hover:scale-[1.02] cursor-pointer group h-full border border-transparent"
    >
      {/* أيقونة المفضلة */}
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
              : "text-[#434D4B] hover:text-[#FF4D4D] transition-colors"
          }
        />
      </div>

      {/* ✅ حاوية الصورة - تم تغيير الخلفية لـ bg-white */}
      <div className="w-[100px] h-[55px] mb-4 overflow-hidden rounded-[12px] bg-white shadow-inner flex items-center justify-center">
        <img
          src={profileImg}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            // ✅ الـ UI-Avatar أيضاً تم تغيير خلفيته لـ 434D4B ليتناسق
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
              name
            )}&background=434D4B&color=fff`;
          }}
        />
      </div>

      {/* اسم الدكتور - نفس لون نصوص CareCard */}
      <h3 className="text-[17px] font-bold text-[#434D4B] mb-1 text-center line-clamp-1">
        {name}
      </h3>

      {/* التخصص والتقييم */}
      <div className="flex flex-col items-center gap-2 w-full mb-6">
        {/* شفافية التاج مريحة فوق الرمادي bg-white/30 */}
        <span className="text-[12px] text-[#434D4B] font-bold bg-white/30 px-3 py-1 rounded-full">
          {specialty}
        </span>

        <div className="flex items-center gap-1">
          <Star
            size={14}
            className="text-yellow-500 fill-yellow-500"
          />
          <span className="text-[13px] text-[#434D4B] font-bold">
            {Number(rating).toFixed(1)}
          </span>
          <span className="text-[11px] text-gray-500 font-medium">
            ({vet?.reviewCount || 0} reviews)
          </span>
        </div>
      </div>

      {/* زر View Profile - اللون الفحمي #434D4B */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          goToProfile();
        }}
        className="w-full py-2.5 bg-[#434D4B] text-white rounded-[15px] font-bold text-[14px] hover:bg-[#353d3b] transition-all active:scale-95 mt-auto shadow-md shadow-black/10"
      >
        View Profile
      </button>
    </div>
  );
};

export default VetCard;