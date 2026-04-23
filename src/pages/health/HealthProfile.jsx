import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  fetchHealthProviderDetails as fetchProviderDetails,
  fetchHealthProviderReviews as fetchProviderReviews,
  bookHealthSession as bookSession,
  postHealthReview as postReview
} from "../../services/authService";
import { Star, MapPin } from "lucide-react";

const HealthProfile = () => {
  const { id } = useParams();
  const cleanId = id?.replace(":", "");
  const { t } = useTranslation();
  const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";

  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

 const [bookingData, setBookingData] = useState({
  booking_date: "", // بدلاً من fromDate
  pet_kind: "",    // بدلاً من petKind
  sympotoms: "",   // بدلاً من symptoms
  notes: "",
  price: "1500",   // السعر ثابت أو متغير
  vet_id: cleanId, // ربط الحجز بالدكتور
});
  const [reviewData, setReviewData] = useState({
  rating: 0,
  comment: "", 
  name: "",    
  email: ""    
});

  useEffect(() => {
    const loadData = async () => {
      if (!cleanId) return;
      try {
        setLoading(true);
        const [details, reviewsData] = await Promise.all([
          fetchProviderDetails(cleanId),
          fetchProviderReviews(cleanId)
        ]);
        setProvider(details);
        setReviews(Array.isArray(reviewsData) ? reviewsData : []);
      } catch (err) {
        console.error("Error loading profile:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [cleanId]);

  const buildImage = (path) => {
    if (!path) return `https://ui-avatars.com/api/?name=Vet&background=ccc&color=fff`;
    if (path.startsWith("http")) return path;
    return `${baseUrl}/pawpal-uploads/profile_images/${path}`;
  };

  const handleBooking = async () => {
    try {
      await bookSession({ providerId: cleanId, ...bookingData });
      alert("Booking Request Sent Successfully 🐾");
    } catch (err) { alert(err || "Booking failed"); }
  };

const handleSubmitReview = async () => {
  // التأكد من الحقول المطلوبة (reviewer_name هو الاسم في الداتابيز عندك)
  if (!reviewData.rating || !reviewData.comment.trim() || !reviewData.name.trim()) {
    alert("Please fill all fields");
    return;
  }

  try {
    // 1. الإرسال للباكيند
    await postReview(cleanId, {
      rating: reviewData.rating,
      comment: reviewData.comment,
      reviewer_name: reviewData.name, // المسمى اللي الداتابيز مستنياه
      userEmail: reviewData.email
    });

    // 2. جلب البيانات فوراً بعد الحفظ
    const updatedData = await fetchProviderReviews(cleanId);
    
    // 3. تحديث الـ State (تأكدي من المسميات r.reviewer_name في العرض)
    // بنستخدم Array.isArray عشان نضمن إن الداتا مصفوفة ومفيش Nesting Error
    setReviews(Array.isArray(updatedData) ? updatedData : (updatedData?.data || []));

    // 4. تصفير الفورم
    setReviewData({ rating: 0, comment: "", name: "", email: "" });
    
    alert("Success! Review added.");
  } catch (err) {
    console.error("Submit Error:", err);
    alert("There is a nesting error in backend, check console.");
  }
};
  if (loading) return <div className="p-20 text-center text-gray-400 text-xl animate-pulse font-bold">Loading Profile...</div>;
  if (!provider) return <div className="p-20 text-center text-red-500 font-bold">Provider Not Found</div>;

  return (
    <div className="min-h-screen bg-white font-sans text-[#333]">
      <div className="max-w-7xl mx-auto p-4 md:p-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* LEFT SIDE: Image & Gray Booking Form */}
          <div className="lg:w-[350px] space-y-6">
            <div className="rounded-[30px] overflow-hidden shadow-sm">
              <img 
                src={buildImage(provider?.profileImage)} 
                alt={provider?.name} 
                className="w-full h-[380px] object-cover"
              />
            </div>

            {/* Gray Booking Card from Image */}
            <div className="bg-[#D9D9D9] rounded-[30px] p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-6 text-[#333]">
                Book {provider?.name?.split(" ")[0] || "Doctor"}
              </h3>
              

              
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-bold mb-1 block text-gray-600 uppercase">Kind Of Pet</label>
                  <select 
                    className="w-full p-3 rounded-xl border-none outline-none bg-white text-gray-400 text-sm"
                    onChange={(e) => setBookingData({...bookingData, petKind: e.target.value})}
                  >
                    <option value="">Select Pet Type</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold mb-1 block text-gray-600 uppercase">Select Symptoms</label>
                  <select 
                    className="w-full p-3 rounded-xl border-none outline-none bg-white text-gray-400 text-sm"
                    onChange={(e) => setBookingData({...bookingData, symptoms: e.target.value})}
                  >
                    <option value="">General Check-up</option>
                    <option value="Fever">Fever</option>
                    <option value="Injury">Injury</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold mb-1 block text-gray-600 uppercase">Additional Notes</label>
                  <textarea 
                    placeholder="Add any other symptoms or concerns..."
                    className="w-full p-3 rounded-xl border-none outline-none bg-white text-gray-400 text-sm h-24 resize-none"
                    onChange={(e) => setBookingData({...bookingData, notes: e.target.value})}
                  />
                </div>

                <div>
                   <label className="text-[11px] font-bold mb-1 block text-gray-600 uppercase">Size</label>
                   <select className="w-full p-3 rounded-xl border-none outline-none bg-white text-gray-400 text-sm">
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-bold mb-1 block text-gray-600 uppercase">Date</label>
                    <input type="date" className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 text-xs" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold mb-1 block text-gray-600 uppercase">Time</label>
                    <input type="time" className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 text-xs" />
                  </div>
                </div>

<hr className="border-gray-400 my-4" />
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>Total</span>
                  <span>1500 EGP</span>
                </div>


                <button 
                  onClick={handleBooking}
                  className="w-full bg-[#4A5452] text-white py-3 rounded-xl font-bold text-lg mt-4 hover:bg-[#3d4543] transition-all"
                >
                  Book
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: White Details Section */}
          <div className="lg:w-2/3 bg-[#F9F9F9] rounded-3xl p-8 shadow-sm border border-gray-100">
            
            {/* Header Info */}
            <div className="flex justify-between items-start mb-8 border-b border-gray-200 pb-6">
              <div>
                <h1 className="text-4xl font-bold text-[#333] mb-1">{provider?.name}</h1>
                <p className="text-gray-500 font-medium">{provider?.title || "Dog & Cat Specialists"}</p>
                <p className="text-gray-400 font-medium">+{provider?.yearsOfExperience || "10"} Years Experience</p>
              </div>
              <div className="flex items-center gap-1 text-sm font-bold">
                <Star size={18} className="text-yellow-400 fill-current" />
                <span className="text-gray-400 font-medium">( {provider?.rating?.toFixed(1) || "5.0"} ) ( {reviews.length} Reviews )</span>
              </div>
            </div>

            {/* About Me Section */}
            <section className="mb-10">
              <h2 className="text-2xl font-bold mb-4">About Me</h2>
              <p className="text-gray-600 leading-relaxed">
                {provider?.about || "I'm a dedicated veterinarian committed to keeping pets healthy and happy. I provide compassionate care, from routine check-ups and vaccinations to emergency treatments."}
              </p>
            </section>

            {/* Services Section */}
          {/* Services Section */}
<section className="mb-12">
  <h2 className="text-3xl font-bold mb-8 text-[#434D4B]">Services</h2>
  
  <div className="flex flex-wrap gap-x-12 gap-y-8">
    {/* التحقق من وجود القيمة في حقل category مباشرة */}
    {provider?.category ? (
      <div className="flex items-center gap-4 group">
        {/* الدائرة الرمادية والأيقونة الثابتة */}
        <div className="w-16 h-16 bg-[#E0E0E0] rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-sm">
          <span className="text-2xl text-[#434D4B]">🐾</span>
        </div>
        
        {/* عرض النص الموجود في حقل category (مثل Health) */}
        <span className="text-[#434D4B] font-bold text-xl tracking-tight capitalize">
          {provider.category}
        </span>
      </div>
    ) : (
      /* تظهر في حال كان الحقل فارغاً في الداتابيز */
      <p className="text-gray-400 italic ml-2 leading-relaxed">
        No services added yet.
      </p>
    )}
  </div>
</section>

            {/* Location Section */}
           {/* Location Section */}
<section className="mb-12">
  <h2 className="text-2xl font-bold mb-4 text-[#333]">Location</h2>
  
  {/* حاوية الخريطة - بتفتح اللينك اللي في الداتابيز عند الضغط */}
  <div 
    onClick={() => {
      if (provider?.locationUrl) {
        window.open(provider.locationUrl, '_blank');
      } else {
        alert("Location link not available for this provider");
      }
    }}
    className="w-full h-52 bg-[#F0F0F0] rounded-[24px] overflow-hidden relative shadow-sm border border-gray-200 cursor-pointer group transition-all"
  >
    {/* طبقة تفاعلية تظهر عند تمرير الماوس (Hover) */}
    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all flex items-center justify-center z-10">
      <div className="bg-white px-5 py-2.5 rounded-full shadow-xl flex items-center gap-2 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <MapPin size={18} className="text-red-500" />
        <span className="text-sm font-bold text-gray-700">View on Google Maps</span>
      </div>
    </div>

    {/* محتوى البوكس (تصميم بديل للخريطة بما إن الـ iframe ممنوع) */}
    <div className="w-full h-full flex flex-col items-center justify-center relative p-6">
       {/* أيقونة Map Pin كبيرة في النص */}
       <div className="bg-white p-4 rounded-full shadow-inner mb-3">
          <MapPin size={40} className="text-[#4A5452]" />
       </div>
       
       {/* عرض العنوان النصي لو موجود */}
       <p className="text-[#4A5452] font-semibold text-center px-4">
          {provider?.address || "Click to open location"}
       </p>
       
       <p className="text-gray-400 text-xs mt-2 italic">
         {provider?.locationUrl ? "Opens in a new tab" : "No link provided"}
       </p>
    </div>
  </div>
</section>
            {/* Reviews Grid */}
           <div className="grid md:grid-cols-2 gap-10 border-t border-gray-200 pt-10">
 
 
 {/* Client Review List */}
<div className="flex-1">
  <h2 className="text-3xl font-bold mb-6 text-[#333]">Client Review</h2>
  <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 no-scrollbar">
    {reviews && reviews.length > 0 ? (
      reviews.map((r, i) => (
        <div
          key={i}
          className="bg-white p-4 rounded-2xl shadow-md border border-gray-100 flex gap-4 items-center transform transition-all hover:scale-[1.01]"
        >
          {/* صورة المستخدم المستعارة */}
          <img
            src={`https://ui-avatars.com/api/?name=${r.reviewer_name || 'User'}&background=B59ECC&color=fff`}
            className="w-12 h-12 rounded-full object-cover border border-gray-100 shadow-sm"
            alt="User"
          />
          
          <div className="flex-1">
            <div className="flex justify-between items-center mb-0.5">
              {/* اسم المراجع من قاعدة البيانات */}
              <p className="font-bold text-[14px] text-[#333]">
                {r.reviewer_name || "Anonymous User"}
              </p>
              
              {/* التقييم بالنجوم كما في الصورة */}
              <div className="flex items-center gap-1 text-[12px] font-bold text-[#333]">
                <Star size={12} className="text-yellow-400 fill-current" />
                <span>({r.rating || 0}.0)</span>
              </div>
            </div>
            
            {/* نص التعليق من قاعدة البيانات */}
            <p className="text-[13px] text-gray-500 font-medium leading-tight">
              {r.comment || "Trusted and professional"}
            </p>
          </div>
        </div>
      ))
    ) : (
      <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
        <p className="text-gray-400 italic">No reviews yet. Be the first to review!</p>
      </div>
    )}
  </div>
</div>
{/* Add Review Form Section */}
<div>
  <h2 className="text-3xl font-bold mb-6 text-[#333]">Add Review</h2>
  <div className="space-y-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-50">
    
    {/* Rating Stars */}
    <div>
      <label className="text-xs font-bold text-gray-600 block mb-2 uppercase tracking-wide">
        Add Your Rating
      </label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={20}
            className={`cursor-pointer transition-all duration-200 ${
              reviewData.rating >= star 
                ? "text-yellow-400 fill-current scale-110" 
                : "text-gray-200 hover:text-gray-300"
            }`}
            onClick={() => setReviewData({ ...reviewData, rating: star })}
          />
        ))}
      </div>
    </div>

    {/* Name Input */}
    <div>
      <label className="text-sm font-semibold text-gray-700 block mb-1">Name</label>
      <input
        type="text"
        placeholder="Enter Your Name"
        className="w-full p-3 rounded-xl border border-gray-100 bg-[#F9F9F9] outline-none focus:border-gray-300 focus:bg-white transition-all text-gray-700"
        value={reviewData.name}
        onChange={(e) => setReviewData({ ...reviewData, name: e.target.value })}
      />
    </div>

    {/* Email Input */}
    <div>
      <label className="text-sm font-semibold text-gray-700 block mb-1">Email</label>
      <input
        type="email"
        placeholder="Enter Your Email"
        className="w-full p-3 rounded-xl border border-gray-100 bg-[#F9F9F9] outline-none focus:border-gray-300 focus:bg-white transition-all text-gray-700"
        value={reviewData.email}
        onChange={(e) => setReviewData({ ...reviewData, email: e.target.value })}
      />
    </div>

    {/* Review Textarea */}
    <div>
      <label className="text-sm font-semibold text-gray-700 block mb-1">Write Your Review</label>
      <textarea
        placeholder="How was your experience with the doctor?..."
        className="w-full p-3 rounded-xl border border-gray-100 bg-[#F9F9F9] h-28 resize-none outline-none focus:border-gray-300 focus:bg-white transition-all text-gray-700"
        value={reviewData.comment}
        onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
      />
    </div>

    {/* Submit Button */}
    <button
      onClick={handleSubmitReview}
      className="w-full bg-[#434D4B] text-white py-3 rounded-xl font-bold text-lg hover:bg-[#353d3b] hover:shadow-lg active:scale-[0.98] transition-all shadow-md mt-2"
    >
      Submit
    </button>
  </div>
</div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthProfile;