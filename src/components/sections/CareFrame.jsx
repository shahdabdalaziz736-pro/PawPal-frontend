import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { getAllCareProviders } from "../../services/api";
import SitterCard from "./SitterCard";

// Assets
import taxi from "../../assets/images/pettaxi.svg";
import sitting from "../../assets/images/petsitting.svg";
import training from "../../assets/images/pettraining.svg";
import grooming from "../../assets/images/petgrooming.svg";
import walking from "../../assets/images/petwalking.svg";
import daycare from "../../assets/images/petdaycare.svg";
import boarding from "../../assets/images/petboarding.svg";
import pawLogo from "../../assets/images/logo.svg"; 

const CareFrame = () => {
  const navigate = useNavigate();
  const [topSitters, setTopSitters] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const serviceScrollRef = useRef(null);
  const sitterScrollRef = useRef(null);

  const services = [
    { title: "Pet Boarding", img: boarding, desc: "Your pet stays in a sitter's home with care, comfort, and love." },
    { title: "Pet Sitting", img: sitting, desc: "A trusted sitter visits your home to feed, play, and care for your pet." },
    { title: "Pet Grooming", img: grooming, desc: "Keep your pet clean and stylish with professional care." },
    { title: "Pet Taxi", img: taxi, desc: "Safe and comfortable transport for your furry friends." },
    { title: "Pet Training", img: training, desc: "Professional training to improve behavior and skills." },
    { title: "Pet Walking", img: walking, desc: "Daily exercise and outdoor fun for your dog." },
    { title: "Pet Daycare", img: daycare, desc: "Socialization and play in a safe environment." },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const response = await getAllCareProviders();
        const data = response?.data?.data || response?.data || [];
        
        const processed = data
          .filter((s) => Number(s.rating) === 5)
          .map(item => ({
            ...item,
            id: item.providerId || item.id || item.userId || item.idCareProvider || item.user?.id,
            name: item.name || item.user?.name || "Care Provider",
            profileImageUrl: item.profileImageUrl || item.profileImage || item.user?.profileImage
          }));
          
        setTopSitters(processed);
      } catch (err) {
        console.error("CareFrame Load Error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const scroll = (ref, direction) => {
    const { current } = ref;
    const scrollAmount = 300; // تقليل كمية السكرول لتناسب الأحجام الجديدة
    if (direction === 'left') {
      current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full h-screen bg-white flex flex-col justify-center items-center overflow-hidden py-4 border-b border-gray-50">
      {/* تصغير الـ max-width والـ gap ليعطي إيحاء الـ 80% */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 w-full flex flex-col gap-6 md:gap-8">
        
        {/* --- Section 1: Pet Care --- */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            {/* تصغير حجم الخط من 42px لـ 32px */}
            <h2 className="text-[24px] md:text-[32px] font-bold text-[#363636]">Pet Care</h2>
            <img src={pawLogo} alt="paw" className="w-6 h-6 md:w-8 md:h-8 object-contain" />
          </div>
          
          <div className="relative group">
            <button 
              onClick={() => scroll(serviceScrollRef, 'left')} 
              className="absolute -left-4 md:-left-10 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-[#82A098] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>

            <div 
              ref={serviceScrollRef}
              className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {services.map((s, i) => (
                <div 
                  key={`service-${i}`}
                  // تصغير عرض الكارت من 320px لـ 260px
                  className="bg-[#EDEDED] rounded-[20px] md:rounded-[25px] p-4 md:p-6 flex flex-col items-center justify-center min-w-[220px] md:min-w-[260px] snap-center hover:shadow-md transition-shadow border border-gray-100"
                >
                  <div className="w-[80px] md:w-[100px] h-[50px] md:h-[65px] mb-3 overflow-hidden rounded-[12px] bg-white flex items-center justify-center p-2 shadow-sm">
                    <img src={s.img} alt={s.title} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-[16px] md:text-[19px] font-bold text-[#363636] mb-1.5">{s.title}</h3>
                  <p className="text-[11px] md:text-[12.5px] text-gray-500 font-medium text-center leading-tight max-w-[95%]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>

            <button 
              onClick={() => scroll(serviceScrollRef, 'right')} 
              className="absolute -right-4 md:-right-10 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-[#82A098] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* --- Section 2: Top Sitter Reviews --- */}
        <div className="flex flex-col">
          <h2 className="text-[22px] md:text-[28px] font-bold text-[#363636] mb-3">Top Sitter Reviews</h2>

          <div className="relative group">
            <button 
              onClick={() => scroll(sitterScrollRef, 'left')} 
              className="absolute -left-4 md:-left-10 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-[#82A098] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>

            <div 
              ref={sitterScrollRef}
              className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-2 min-h-[220px]"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {loading ? (
                <div className="w-full flex flex-col items-center justify-center py-6">
                  <Loader2 className="animate-spin text-[#82A098] mb-2" size={32} />
                  <p className="text-gray-400 text-sm">Finding top sitters...</p>
                </div>
              ) : topSitters.length > 0 ? (
                topSitters.map((sitter, index) => (
                  <div key={sitter.id || `sitter-${index}`} className="min-w-[220px] md:min-w-[260px] snap-center flex justify-center scale-95 md:scale-100">
                    <SitterCard sitter={sitter} />
                  </div>
                ))
              ) : (
                <div className="w-full py-6 flex justify-center border-2 border-dashed border-gray-100 rounded-2xl">
                  <p className="text-gray-400 text-sm italic">No 5-star sitters found.</p>
                </div>
              )}
            </div>

            <button 
              onClick={() => scroll(sitterScrollRef, 'right')} 
              className="absolute -right-4 md:-right-10 top-1/2 -translate-y-1/2 z-20 p-1.5 bg-[#82A098] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* --- Bottom Button --- */}
        <div className="flex justify-center mt-1">
          <button 
            onClick={() => navigate("/care")} 
            className="w-full max-w-[380px] py-3.5 bg-[#434D4B] text-white text-[16px] md:text-[19px] font-bold rounded-[12px] hover:bg-[#353d3b] shadow-lg transition-all active:scale-95"
          >
            View All Sitters
          </button>
        </div>
      </div>
    </section>
  );
};

export default CareFrame;