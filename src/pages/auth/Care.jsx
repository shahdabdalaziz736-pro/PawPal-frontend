import { useState, useEffect, useCallback } from "react";
import { 
  searchCareProviders, 
  sortCareProviders, 
  freeSearchCareProviders,
  searchByService 
} from "../../services/api"; 
import SitterCard from "../../components/sections/SitterCard";
import Footer from "../../components/layout/Footer";
import { Search, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

export const Care = () => {
  const [sitters, setSitters] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPet, setSelectedPet] = useState([]);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]); 
  const [sortOption, setSortOption] = useState("");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      let response;
      let data = [];

      if (searchTerm.trim() !== "") {
        response = await freeSearchCareProviders(searchTerm.trim());
      } 
      else if (sortOption !== "") {
        response = await sortCareProviders(sortOption);
      } 
      else if (selectedServices.length > 0) {
        response = await searchByService(selectedServices[0]);
      }
      else {
        const params = {};
        if (selectedPet.length > 0) params.title = selectedPet[0];
        if (selectedSkills.length > 0) params.about = selectedSkills[0];
        response = await searchCareProviders(params);
      }

      data = response?.data?.data || response?.data || [];
      let finalData = Array.isArray(data) ? [...data] : [];

      if (searchTerm.trim() === "" && (selectedPet.length > 0 || selectedSkills.length > 0)) {
          finalData = finalData.filter(item => {
            const matchPet = selectedPet.length === 0 || 
              (item.title && item.title.toLowerCase().includes(selectedPet[0].toLowerCase()));
            const matchSkill = selectedSkills.length === 0 || 
              (item.about && item.about.toLowerCase().includes(selectedSkills[0].toLowerCase()));
            return matchPet && matchSkill;
          });
      }

      if (sortOption === "rating") {
        finalData.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
      } else if (sortOption === "experience") {
        finalData.sort((a, b) => (Number(b.years_of_experience) || 0) - (Number(a.years_of_experience) || 0));
      }

      setSitters(finalData);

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

  const toggleFilter = (value, setFn) => {
    if (searchTerm) setSearchTerm("");
    if (sortOption) setSortOption(""); 
    setFn(prev => (prev.includes(value) ? [] : [value]));
  };

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans overflow-x-hidden">
      <div className="w-full px-4 md:px-8 min-h-[100vh] flex flex-col">
        <div className="flex flex-col md:flex-row gap-6 pt-10 items-start">
          
          <aside className="w-full md:w-[280px] shrink-0 md:sticky md:top-10 h-fit">
            <div className="bg-[#FCFAFA] rounded-[24px] border border-gray-100 shadow-sm p-5 flex flex-col">
              
              {/* تم تغيير isOpenDefault إلى false هنا */}
              <FilterGroup title="Pet" isOpenDefault={false}>
                {["Dog", "Cat"].map(item => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer py-1.5">
                    <input 
                      type="checkbox" 
                      checked={selectedPet.includes(item)}
                      onChange={() => toggleFilter(item, setSelectedPet)}
                      className="w-5 h-5 accent-[#434D4B] rounded border-gray-300" 
                    />
                    <span className="text-[#363636] text-[14px] font-medium">{item}</span>
                  </label>
                ))}
              </FilterGroup>

              <hr className="border-gray-100 my-1" />

              {/* تم تغيير isOpenDefault إلى false هنا */}
              <FilterGroup title="Services" isOpenDefault={false}>
                <div className="flex flex-col gap-1">
                  {["Pet Sitting", "Pet Grooming", "Pet Boarding", "Pet Taxi", "Pet Training", "Dog Walking", "Daycare"].map(item => (
                    <label key={item} className="flex items-center gap-3 cursor-pointer py-1.5">
                      <input 
                        type="checkbox" 
                        checked={selectedServices.includes(item)}
                        onChange={() => toggleFilter(item, setSelectedServices)}
                        className="w-5 h-5 accent-[#434D4B] rounded border-gray-100" 
                      />
                      <span className="text-[#363636] text-[14px] font-medium">{item}</span>
                    </label>
                  ))}
                </div>
              </FilterGroup>

              <hr className="border-gray-100 my-1" />

              {/* تم تغيير isOpenDefault إلى false هنا */}
              <FilterGroup title="Special Skills" isOpenDefault={false}>
                {["Dealing With Medical Condition", "Giving Medications"].map(item => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer py-1.5">
                    <input 
                      type="checkbox" 
                      checked={selectedSkills.includes(item)}
                      onChange={() => toggleFilter(item, setSelectedSkills)}
                      className="w-5 h-5 accent-[#434D4B] rounded border-gray-300" 
                    />
                    <span className="text-[#363636] text-[14px] font-medium">{item}</span>
                  </label>
                ))}
              </FilterGroup>

            </div>
          </aside>

          <main className="flex-1 w-full pb-10">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative w-full sm:w-[68%]">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full h-[52px] pl-12 pr-6 rounded-full border border-gray-100 outline-none focus:ring-1 focus:ring-[#434D4B]/20 text-[15px]"
                />
              </div>

              <div className="relative w-full sm:w-[32%]">
                <select 
                  value={sortOption}
                  className="w-full h-[52px] px-6 rounded-full border border-gray-100 outline-none text-[#363636] bg-white cursor-pointer font-bold text-[14px] appearance-none"
                  onChange={(e) => {
                      setSearchTerm(""); 
                      setSortOption(e.target.value);
                  }}
                >
                  <option value="">Sort by</option>
                  <option value="rating">Top Rated</option>
                  <option value="experience">Experience</option>
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-[#434D4B]" size={36} />
              </div>
            ) : sitters.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 w-full items-stretch">
                {sitters.map((sitter) => (
                  <SitterCard key={sitter.id || Math.random()} sitter={sitter} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400 bg-[#FCFAFA] rounded-[24px] border border-dashed text-sm">
                No care providers found matching these criteria.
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
      <div className="flex justify-between items-center py-2.5 cursor-pointer select-none" onClick={() => setIsOpen(!isOpen)}>
        <span className="text-[15px] font-bold text-[#363636]">{title}</span>
        {isOpen ? <ChevronUp size={16} className="text-[#434D4B]" /> : <ChevronDown size={16} className="text-gray-400" />}
      </div>
      {isOpen && <div className="flex flex-col pb-3 animate-in fade-in duration-300">{children}</div>}
    </div>
  );
};