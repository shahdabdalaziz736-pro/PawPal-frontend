import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllVideos } from "../../services/api";
import VideoCard from "../../pages/videos/VideoCard";
import pawIcon from "../../assets/images/logo.svg";
import { Loader2 } from "lucide-react";

const VideoFrame = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecommendedVideos = async () => {
      try {
        setLoading(true);
        const response = await getAllVideos();
        let data = Array.isArray(response) ? response : response?.data || [];

        // ✅ ترتيب الفيديوهات حسب الأكثر مشاهدة (أو ريفيو)
        const sortedData = [...data].sort((a, b) => (b.views || 0) - (a.views || 0));
        
        // عرض أول 4 فيديوهات لتطابق تصميم الـ Grid في الصورة
        setVideos(sortedData.slice(0, 4));
      } catch (error) {
        console.error("Error fetching recommended videos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendedVideos();
  }, []);

  return (
    <section className="py-16 px-6 md:px-12 lg:px-24 bg-white w-full">
      <div className="max-w-[1300px] mx-auto">
        
        {/* Header Section: Matches Image Exactly */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-[32px] md:text-[42px] font-bold text-[#363636]">
              Pet Learning Videos
            </h2>
            {/* اللوجو بلونه الأصلي وبدون أي فلاتر */}
            <img 
              src={pawIcon} 
              alt="Paw" 
              className="w-10 h-10 object-contain" 
            />
          </div>
          <p className="text-[#666] text-[18px] md:text-[20px] max-w-[700px] leading-relaxed ml-1">
            Helpful tips, expert trainers, and fun lessons - everything you 
            need to care for your pets with confidence.
          </p>
        </div>

        {/* Sub-heading */}
        <h3 className="text-[28px] md:text-[36px] font-bold text-[#363636] mb-8">
          Recommended Videos
        </h3>

        {/* Videos Grid: 4 Columns */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-[#B59ECC]" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {videos.length > 0 ? (
              videos.map((video) => (
                <VideoCard 
                  key={video.id} 
                  video={video} 
                  onClick={() => {
                    const videoId = video.videoId || video.video_id;
                    if (videoId) window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank");
                  }} 
                />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-400">No videos found.</p>
            )}
          </div>
        )}

        {/* View All Button: Styled like the image */}
        <div className="flex justify-center mt-10">
          <button 
            onClick={() => navigate("/videos")}
            className="w-full md:max-w-[480px] h-[60px] bg-[#434D4B] text-white text-[20px] rounded-xl font-medium shadow-md hover:bg-[#353d3b] transition-all duration-200"
          >
            View All Videos
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoFrame;