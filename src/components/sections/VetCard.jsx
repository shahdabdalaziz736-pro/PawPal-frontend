import { useState } from "react";
import { Heart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toggleVetFavorite } from "../../services/authService"; // استيراد الدالة

const VetCard = ({ vet }) => {
  const navigate = useNavigate();
  // لو الباك إند باعت إن العنصر في المفضلة فعلاً (isFavourite) نستخدمها كقيمة مبدئية
  const [isFav, setIsFav] = useState(vet?.isFavourite || false);
  const [loading, setLoading] = useState(false);

  const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";

  const vetId = vet?.id || vet?.vetId || vet?.userId || null;
  const name = vet?.name || "Dr. Professional";
  const specialty = vet?.specialization || vet?.title || "Specialist";
  const rating = vet?.rating !== undefined && vet?.rating !== null ? vet.rating : 0.0;

  const rawImagePath = vet?.profileImageUrl || vet?.imagePath || vet?.profile_image;
  const profileImg = rawImagePath
    ? rawImagePath.startsWith("http")
      ? rawImagePath
      : `${baseUrl}/pawpal-uploads/profile_images/${rawImagePath}`
    : null;

  const handleFavoriteClick = async (e) => {
    e.stopPropagation();
    if (!vetId || loading) return;

    setLoading(true);
    try {
      await toggleVetFavorite(vetId, isFav);
      setIsFav(!isFav);
    } catch (error) {
      console.error("Failed to toggle favorite:", error);
      // ممكن هنا تضيفي Toast Notification لو حبيتي
    } finally {
      setLoading(false);
    }
  };

  const goToProfile = () => {
    if (vetId) navigate(`/health-profile/${vetId}`);
  };

  return (
    <div
      onClick={goToProfile}
      className="bg-[#D9D9D9] rounded-[30px] p-6 relative flex flex-col items-center w-full max-w-[260px] shadow-sm transition-all duration-300 hover:scale-[1.02] cursor-pointer group h-full"
    >
      <div
        className={`absolute top-4 right-5 z-10 cursor-pointer transition-opacity ${loading ? 'opacity-50' : 'opacity-100'}`}
        onClick={handleFavoriteClick}
      >
        <Heart
          size={18}
          className={isFav ? "fill-[#FF4D4D] text-[#FF4D4D]" : "text-[#363636]"}
        />
      </div>

      <div className="w-[100px] h-[55px] mb-4 overflow-hidden rounded-[12px] bg-white flex items-center justify-center">
        <img
          src={profileImg}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=434D4B&color=fff`;
          }}
        />
      </div>

      <h3 className="text-[18px] font-bold text-[#363636] mb-3 text-center line-clamp-1">
        {name}
      </h3>

      <div className="flex items-center justify-center gap-4 w-full mb-6">
        <span className="text-[12px] text-[#363636] font-medium">{specialty}</span>
        <div className="flex items-center gap-1">
          <Star size={14} className="text-[#FFB800] fill-[#FFB800]" />
          <span className="text-[12px] text-[#363636] font-medium">({Number(rating).toFixed(1)})</span>
        </div>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); goToProfile(); }}
        className="w-full py-2.5 bg-[#434D4B] text-white rounded-[12px] font-bold text-[14px] hover:bg-[#353d3b] transition-all active:scale-95 mt-auto"
      >
        View Profile
      </button>
    </div>
  );
};

export default VetCard;