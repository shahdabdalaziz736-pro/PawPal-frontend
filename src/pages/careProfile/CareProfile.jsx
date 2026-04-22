import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  fetchProviderDetails,
  fetchProviderReviews,
  bookSession,
<<<<<<< HEAD
  postReview
=======
  postReview,
>>>>>>> Jana-add-get-review
} from "../../services/authService";
import { Star } from "lucide-react";

const CareProfile = () => {
  const { id } = useParams();
  const cleanId = id?.replace(":", "");
  const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";

  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [bookingData, setBookingData] = useState({
    serviceId: "",
    numPets: "",
    petKind: "",
    fromDate: "",
    toDate: "",
    startTime: "",
<<<<<<< HEAD
    endTime: ""
=======
    endTime: "",
>>>>>>> Jana-add-get-review
  });

  const [reviewData, setReviewData] = useState({
    rating: 0,
    comment: "",
    name: "",
<<<<<<< HEAD
    email: ""
=======
    email: "",
>>>>>>> Jana-add-get-review
  });

  useEffect(() => {
    const loadData = async () => {
      if (!cleanId) return;
      try {
        setLoading(true);
        const [details, reviewsData] = await Promise.all([
          fetchProviderDetails(cleanId),
<<<<<<< HEAD
          fetchProviderReviews(cleanId)
=======
          fetchProviderReviews(cleanId),
>>>>>>> Jana-add-get-review
        ]);
        setProvider(details || {});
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
<<<<<<< HEAD
    if (!path) return `https://ui-avatars.com/api/?name=User&background=ccc&color=fff`;
=======
    if (!path)
      return `https://ui-avatars.com/api/?name=User&background=ccc&color=fff`;
>>>>>>> Jana-add-get-review
    if (path.startsWith("http")) return path;
    return `${baseUrl}/pawpal-uploads/profile_images/${path}`;
  };

  const buildGalleryImage = (path) => {
    if (!path) return "/placeholder.png";
    if (path.startsWith("http")) return path;
    return `${baseUrl}/pawpal-uploads/provider_gallery/${path}`;
  };

  const handleBooking = async () => {
    try {
      await bookSession({ providerId: cleanId, ...bookingData });
      alert("Booking Request Sent Successfully 🐾");
<<<<<<< HEAD
    } catch (err) { alert(err || "Booking failed"); }
  };

=======
    } catch (err) {
      alert(err || "Booking failed");
    }
  };

  // const handleSubmitReview = async () => {
  //   if (!reviewData.rating || !reviewData.comment) {
  //     alert("Please provide a rating and a comment");
  //     return;
  //   }
  //   try {
  //     await postReview(cleanId, {
  //       rating: reviewData.rating,
  //       comment: reviewData.comment,
  //       userName: reviewData.name,
  //       userEmail: reviewData.email
  //     });

  //     const updated = await fetchProviderReviews(cleanId);
  //     setReviews(updated);
  //     setReviewData({ rating: 0, comment: "", name: "", email: "" });
  //     alert("Review Added Successfully");
  //   } catch (err) { alert(err || "Review failed"); }
  // };

  //========Jana=============
>>>>>>> Jana-add-get-review
  const handleSubmitReview = async () => {
    if (!reviewData.rating || !reviewData.comment) {
      alert("Please provide a rating and a comment");
      return;
    }
    try {
<<<<<<< HEAD
      await postReview(cleanId, {
        rating: reviewData.rating,
        comment: reviewData.comment,
        userName: reviewData.name,
        userEmail: reviewData.email
      });
      const updated = await fetchProviderReviews(cleanId);
      setReviews(updated);
      setReviewData({ rating: 0, comment: "", name: "", email: "" });
      alert("Review Added Successfully");
    } catch (err) { alert(err || "Review failed"); }
=======
      // بنبعت الـ cleanId كـ parameter أول والـ data كـ parameter تاني
      await postReview(cleanId, {
        rating: reviewData.rating,
        comment: reviewData.comment,
        // لو الباك إيند مش محتاج الاسم والإيميل (لأنه بياخدهم من التوكن) شيليهم
      });

      const updated = await fetchProviderReviews(cleanId);
      setReviews(updated);
      setReviewData({ rating: 0, comment: "", name: "", email: "" });
      alert("Review Added Successfully 🐾");
    } catch (err) {
      alert(err || "Review failed");
    }
>>>>>>> Jana-add-get-review
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-white font-sans text-[#434D4B]">
      <div className="max-w-6xl mx-auto p-4 md:p-8">
        <div className="flex flex-col lg:flex-row gap-8">
<<<<<<< HEAD
          
          {/* LEFT SIDE: Image & Booking Form */}
          <div className="lg:w-1/3 space-y-6">
            <div className="rounded-3xl overflow-hidden shadow-md">
              <img 
                src={buildImage(provider?.profileImage)} 
                alt="Provider" 
=======
          {/* LEFT SIDE: Image & Booking Form */}
          <div className="lg:w-1/3 space-y-6">
            <div className="rounded-3xl overflow-hidden shadow-md">
              <img
                src={buildImage(provider?.profileImage)}
                alt="Provider"
>>>>>>> Jana-add-get-review
                className="w-full h-[450px] object-cover"
              />
            </div>

            {/* Booking Card */}
            <div className="bg-[#CCCCCC] rounded-3xl p-6 shadow-sm">
              <h3 className="text-2xl font-semibold mb-6 text-[#333]">
                Book {provider?.name?.split(" ")[0] || "Provider"}
              </h3>
<<<<<<< HEAD
              
              <div className="space-y-4 text-[#434D4B]">
                <div>
                  <label className="text-sm font-medium mb-1 block">Service</label>
                  <select 
                    className="w-full p-3 rounded-xl border-none outline-none appearance-none bg-white text-gray-500 shadow-inner"
                    onChange={(e) => setBookingData({...bookingData, serviceId: e.target.value})}
                  >
                    <option value="">Select Service</option>
                    {provider?.services?.map(s => <option key={s.id} value={s.id}>{s.serviceName}</option>)}
=======

              <div className="space-y-4 text-[#434D4B]">
                <div>
                  <label className="text-sm font-medium mb-1 block">
                    Service
                  </label>
                  <select
                    className="w-full p-3 rounded-xl border-none outline-none appearance-none bg-white text-gray-500 shadow-inner"
                    onChange={(e) =>
                      setBookingData({
                        ...bookingData,
                        serviceId: e.target.value,
                      })
                    }
                  >
                    <option value="">Select Service</option>
                    {provider?.services?.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.serviceName}
                      </option>
                    ))}
