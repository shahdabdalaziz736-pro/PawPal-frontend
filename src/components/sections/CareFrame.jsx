import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { getAllCareProviders } from "../../services/api";
import SitterCard from "./SitterCard";

// استيراد الأيقونات
import taxi from "../../assets/images/pettaxi.svg";
import sitting from "../../assets/images/petsitting.svg";
import training from "../../assets/images/pettraining.svg";
import grooming from "../../assets/images/petgrooming.svg";
import walking from "../../assets/images/petwalking.svg";
import daycare from "../../assets/images/petdaycare.svg";
import boarding from "../../assets/images/petboarding.svg";
// تأكد من اسم ملف اللوجو (المخالب) عندك في ملف الصور
import pawLogo from "../../assets/images/logo.svg"; 

const CareFrame = () => {
  const navigate = useNavigate();
  const [topSitters, setTopSitters] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const serviceScrollRef = useRef(null);
  const sitterScrollRef = useRef(null);

  const services = [
    { title: "Pet Boarding", img: boarding, desc: "Your pet stays in a sitter's home with care, comfort, and love - just like home." },
    { title: "Pet Sitting", img: sitting, desc: "A trusted sitter visits your home to feed, play, and care for your pet while you are away." },
    { title: "Pet Grooming", img: grooming, desc: "Keep your pet clean and stylish with professional bathing, trimming, and care." },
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
    const scrollAmount = 350; 
    if (direction === 'left') {
      current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full h-screen bg-white overflow-hidden flex flex-col justify-center py-2">
      <div className="max-w-[1400px] mx-auto px-10 w-full h-full flex flex-col justify-between py-4">
        
        {/* --- Section 1: Pet Care --- */}
        <div className="flex-1 flex flex-col justify-center min-h-0">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-[40px] font-bold text-[#363636]">Pet Care</h2>
            <img src={pawLogo} alt="paw" className="w-10 h-10 object-contain" />
          </div>
          
          <div className="relative group">
            <button 
              onClick={() => scroll(serviceScrollRef, 'left')} 
              className="absolute -left-8 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#82A098] rounded-full text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>

            <div 
              ref={serviceScrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-2 px-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {services.map((s, i) => (
                <div 
                  key={i} 
                  className="bg-[#D9D9D9] rounded-[25px] p-6 flex flex-col items-center min-w-[300px] max-w-[300px] snap-center min-h-[220px]"
                >
                  <div className="w-[120px] h-[65px] mb-3 overflow-hidden rounded-[12px] bg-white flex items-center justify-center p-2">
                    <img src={s.img} alt={s.title} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-[22px] font-bold text-[#363636] mb-2">{s.title}</h3>
                  <p className="text-[14px] text-[#363636] font-medium text-center leading-snug">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>

            <button 
              onClick={() => scroll(serviceScrollRef, 'right')} 
              className="absolute -right-8 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#82A098] rounded-full text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* --- Section 2: Top Sitter Reviews --- */}
        <div className="flex-1 flex flex-col justify-center min-h-0">
          <h2 className="text-[40px] font-bold text-[#363636] mb-4">Top Sitter Reviews</h2>

          <div className="relative group">
            <button 
              onClick={() => scroll(sitterScrollRef, 'left')} 
              className="absolute -left-8 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#82A098] rounded-full text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>

            <div 
              ref={sitterScrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-2 px-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {loading ? (
                <div className="w-full flex justify-center py-10">
                  <Loader2 className="animate-spin text-[#82A098]" size={40} />
                </div>
              ) : (
                topSitters.map((sitter) => (
                  <div key={sitter.id} className="min-w-[300px] max-w-[300px] snap-center">
                    <SitterCard sitter={sitter} />
                  </div>
                ))
              )}
            </div>

            <button 
              onClick={() => scroll(sitterScrollRef, 'right')} 
              className="absolute -right-8 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#82A098] rounded-full text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* --- Bottom Button --- */}
        <div className="flex justify-center mt-4">
          <button 
            onClick={() => navigate("/care")} 
            className="w-[500px] py-4 bg-[#434D4B] text-white text-[22px] font-bold rounded-[12px] hover:bg-[#353d3b] shadow-lg transition-all active:scale-95"
          >
            View All Sitters
          </button>
        </div>
      </div>
    </section>
  );
};

export default CareFrame;