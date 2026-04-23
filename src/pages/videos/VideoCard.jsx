const API_BASE_URL = "http://localhost:8092";

const VideoCard = ({ video, onClick }) => {
  // video_id أو videoId (Spring Boot بيرجع camelCase)
  const videoId = video.videoId || video.video_id;

  // الصورة: thumbnail من الداتابيز أو thumbnail يوتيوب تلقائي
  let thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  if (video.thumbnail) {
    thumbnailUrl = video.thumbnail.startsWith("http")
      ? video.thumbnail
      : `${API_BASE_URL}/pawpal-uploads/${video.thumbnail}`;
  }

  // channel_name أو channelName
  const channelName = video.channelName || video.channel_name;

  return (
    <div
      onClick={onClick}
      className="bg-[#F0EFEF] rounded-[16px] overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-200"
    >
      {/* Thumbnail - 16:9 ratio */}
      <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
        <img
          src={thumbnailUrl}
          alt={video.title || "Video"}
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
          }}
        />
        {/* Red play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="flex items-center justify-center rounded-full bg-[#FF0000] shadow-md"
            style={{ width: "52px", height: "52px" }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderTop: "9px solid transparent",
                borderBottom: "9px solid transparent",
                borderLeft: "16px solid white",
                marginLeft: "4px",
              }}
            />
          </div>
        </div>
      </div>

      {/* Card text */}
      <div className="p-3">
        <h3 className="font-bold text-[14px] text-[#363636] line-clamp-2 leading-snug mb-1">
          {video.title || "Untitled Video"}
        </h3>
        {channelName && (
          <p className="text-[12px] text-[#B59ECC] font-medium">{channelName}</p>
        )}
      </div>
    </div>
  );
};

export default VideoCard;