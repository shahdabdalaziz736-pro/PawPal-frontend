import { useState, useEffect, useCallback } from "react";
import { 
  searchCareProviders, 
  sortCareProviders, 
  freeSearchCareProviders 
} from "../../services/api"; 
import SitterCard from "../../components/sections/SitterCard";
import { Search, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

export const Care = () => {
  const [sitters, setSitters] = useState([]);
  const [loading, setLoading] = useState(true);

  // States الفلاتر والسيرش
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPet, setSelectedPet] = useState([]);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]); 
  const [sortOption, setSortOption] = useState("");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      let response;

      if (searchTerm.trim() !== "") {
        response = await freeSearchCareProviders(searchTerm.trim());
      } 
      else if (sortOption !== "") {
        response = await sortCareProviders(sortOption);
      } 
      else {
        // تعديل params لضمان إرسال القيم المحددة فقط وتجنب الـ 500 Error
        const params = {};
        if (selectedPet.length > 0) params.title = selectedPet[0];
        if (selectedServices.length > 0) params.serviceName = selectedServices[0];
        if (selectedSkills.length > 0) params.about = selectedSkills[0];
        
        response = await searchCareProviders(params);
      }

      const data = response?.data?.data || response?.data || [];
      setSitters(Array.isArray(data) ? data : []);

    } catch (error) {
      console.error("Fetch Data Error:", error);
      setSitters([]); 
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedPet, selectedServices, selectedSkills, sortOption]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => { 
      loadData(); 
    }, 500); 
    return () => clearTimeout(delayDebounceFn);
  }, [loadData]);

  const toggleFilter = (value, currentArray, setFn) => {
    if (searchTerm) setSearchTerm("");
    if (sortOption) setSortOption(""); 
    setFn(prev => prev.includes(value) ? [] : [value]);
  };

  return (
    <div className="min-h-screen bg-white pb-20 px-4 md:px-8 lg:px-10 font-sans">
      <div className="flex flex-col md:flex-row gap-6 pt-10">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-[260px] flex flex-col gap-4">
          <FilterSection title="Pet">
            {["Dog", "Cat"].map(item => (
              <label key={item} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={selectedPet.includes(item)}
                  onChange={() => toggleFilter(item, selectedPet, setSelectedPet)}
                  className="w-4 h-4 accent-[#434D4B] rounded border-gray-300 cursor-pointer" 
                />
                <span className="text-[#434D4B] text-sm font-medium group-hover:text-black">{item}</span>
              </label>
            ))}
          </FilterSection>

          <FilterSection title="Services">
            {[
              "Pet Sitting", "Pet Grooming", "Pet Boarding", 
              "Pet Taxi", "Pet Training", "Dog Walking", "Daycare"
            ].map(item => (
              <label key={item} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={selectedServices.includes(item)}
                  onChange={() => toggleFilter(item, selectedServices, setSelectedServices)}
                  className="w-4 h-4 accent-[#434D4B] rounded border-gray-300 cursor-pointer" 
                />
                <span className="text-[#434D4B] text-sm font-medium group-hover:text-black">{item}</span>
              </label>
            ))}
          </FilterSection>

          <FilterSection title="Special Skills">
            {["Dealing With Medical Condition", "Giving Medications"].map(item => (
              <label key={item} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={selectedSkills.includes(item)}
                  onChange={() => toggleFilter(item, selectedSkills, setSelectedSkills)}
                  className="w-4 h-4 accent-[#434D4B] rounded border-gray-300 cursor-pointer" 
                />
                <span className="text-[#434D4B] text-sm font-medium group-hover:text-black">{item}</span>
              </label>
            ))}
          </FilterSection>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1">
          {/* Search & Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-2xl border border-gray-100 outline-none focus:ring-2 focus:ring-[#434D4B]/20 shadow-sm"
              />
            </div>

            <select 
              value={sortOption}
              className="h-12 px-4 rounded-2xl border border-gray-100 outline-none text-[#434D4B] bg-[#FCFAFA] cursor-pointer font-bold text-sm"
              onChange={(e) => {
                setSearchTerm(""); 
                setSortOption(e.target.value);
              }}
            >
              <option value="">Sort by</option>
              <option value="rating">Top Rated</option>
              <option value="experience">Experience</option>
            </select>
          </div>

          {/* Results Area - تعديل الـ gap والـ grid لتقريب الكروت */}
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-[#434D4B]" size={40} />
            </div>
          ) : sitters.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 justify-start">
              {sitters.map((sitter) => (
                <SitterCard 
                  key={sitter.id || Math.random()} 
                  sitter={sitter} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500 bg-[#FCFAFA] rounded-[32px] border border-dashed border-gray-200">
              No care providers found matching your criteria.
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const FilterSection = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="bg-[#FCFAFA] rounded-[24px] p-5 border border-gray-50 shadow-sm transition-all hover:shadow-md">
      <div 
        className="flex justify-between items-center mb-3 cursor-pointer select-none" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-[16px] font-extrabold text-[#363636]">{title}</span>
        {isOpen ? <ChevronUp size={18} className="text-[#434D4B]" /> : <ChevronDown size={18} className="text-[#434D4B]" />}
      </div>
      {isOpen && <div className="flex flex-col gap-2">{children}</div>}
    </div>
  );
};