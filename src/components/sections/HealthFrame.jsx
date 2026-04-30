import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getTopRatedVets } from "../../services/api"; 
import VetCard from "./VetCard";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

// Assets
import pawLogo from "../../assets/images/logo.svg"; 

const HealthFrame = () => {
  const navigate = useNavigate();
  const [vets, setVets] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchTopVets = async () => {
      try {
        setLoading(true);
        const response = await getTopRatedVets();
        const dataArray = Array.isArray(response) ? response : (response?.data || []);
        
        const processedVets = dataArray
          .filter(vet => Number(vet.rating) === 5)
          .map(vet => ({
            ...vet,
            id: vet.id || vet._id || vet.userId,
          }));
        
        setVets(processedVets);
      } catch (error) {
        console.error("Error fetching landing vets:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTopVets();
  }, []);

  const scroll = (direction) => {
    const { current } = scrollRef;
    const scrollAmount = 300; // نفس مقدار سكرول الكير
    if (direction === 'left') {
      current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    // ✅ تم التعديل ليكون h-screen وتوسيط المحتوى مثل الكير
    <section className="w-full h-screen bg-white flex flex-col justify-center items-center overflow-hidden py-4 border-b border-gray-50">
      
      {/* ✅ توحيد الـ max-width لـ 1400px والـ gap ليتناسب مع زوم 100% */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 w-full flex flex-col gap-6 md:gap-8">
        
        {/* --- Header Section --- */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            {/* ✅ تصغير الخطوط لتطابق مقاسات الكير (32px) */}
            <h2 className="text-[24px] md:text-[32px] font-bold text-[#434D4B]">Pet Health</h2>
            <img src={pawLogo} alt="paw" className="w-6 h-6 md:w-8 md:h-8 object-contain" />
          </div>
          <p className="text-gray-500 text-[15px] md:text-[18px] max-w-xl leading-snug font-medium">
            Get reliable veterinary consultations and top-rated doctors dedicated to your pet's well-being.
          </p>
        </div>

        {/* --- Top Vets Carousel --- */}
        <div className="flex flex-col">
          {/* ✅ عنوان القسم (28px) */}
          <h3 className="text-[22px] md:text-[28px] font-bold text-[#363636] mb-3">Top Vet Reviews</h3>

          <div className="relative group">
            {/* Left Arrow */}
            <button 
              onClick={() => scroll("left")}
              className="absolute -left-4 md:-left-10 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-[#82A098] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
              disabled={vets.length === 0}
            >
              <ChevronLeft size={20} />
            </button>

            {/* ✅ Cards Wrapper - توحيد الـ min-h والـ gaps */}
            <div 
              ref={scrollRef}
              className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-2 min-h-[220px]"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {loading ? (
                <div className="w-full flex flex-col items-center justify-center py-6">
                  <Loader2 className="animate-spin text-[#82A098] mb-2" size={32} />
                  <p className="text-gray-400 text-sm">Finding top experts...</p>
                </div>
              ) : vets.length > 0 ? (
                vets.map((vet, index) => (
                  // ✅ توحيد عرض الكارت (260px) ليكون توأم للـ SitterCard
                  <div key={vet.id || `vet-${index}`} className="min-w-[220px] md:min-w-[260px] snap-center flex justify-center scale-95 md:scale-100">
                    <VetCard vet={vet} />
                  </div>
                ))
              ) : (
                <div className="w-full py-6 flex justify-center border-2 border-dashed border-gray-100 rounded-2xl">
                  <p className="text-gray-400 text-sm italic">No 5-star rated doctors available.</p>
                </div>
              )}
            </div>

            {/* Right Arrow */}
            <button 
              onClick={() => scroll("right")}
              className="absolute -right-4 md:-right-10 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-[#82A098] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
              disabled={vets.length === 0}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* --- Bottom Button --- */}
        <div className="flex justify-center mt-1">
          <button 
            onClick={() => navigate("/health")}
            // ✅ توحيد مقاس الزرار (380px و py-3.5)
            className="w-full max-w-[380px] py-3.5 bg-[#434D4B] text-white text-[16px] md:text-[19px] font-bold rounded-[12px] hover:bg-[#353d3b] shadow-lg transition-all active:scale-95"
          >
            View All Vets
          </button>
        </div>

      </div>
    </section>
  );
};

export default HealthFrame;