>>>>>>> Jana-add-get-review
                  </select>
                </div>

                <div>
<<<<<<< HEAD
                  <label className="text-sm font-medium mb-1 block">Number Of Pets</label>
=======
                  <label className="text-sm font-medium mb-1 block">
                    Number Of Pets
                  </label>
>>>>>>> Jana-add-get-review
                  <select className="w-full p-3 rounded-xl border-none outline-none bg-white text-gray-500 shadow-inner">
                    <option>1 Pet</option>
                    <option>2 Pets</option>
                    <option>3+ Pets</option>
                  </select>
                </div>

                <div>
<<<<<<< HEAD
                  <label className="text-sm font-medium mb-1 block">Kind Of Pet</label>
=======
                  <label className="text-sm font-medium mb-1 block">
                    Kind Of Pet
                  </label>
>>>>>>> Jana-add-get-review
                  <select className="w-full p-3 rounded-xl border-none outline-none bg-white text-gray-500 shadow-inner">
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
<<<<<<< HEAD
                    <label className="text-sm font-medium mb-1 block">From</label>
                    <input type="date" className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 text-sm shadow-inner" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">To</label>
                    <input type="date" className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 text-sm shadow-inner" />
=======
                    <label className="text-sm font-medium mb-1 block">
                      From
                    </label>
                    <input
                      type="date"
                      className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 text-sm shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">To</label>
                    <input
                      type="date"
                      className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 text-sm shadow-inner"
                    />
>>>>>>> Jana-add-get-review
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
<<<<<<< HEAD
                    <label className="text-sm font-medium mb-1 block">Start</label>
                    <input type="time" className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 shadow-inner" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">End</label>
                    <input type="time" className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 shadow-inner" />
=======
                    <label className="text-sm font-medium mb-1 block">
                      Start
                    </label>
                    <input
                      type="time"
                      className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      End
                    </label>
                    <input
                      type="time"
                      className="w-full p-2 rounded-xl border-none outline-none bg-white text-gray-400 shadow-inner"
                    />
>>>>>>> Jana-add-get-review
                  </div>
                </div>

                <hr className="border-gray-400 my-4" />
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>Total</span>
                  <span>1000 EGP</span>
                </div>

<<<<<<< HEAD
                <button 
=======
                <button
>>>>>>> Jana-add-get-review
                  onClick={handleBooking}
                  className="w-full bg-[#434D4B] text-white py-4 rounded-xl font-bold text-xl mt-2 hover:bg-opacity-90 transition-all shadow-lg"
                >
                  Book
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Profile Details Card */}
          <div className="lg:w-2/3 bg-[#F9F9F9] rounded-3xl p-8 shadow-sm border border-gray-100">
<<<<<<< HEAD
            
            {/* Header Info */}
            <div className="flex justify-between items-start mb-8 border-b border-gray-200 pb-6">
              <div>
                <h1 className="text-4xl font-bold text-[#333] mb-1">{provider?.name}</h1>
                <p className="text-gray-500 font-medium">{provider?.title || "Dog & Cat Specialists"}</p>
                <p className="text-gray-400 text-sm">{provider?.yearsOfExperience || 5} Years Experience</p>
              </div>
              <div className="flex items-center gap-1 text-sm font-bold bg-white px-3 py-1 rounded-full shadow-sm">
                <Star size={16} className="text-yellow-400 fill-current" />
                <span>{provider?.rating || "5.0"} ( {reviews.length} Reviews )</span>
=======
            {/* Header Info */}
            <div className="flex justify-between items-start mb-8 border-b border-gray-200 pb-6">
              <div>
                <h1 className="text-4xl font-bold text-[#333] mb-1">
                  {provider?.name}
                </h1>
                <p className="text-gray-500 font-medium">
                  {provider?.title || "Dog & Cat Specialists"}
                </p>
                <p className="text-gray-400 text-sm">
                  {provider?.yearsOfExperience || 5} Years Experience
                </p>
              </div>
              <div className="flex items-center gap-1 text-sm font-bold bg-white px-3 py-1 rounded-full shadow-sm">
                <Star size={16} className="text-yellow-400 fill-current" />
                {/* <span>
                  {provider?.rating || "5.0"} ( {reviews.length} Reviews )
                </span> */}
                {/* ==Jana========= */}
                <span>
                  {provider?.rating !== undefined && provider?.rating !== null
                    ? Number(provider.rating).toFixed(1)
                    : "0.0"}{" "}
                  ( {reviews.length} Reviews )
                </span>
