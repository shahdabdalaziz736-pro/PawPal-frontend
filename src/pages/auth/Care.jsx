// 1. ملف Care.jsx (نفس تصميمك بالكامل + إصلاح المشكلة فقط)
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllCareProviders,
  searchCareProviders,
  freeSearchCareProviders,
} from "../../services/api";
import SitterCard from "../../components/sections/SitterCard";
import Footer from "../../components/layout/Footer";
import { Search, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

const API_BASE_URL = "http://localhost:8092";

export const Care = () => {
  const navigate = useNavigate();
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

      if (searchTerm.trim() !== "") {
        response = await freeSearchCareProviders(searchTerm.trim());
      } else if (selectedServices.length > 0) {
        response = await freeSearchCareProviders(selectedServices[0]);
      } else if (selectedPet.length > 0 || selectedSkills.length > 0) {
        const params = {};
        if (selectedPet.length > 0) params.title = selectedPet[0];
        if (selectedSkills.length > 0) params.about = selectedSkills[0];
        response = await searchCareProviders(params);
      } else {
        response = await getAllCareProviders();
      }

      let dataArray = response?.data?.data || response?.data || [];
      if (!Array.isArray(dataArray)) dataArray = [];

      let processedData = dataArray.map((item, index) => {
        /*
          إصلاح المشكلة هنا فقط:
          الباك بيرجع providers بدون id
          فهنستخدم index مؤقتاً لحد ما يتضاف id من الباك
        */
        const realId =
          item.id ??
          item.providerId ??
          item.userId ??
          item.careProviderId ??
          index + 1;

        let finalImageUrl = "/placeholder-avatar.png";

        if (item.profile_image || item.profileImage) {
          const imgPath = item.profile_image || item.profileImage;

          finalImageUrl = imgPath.startsWith("http")
            ? imgPath
            : `${API_BASE_URL}/pawpal-uploads/profile_images/${imgPath}`;
        }

        return {
          ...item,
          id: realId,
          name: item.name || item.fullName || "Care Provider",
          profileImageUrl: finalImageUrl,
          rating:
            item.rating !== null && item.rating !== undefined
              ? Number(item.rating)
              : 0,
          years_of_experience:
            Number(item.years_of_experience || item.yearsOfExperience) || 0,
          title: item.title || "Pet Specialist",
        };
      });

      if (sortOption === "rating") {
        processedData.sort((a, b) => b.rating - a.rating);
      }

      if (sortOption === "experience") {
        processedData.sort(
          (a, b) => b.years_of_experience - a.years_of_experience
        );
      }

      setSitters(processedData);
    } catch (error) {
      console.error("Care Fetch Error:", error);
      setSitters([]);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedPet, selectedServices, selectedSkills, sortOption]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      loadData();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [loadData]);

  const handleFilterToggle = (value, currentArray, setFn) => {
    if (searchTerm !== "") setSearchTerm("");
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
                  <label
                    key={item}
                    className="flex items-center gap-3 cursor-pointer py-1.5 group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPet.includes(item)}
                      onChange={() =>
                        handleFilterToggle(
                          item,
                          selectedPet,
                          setSelectedPet
                        )
                      }
                      className="w-5 h-5 accent-[#B59ECC] rounded border-gray-300"
                    />
                    <span
                      className={`text-[14px] transition-colors ${
                        selectedPet.includes(item)
                          ? "text-[#B59ECC] font-bold"
                          : "text-[#363636] group-hover:text-[#B59ECC]"
                      }`}
                    >
                      {item}
                    </span>
                  </label>
                ))}
              </FilterGroup>

              <hr className="border-gray-100 my-2" />

              <FilterGroup title="Services" isOpenDefault={true}>
                <div className="flex flex-col gap-1">
                  {[
                    "Pet Sitting",
                    "Pet Grooming",
                    "Pet Boarding",
                    "Pet Taxi",
                    "Pet Training",
                    "Dog Walking",
                    "Daycare",
                  ].map((item) => (
                    <label
                      key={item}
                      className="flex items-center gap-3 cursor-pointer py-1.5 group"
                    >
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(item)}
                        onChange={() =>
                          handleFilterToggle(
                            item,
                            selectedServices,
                            setSelectedServices
                          )
                        }
                        className="w-5 h-5 accent-[#B59ECC] rounded border-gray-100"
                      />
                      <span
                        className={`text-[14px] transition-colors ${
                          selectedServices.includes(item)
                            ? "text-[#B59ECC] font-bold"
                            : "text-[#363636] group-hover:text-[#B59ECC]"
                        }`}
                      >
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
              </FilterGroup>

              <hr className="border-gray-100 my-2" />

              <FilterGroup title="Special Skills" isOpenDefault={false}>
                {["Medical Condition", "Giving Medications"].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 cursor-pointer py-1.5 group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(item)}
                      onChange={() =>
                        handleFilterToggle(
                          item,
                          selectedSkills,
                          setSelectedSkills
                        )
                      }
                      className="w-5 h-5 accent-[#B59ECC] rounded border-gray-300"
                    />
                    <span
                      className={`text-[14px] transition-colors ${
                        selectedSkills.includes(item)
                          ? "text-[#B59ECC] font-bold"
                          : "text-[#363636] group-hover:text-[#B59ECC]"
                      }`}
                    >
                      {item}
                    </span>
                  </label>
                ))}
              </FilterGroup>
            </div>
          </aside>

          <main className="flex-1 w-full pb-10">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative w-full sm:w-[68%]">
                <Search
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />

                <input
                  type="text"
                  placeholder="Search by name, title or skills..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);

                    if (e.target.value !== "") {
                      setSelectedPet([]);
                      setSelectedServices([]);
                      setSelectedSkills([]);
                    }
                  }}
                  className="w-full h-[52px] pl-12 pr-6 rounded-full border border-gray-100 focus:border-[#B59ECC] outline-none text-[15px] transition-all shadow-sm"
                />
              </div>

              <div className="relative w-full sm:w-[32%]">
                <select
                  value={sortOption}
                  className="w-full h-[52px] px-6 rounded-full border border-gray-100 outline-none bg-white cursor-pointer font-bold text-[14px] appearance-none focus:border-[#B59ECC]"
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="">Sort by</option>
                  <option value="rating">Top Rated ⭐</option>
                  <option value="experience">Most Experienced 🏆</option>
                </select>

                <ChevronDown
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={16}
                />
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4">
                <Loader2
                  className="animate-spin text-[#B59ECC]"
                  size={48}
                />
                <p className="text-gray-400 font-medium">
                  Finding the best sitters for you...
                </p>
              </div>
            ) : sitters.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
                {sitters.map((sitter) => (
                  <SitterCard key={sitter.id} sitter={sitter} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-[#FCFAFA] rounded-[32px] border-2 border-dashed border-gray-200">
                <div className="text-5xl mb-4">🐾</div>
                <p className="text-gray-400 text-lg font-medium">
                  We couldn't find any sitters matching your filters.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const FilterGroup = ({
  title,
  children,
  isOpenDefault = false,
}) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);

  return (
    <div className="flex flex-col">
      <div
        className="flex justify-between items-center py-2.5 cursor-pointer group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-[15px] font-bold text-[#363636] group-hover:text-[#B59ECC] transition-colors">
          {title}
        </span>

        {isOpen ? (
          <ChevronUp
            size={16}
            className="text-[#B59ECC]"
          />
        ) : (
          <ChevronDown
            size={16}
            className="text-gray-400"
          />
        )}
      </div>

      {isOpen && (
        <div className="flex flex-col pb-3 animate-in fade-in duration-300">
          {children}
        </div>
      )}
    </div>
  );
};