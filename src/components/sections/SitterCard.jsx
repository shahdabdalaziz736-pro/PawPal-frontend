import { useState } from "react";
import { Heart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SitterCard = ({ sitter }) => {
  const navigate = useNavigate();
  const [isFav, setIsFav] = useState(false);

  const baseUrl =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";

  // ✅ محاولة صيد الـ ID من كل الأماكن الممكنة (بما فيها الـ services اللي ظهرت في الـ Debug)
  const providerId =
    sitter?.id ||
    sitter?.providerId ||
    sitter?.userId ||
    sitter?.user?.id ||
    sitter?.services?.[0]?.providerId || // احتمال كبير يكون هنا بناءً على الصورة
    sitter?.services?.[0]?.id ||
    sitter?.idCareProvider ||
    null;

  const name = sitter?.name || sitter?.user?.name || "Unknown";
  const specialty = sitter?.title || sitter?.specialty || "Care Provider";

  const rating =
    sitter?.rating !== undefined && sitter?.rating !== null
      ? sitter.rating
      : 0.0;

  const rawImagePath =
    sitter?.profileImageUrl ||
    sitter?.profileImage ||
    sitter?.image ||
    sitter?.user?.profileImage;

  const profileImg = rawImagePath
    ? rawImagePath.startsWith("http")
      ? rawImagePath
      : `${baseUrl}${
          rawImagePath.startsWith("/") ? "" : "/"
        }${rawImagePath}`
    : null;

  // ✅ دالة الانتقال للملف الشخصي
  const goToProfile = () => {
    if (providerId) {
      navigate(`/care-profile/${providerId}`);
    } else {
      // لو لسه مش لاقيينه، هنطبع الـ sitter والـ services عشان نعرف الـ ID مستخبي فين
      console.error("DEBUG: ID still missing! Check structure:", {
        fullData: sitter,
        services: sitter?.services
      });
    }
  };

  return (
    <div
      onClick={goToProfile}
      className="bg-[#D9D9D9] rounded-[30px] p-6 relative flex flex-col items-center w-full max-w-[260px] shadow-sm transition-all duration-300 hover:scale-[1.02] cursor-pointer group h-full"
    >
      {/* Favorite Icon */}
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

      {/* Profile Image */}
      <div className="w-[100px] h-[55px] mb-4 overflow-hidden rounded-[12px] bg-gray-400">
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

      {/* Sitter Name */}
      <h3 className="text-[18px] font-bold text-[#363636] mb-3 text-center">
        {name}
      </h3>

      {/* Specialty & Rating */}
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

      {/* Action Button */}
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

export default SitterCard;