>>>>>>> Jana-add-get-review
              </div>
            </div>

            {/* About Section */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-4 text-[#333]">About Me</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
<<<<<<< HEAD
                {provider?.about || "I'm a caring and responsible pet sitter who truly loves animals. I focus on giving them comfort, playtime, and attention."}
=======
                {provider?.about ||
                  "I'm a caring and responsible pet sitter who truly loves animals. I focus on giving them comfort, playtime, and attention."}
>>>>>>> Jana-add-get-review
              </p>
            </section>

            {/* Services Section */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-[#333]">Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
<<<<<<< HEAD
                {(provider?.services && provider.services.length > 0) ? provider.services.map((s, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-14 h-14 bg-[#E0E0E0] rounded-full flex items-center justify-center group-hover:bg-[#d0d0d0] transition-colors">
                       <span className="text-xl">🐾</span>
                    </div>
                    <span className="text-[#434D4B] font-semibold text-lg">{s.serviceName}</span>
                  </div>
                )) : (
=======
                {provider?.services && provider.services.length > 0 ? (
                  provider.services.map((s, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-14 h-14 bg-[#E0E0E0] rounded-full flex items-center justify-center group-hover:bg-[#d0d0d0] transition-colors">
                        <span className="text-xl">🐾</span>
                      </div>
                      <span className="text-[#434D4B] font-semibold text-lg">
                        {s.serviceName}
                      </span>
                    </div>
                  ))
                ) : (
>>>>>>> Jana-add-get-review
                  <p className="text-gray-400">No services listed.</p>
                )}
              </div>
            </section>

            {/* Gallery Section */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-[#333]">Gallery</h2>
              <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {provider?.gallery?.map((img, i) => (
<<<<<<< HEAD
                  <img 
                    key={i} 
                    src={buildGalleryImage(img.imageUrl)} 
                    className="w-56 h-36 object-cover rounded-2xl flex-shrink-0 shadow-sm hover:scale-105 transition-transform cursor-pointer" 
                    alt="Work gallery" 
=======
                  <img
                    key={i}
                    src={buildGalleryImage(img.imageUrl)}
                    className="w-56 h-36 object-cover rounded-2xl flex-shrink-0 shadow-sm hover:scale-105 transition-transform cursor-pointer"
                    alt="Work gallery"
>>>>>>> Jana-add-get-review
                  />
                ))}
              </div>
            </section>

            {/* Reviews Grid */}
            <div className="grid md:grid-cols-2 gap-10 border-t border-gray-200 pt-10">
              {/* Client Review List */}
              <div>
<<<<<<< HEAD
                <h2 className="text-3xl font-bold mb-6 text-[#333]">Client Review</h2>
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  {reviews.length > 0 ? reviews.map((r, i) => (
                    <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex gap-4">
                      <img src={buildImage(null)} className="w-12 h-12 rounded-full object-cover border border-gray-100" alt="User" />
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                           <p className="font-bold text-sm text-[#333]">{r.userName || "Laila Hassan"}</p>
                           <div className="flex items-center gap-1 text-xs font-bold text-[#333]">
                             <Star size={12} className="text-yellow-400 fill-current" />
                             <span>({r.rating}.0)</span>
                           </div>
                        </div>
                        <p className="text-xs text-gray-500 leading-relaxed">{r.comment || "Trusted and professional"}</p>
                      </div>
                    </div>
                  )) : (
=======
                <h2 className="text-3xl font-bold mb-6 text-[#333]">
                  Client Review
                </h2>
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  {reviews.length > 0 ? (
                    reviews.map((r, i) => (
                      <div
                        key={i}
                        className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex gap-4"
                      >
                        <img
                          src={buildImage(null)}
                          className="w-12 h-12 rounded-full object-cover border border-gray-100"
                          alt="User"
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <p className="font-bold text-sm text-[#333]">
                              {r.userName || "Laila Hassan"}
                            </p>
                            <div className="flex items-center gap-1 text-xs font-bold text-[#333]">
                              <Star
                                size={12}
                                className="text-yellow-400 fill-current"
                              />
                              <span>({r.rating}.0)</span>
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 leading-relaxed">
                            {r.comment || "Trusted and professional"}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
>>>>>>> Jana-add-get-review
                    <p className="text-gray-400 italic">No reviews yet.</p>
                  )}
                </div>
              </div>

              {/* Add Review Form */}
              <div>
<<<<<<< HEAD
                <h2 className="text-3xl font-bold mb-6 text-[#333]">Add Review</h2>
                <div className="space-y-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-50">
                  <div>
                    <label className="text-xs font-bold text-gray-600 block mb-2">Add Your Rating</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star 
                          key={star} 
                          size={20} 
                          className={`cursor-pointer transition-colors ${reviewData.rating >= star ? 'text-yellow-400 fill-current' : 'text-gray-200'}`}
                          onClick={() => setReviewData({...reviewData, rating: star})}
=======
                <h2 className="text-3xl font-bold mb-6 text-[#333]">
                  Add Review
                </h2>
                <div className="space-y-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-50">
                  <div>
                    <label className="text-xs font-bold text-gray-600 block mb-2">
                      Add Your Rating
                    </label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={20}
                          className={`cursor-pointer transition-colors ${reviewData.rating >= star ? "text-yellow-400 fill-current" : "text-gray-200"}`}
                          onClick={() =>
                            setReviewData({ ...reviewData, rating: star })
                          }
>>>>>>> Jana-add-get-review
                        />
                      ))}
                    </div>
                  </div>
                  <div>
<<<<<<< HEAD
                    <label className="text-sm font-semibold text-gray-700 block mb-1">Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter Your Name"
                      className="w-full p-3 rounded-xl border border-gray-100 bg-[#F9F9F9] outline-none focus:border-gray-300 transition-all"
                      value={reviewData.name}
                      onChange={(e) => setReviewData({...reviewData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 block mb-1">Email</label>
                    <input 
                      type="email" 
                      placeholder="Enter Your Email"
                      className="w-full p-3 rounded-xl border border-gray-100 bg-[#F9F9F9] outline-none focus:border-gray-300 transition-all"
                      value={reviewData.email}
                      onChange={(e) => setReviewData({...reviewData, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 block mb-1">Write Your Review</label>
                    <textarea 
                      placeholder="Write Here..."
                      className="w-full p-3 rounded-xl border border-gray-100 bg-[#F9F9F9] h-28 resize-none outline-none focus:border-gray-300 transition-all"
                      value={reviewData.comment}
                      onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                    />
                  </div>
                  <button 
=======
                    <label className="text-sm font-semibold text-gray-700 block mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Your Name"
                      className="w-full p-3 rounded-xl border border-gray-100 bg-[#F9F9F9] outline-none focus:border-gray-300 transition-all"
                      value={reviewData.name}
                      onChange={(e) =>
                        setReviewData({ ...reviewData, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 block mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="Enter Your Email"
                      className="w-full p-3 rounded-xl border border-gray-100 bg-[#F9F9F9] outline-none focus:border-gray-300 transition-all"
                      value={reviewData.email}
                      onChange={(e) =>
                        setReviewData({ ...reviewData, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 block mb-1">
                      Write Your Review
                    </label>
                    <textarea
                      placeholder="Write Here..."
                      className="w-full p-3 rounded-xl border border-gray-100 bg-[#F9F9F9] h-28 resize-none outline-none focus:border-gray-300 transition-all"
                      value={reviewData.comment}
                      onChange={(e) =>
                        setReviewData({
                          ...reviewData,
                          comment: e.target.value,
                        })
                      }
                    />
                  </div>
                  <button
>>>>>>> Jana-add-get-review
                    onClick={handleSubmitReview}
                    className="w-full bg-[#434D4B] text-white py-3 rounded-xl font-bold text-lg hover:bg-[#353d3b] transition-all shadow-md"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
<<<<<<< HEAD

=======
>>>>>>> Jana-add-get-review
          </div>
        </div>
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default CareProfile;
=======
export default CareProfile;
>>>>>>> Jana-add-get-review
