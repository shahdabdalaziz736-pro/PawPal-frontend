import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  getVetsByCategory, 
  searchVets, // سنستخدمها للفلترة أيضاً
  getTopRatedVets
} from "../../services/api"; 
import VetCard from "../../components/sections/VetCard";
import Footer from "../../components/layout/Footer";
import { Search, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

const API_BASE_URL = "http://localhost:8092";

export const Health = () => {
  const navigate = useNavigate();
  const [vets, setVets] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPet, setSelectedPet] = useState([]); 
  const [selectedSpecialty, setSelectedSpecialty] = useState([]); 
  const [selectedExperience, setSelectedExperience] = useState([]); 
  const [selectedServices, setSelectedServices] = useState([]); 
  const [sortOption, setSortOption] = useState("");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      let response;

      // نفس منطق صفحة Care: الأولوية للبحث ثم الفلاتر التي تستدعي الباكيند
      if (searchTerm.trim() !== "") {
        response = await searchVets(searchTerm.trim()); 
      } else if (selectedServices.length > 0) {
        // نرسل اسم الخدمة (الـ category) للباكيند ليبحث عنها
        response = await searchVets(selectedServices[0]);
      } else if (selectedSpecialty.length > 0) {
        response = await searchVets(selectedSpecialty[0]);
      } else if (sortOption === "rating") {
        response = await getTopRatedVets();
      } else {
        response = await getVetsByCategory("Health");
      }

      const dataArray = Array.isArray(response) ? response : (response?.data || []);

      let processedData = dataArray.map((item, index) => {
        // إضافة ID احترازي كما في ملف Care
        const realId = item.id ?? index + 1;

        let finalImageUrl = "/placeholder-avatar.png";
        if (item.imagePath) {
          finalImageUrl = item.imagePath.startsWith("http") 
            ? item.imagePath 
            : `${API_BASE_URL}/pawpal-uploads/profile_images/${item.imagePath}`;
        }

        return {
          ...item,
          id: realId,
          profileImageUrl: finalImageUrl, 
          name: item.name || "Veterinary Doctor",
          specialization: item.specialization || "General Medicine",
          rating: item.rating || 0.0,
          reviewCount: item.reviewCount || 0,
          experience: item.experience || "0"
        };
      });

      // فلترة إضافية محلية للخبرة (لأن الباكيند قد لا يدعم فلاتر الرينج)
      if (selectedExperience.length > 0) {
        processedData = processedData.filter(v => {
          const years = parseInt(v.experience);
          return selectedExperience.some(range => {
            if (range === "1 - 3 Years") return years >= 1 && years <= 3;
            if (range === "4 - 7 Years") return years >= 4 && years <= 7;
            if (range === "10+ Years") return years >= 10;
            return false;
          });
        });
      }

      // ترتيب إضافي لو لم يكن الترتيب من الباكيند
      if (sortOption === "experience") {
        processedData.sort((a, b) => parseInt(b.experience) - parseInt(a.experience));
      }

      setVets(processedData);
    } catch (error) {
      console.error("Health Fetch Error:", error);
      setVets([]);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, sortOption, selectedSpecialty, selectedPet, selectedExperience, selectedServices]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      loadData();
    }, 400);
    return () => clearTimeout(delayDebounceFn);
  }, [loadData]);

  // تعديل الـ Toggle ليكون "Single Select" عند الفلترة من الباكيند (مثل Care)
  const handleFilterToggle = (value, currentArray, setFn) => {
    if (searchTerm !== "") setSearchTerm("");
    // لجعل الفلتر يرسل طلب واحد للباكيند، نختار قيمة واحدة فقط
    setFn(currentArray.includes(value) ? [] : [value]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans overflow-x-hidden">
      <div className="w-full px-4 md:px-8 min-h-[100vh] flex flex-col">
        <div className="flex flex-col md:flex-row gap-6 pt-10 items-start">
          
          <aside className="w-full md:w-[280px] shrink-0 md:sticky md:top-10 h-fit">
            <div className="bg-[#FCFAFA] rounded-[24px] border border-gray-100 shadow-sm p-5">
              
              <FilterGroup title="Pet" isOpenDefault={true}>
                {["Dog", "Cat"].map((item) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer py-1.5 group">
                    <input
                      type="checkbox"
                      checked={selectedPet.includes(item)}
                      onChange={() => handleFilterToggle(item, selectedPet, setSelectedPet)}
                      className="w-5 h-5 accent-[#B59ECC] rounded border-gray-300"
                    />
                    <span className={`text-[14px] ${selectedPet.includes(item) ? "text-[#B59ECC] font-bold" : "text-[#363636]"}`}>
                      {item}
                    </span>
                  </label>
                ))}
              </FilterGroup>

              <hr className="border-gray-100 my-2" />

              <FilterGroup title="Specialty" isOpenDefault={true}>
                {["General Medicine", "Surgeon", "Dentist", "Nutrition", "Radiologist", "Emergency"].map((item) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer py-1.5 group">
                    <input
                      type="checkbox"
                      checked={selectedSpecialty.includes(item)}
                      onChange={() => handleFilterToggle(item, selectedSpecialty, setSelectedSpecialty)}
                      className="w-5 h-5 accent-[#B59ECC] rounded border-gray-300"
                    />
                    <span className={`text-[14px] ${selectedSpecialty.includes(item) ? "text-[#B59ECC] font-bold" : "text-[#363636]"}`}>
                      {item}
                    </span>
                  </label>
                ))}
              </FilterGroup>

              <hr className="border-gray-100 my-2" />

              <FilterGroup title="Experience" isOpenDefault={true}>
                {["1 - 3 Years", "4 - 7 Years", "10+ Years"].map((item) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer py-1.5 group">
                    <input
                      type="checkbox"
                      checked={selectedExperience.includes(item)}
                      onChange={() => handleFilterToggle(item, selectedExperience, setSelectedExperience)}
                      className="w-5 h-5 accent-[#B59ECC] rounded border-gray-300"
                    />
                    <span className={`text-[14px] ${selectedExperience.includes(item) ? "text-[#B59ECC] font-bold" : "text-[#363636]"}`}>
                      {item}
                    </span>
                  </label>
                ))}
              </FilterGroup>

              <hr className="border-gray-100 my-2" />

              <FilterGroup title="Services" isOpenDefault={true}>
                {["Check-up", "Vaccination", "Operation", "Dental Care"].map((item) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer py-1.5 group">
                    <input
                      type="checkbox"
                      checked={selectedServices.includes(item)}
                      onChange={() => handleFilterToggle(item, selectedServices, setSelectedServices)}
                      className="w-5 h-5 accent-[#B59ECC] rounded border-gray-300 transition-all"
                    />
                    <span className={`text-[14px] ${selectedServices.includes(item) ? "text-[#B59ECC] font-bold" : "text-[#363636]"}`}>
                      {item}
                    </span>
                  </label>
                ))}
              </FilterGroup>

            </div>
          </aside>

          <main className="flex-1 w-full pb-10">
            {/* Search and Sort UI - Same as Care.jsx */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative w-full sm:w-[68%]">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search for doctors, clinics or specialties..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    if(e.target.value !== "") {
                       setSelectedPet([]); setSelectedServices([]); setSelectedSpecialty([]);
                    }
                  }}
                  className="w-full h-[52px] pl-12 pr-6 rounded-full border border-gray-100 focus:border-[#B59ECC] outline-none shadow-sm"
                />
              </div>
              <div className="relative w-full sm:w-[32%]">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="w-full h-[52px] px-6 rounded-full border border-gray-100 outline-none bg-white font-bold text-[14px] appearance-none focus:border-[#B59ECC]"
                >
                  <option value="">Sort by</option>
                  <option value="rating">Top Rated ⭐</option>
                  <option value="experience">Most Experienced 🏆</option>
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4">
                <Loader2 className="animate-spin text-[#B59ECC]" size={48} />
                <p className="text-gray-400">Finding the best vets for you...</p>
              </div>
            ) : vets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {vets.map((vet) => (
                  <VetCard 
                    key={vet.id} 
                    vet={vet} 
                    onViewProfile={() => navigate(`/health/${vet.id}`)} 
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-[#FCFAFA] rounded-[32px] border-2 border-dashed border-gray-200">
                <div className="text-5xl mb-4">🐾</div>
                <p className="text-gray-400 text-lg font-medium">No doctors found matching your criteria.</p>
              </div>
            )}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const FilterGroup = ({ title, children, isOpenDefault = false }) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);
  return (
    <div className="flex flex-col">
      <div className="flex justify-between items-center py-2.5 cursor-pointer group" onClick={() => setIsOpen(!isOpen)}>
        <span className="text-[15px] font-bold text-[#363636] group-hover:text-[#B59ECC] transition-colors">{title}</span>
        {isOpen ? <ChevronUp size={16} className="text-[#B59ECC]" /> : <ChevronDown size={16} className="text-gray-400" />}
      </div>
      {isOpen && <div className="flex flex-col pb-3 animate-in fade-in duration-300">{children}</div>}
    </div>
  );
};