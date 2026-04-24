import { useState, useEffect } from "react";
import { getAllVideos } from "../../services/api";
import VideoCard from "./VideoCard";
import Footer from "../../components/layout/Footer";
import { Search, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

const VideoLibrary = () => {
  const [allVideos, setAllVideos] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPet, setSelectedPet] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [selectedDuration, setSelectedDuration] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState([]);
  const [sortOption, setSortOption] = useState("");

  // جيب كل الفيديوهات مرة واحدة
  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const response = await getAllVideos();
        const data = Array.isArray(response) ? response : response?.data || [];
        setAllVideos(data);
        setVideos(data);
      } catch (error) {
        console.error("VideoLibrary Error:", error);
        setAllVideos([]);
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // فلترة محلية - بتدور على camelCase و snake_case مع بعض
  useEffect(() => {
    let result = [...allVideos];

    // Search
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      result = result.filter((v) => {
        const title = (v.title || "").toLowerCase();
        const channel = (v.channelName || v.channel_name || "").toLowerCase();
        const cat = (v.category || "").toLowerCase();
        return (
          title.includes(term) || channel.includes(term) || cat.includes(term)
        );
      });
    }

    // Pet filter ← petType أو pet_type
    if (selectedPet.length > 0) {
      result = result.filter((v) => {
        const petType = (v.petType || v.pet_type || "").toLowerCase();
        return selectedPet.some((p) => petType.includes(p.toLowerCase()));
      });
    }

    // Category filter ← category
    if (selectedCategory.length > 0) {
      result = result.filter((v) => {
        const cat = (v.category || "").toLowerCase();
        return selectedCategory.some((c) => cat === c.toLowerCase());
      });
    }

    // Language filter ← language
    if (selectedLanguage.length > 0) {
      result = result.filter((v) => {
        const lang = (v.language || "").toLowerCase();
        return selectedLanguage.some((l) => lang === l.toLowerCase());
      });
    }

    // Duration filter ← duration (بالدقايق)
    if (selectedDuration.length > 0) {
      result = result.filter((v) => {
        const mins = parseInt(v.duration) || 0;
        return selectedDuration.some((range) => {
          if (range === "Less 5 minutes") return mins < 5;
          if (range === "5 - 15 minutes") return mins >= 5 && mins <= 15;
          if (range === "More 15 minutes") return mins > 15;
          return false;
        });
      });
    }

    // Sort ← publishedAt أو published_at
    if (sortOption === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.publishedAt || b.published_at) -
          new Date(a.publishedAt || a.published_at),
      );
    } else if (sortOption === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.publishedAt || a.published_at) -
          new Date(b.publishedAt || b.published_at),
      );
    } else if (sortOption === "popular") {
      result.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
    } else if (sortOption === "commented") {
      result.sort((a, b) => (b.commentCount || 0) - (a.commentCount || 0));
    } else if (sortOption === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    setVideos(result);
  }, [
    allVideos,
    searchTerm,
    selectedPet,
    selectedCategory,
    selectedLanguage,
    selectedDuration,
    sortOption,
  ]);

  const handleFilterToggle = (value, currentArray, setFn) => {
    setFn(
      currentArray.includes(value)
        ? currentArray.filter((v) => v !== value)
        : [...currentArray, value],
    );
  };

  const handleVideoClick = (video) => {
    const videoId = video.videoId || video.video_id;
    if (videoId) {
      window.open(
        `https://www.youtube.com/watch?v=${videoId}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans overflow-x-hidden">
      <div className="w-full px-4 md:px-8 min-h-[100vh] flex flex-col">
        <div className="flex flex-col md:flex-row gap-6 pt-10 items-start">
          {/* Sidebar */}
          <aside className="w-full md:w-[280px] shrink-0 md:sticky md:top-10 h-fit">
            <div className="bg-[#FCFAFA] rounded-[24px] border border-gray-100 shadow-sm p-5">
              <FilterGroup title="Pet" isOpenDefault={true}>
                {["Dog", "Cat"].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 cursor-pointer py-1.5"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPet.includes(item)}
                      onChange={() =>
                        handleFilterToggle(item, selectedPet, setSelectedPet)
                      }
                      className="w-5 h-5 accent-[#B59ECC] rounded border-gray-300"
                    />
                    <span
                      className={`text-[14px] ${selectedPet.includes(item) ? "text-[#B59ECC] font-bold" : "text-[#363636]"}`}
                    >
                      {item}
                    </span>
                  </label>
                ))}
              </FilterGroup>

              <hr className="border-gray-100 my-2" />

              <FilterGroup title="Category" isOpenDefault={true}>
                {[
                  "Training",
                  "Grooming",
                  "Health",
                  "Nutrition",
                  "General Tips",
                ].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 cursor-pointer py-1.5"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategory.includes(item)}
                      onChange={() =>
                        handleFilterToggle(
                          item,
                          selectedCategory,
                          setSelectedCategory,
                        )
                      }
                      className="w-5 h-5 accent-[#B59ECC] rounded border-gray-300"
                    />
                    <span
                      className={`text-[14px] ${selectedCategory.includes(item) ? "text-[#B59ECC] font-bold" : "text-[#363636]"}`}
                    >
                      {item}
                    </span>
                  </label>
                ))}
              </FilterGroup>

              <hr className="border-gray-100 my-2" />

              <FilterGroup title="Language" isOpenDefault={true}>
                {["Arabic", "English"].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-3 cursor-pointer py-1.5"
                  >
                    <input
                      type="checkbox"
                      checked={selectedLanguage.includes(item)}
                      onChange={() =>
                        handleFilterToggle(
                          item,
                          selectedLanguage,
                          setSelectedLanguage,
                        )
                      }
                      className="w-5 h-5 accent-[#B59ECC] rounded border-gray-300"
                    />
                    <span
                      className={`text-[14px] ${selectedLanguage.includes(item) ? "text-[#B59ECC] font-bold" : "text-[#363636]"}`}
                    >
                      {item}
                    </span>
                  </label>
                ))}
              </FilterGroup>
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1 w-full pb-10">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative w-full sm:w-[68%]">
                <Search
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search for videos, categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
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
                  <option value="popular">Most Popular</option>
                  <option value="commented">Most Commented</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
                <ChevronDown
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={16}
                />
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4">
                <Loader2 className="animate-spin text-[#B59ECC]" size={48} />
                <p className="text-gray-400">Loading videos for you...</p>
              </div>
            ) : videos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {videos.map((video, index) => (
                  <VideoCard
                    key={video.id ?? index}
                    video={video}
                    onClick={() => handleVideoClick(video)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-[#FCFAFA] rounded-[32px] border-2 border-dashed border-gray-200">
                <div className="text-5xl mb-4">🎬</div>
                <p className="text-gray-400 text-lg font-medium">
                  No videos found matching your criteria.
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

const FilterGroup = ({ title, children, isOpenDefault = false }) => {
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
          <ChevronUp size={16} className="text-[#B59ECC]" />
        ) : (
          <ChevronDown size={16} className="text-gray-400" />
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

export default VideoLibrary;
