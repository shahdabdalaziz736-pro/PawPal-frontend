import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { marketService } from "../../services/marketService";
import Footer from "../../components/layout/Footer";

// /======Jana==========
// جوه ProductDetails.jsx
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";

const DetailItem = ({ label, value, color = "text-gray-500" }) => (
  <div className="flex flex-col gap-1">
    <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">
      {label}
    </span>
    <span className={`font-bold text-lg ${color}`}>{value || "N/A"}</span>
  </div>
);

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // ========Jana=======
  const { user } = useContext(AuthContext);
const currentUserEmail = user?.email; // ده اللي شفناه في الـ console وشغال

const handleAddToCart = async () => {
    if (!currentUserEmail) {
      alert("Please login first!");
      return;
    }
    
    try {
      // 1. تحضير الـ Request Body زي ما الباك مستنيه
      const requestData = {
        email: currentUserEmail,
        productId: product.id,
        quantity: quantity // بنستخدم الـ state اللي موجودة فعلاً في الكود عندك
      };

      // 2. إرسال الطلب (تأكدي أن marketService.addToCart بتنادي على الـ URL الصح)
      // ملاحظة: لو كنتِ عاملة addToCart جوه الـ service، لازم تعدليها تستقبل requestData
      await marketService.addToCart(requestData); 
      
      alert("Added to cart successfully! 🐾");
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert(error.response?.data || "Error adding to cart");
    }
  };

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("details");
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: "",
    userName: "",
    userEmail: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const calculateAverageRating = (reviews) => {
    if (!reviews || reviews.length === 0) return 0;
    const total = reviews.reduce(
      (acc, rev) => acc + (Number(rev.rating) || 0),
      0,
    );
    return (total / reviews.length).toFixed(1);
  };

  const handleToggleFavorite = async () => {
    try {
      const idToSend = product.itemId || product.id || id;
      if (isFavorite) {
        await marketService.removeFromFavorites(idToSend);
        setIsFavorite(false);
      } else {
        await marketService.addToFavorites(idToSend);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  const getReviewerName = (rev) => {
    return rev.userName || rev.name || "Anonymous";
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await marketService.addProductReview(id, newReview);

      if (response.status === 200 || response.status === 201) {
        const addedReview = {
          userName: newReview.userName,
          comment: newReview.comment,
          rating: newReview.rating,
        };

        setProduct((prev) => ({
          ...prev,
          reviews: [...(prev.reviews || []), addedReview],
        }));

        setNewReview({ rating: 5, comment: "", userName: "", userEmail: "" });
        alert("Thank you! Your review has been added. ⭐");
      }
    } catch (error) {
      console.error("Error adding review:", error);
      alert("Something went wrong. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        const response = await marketService.getProductById(id);
        if (response && response.data) {
          setProduct(response.data);
        }
      } catch (error) {
        console.error("Fetch Error:", error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProductData();
  }, [id]);

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center py-40 bg-white">
        <div className="w-12 h-12 border-4 border-[#78a19b] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-400 font-bold">Loading Product...</p>
      </div>
    );

  if (!product)
    return (
      <div className="text-center py-40">
        <h2 className="text-3xl font-bold text-red-400 mb-4">
          Product Not Found
        </h2>
        <button
          onClick={() => navigate("/market")}
          className="bg-[#4A4A4A] text-white px-8 py-2 rounded-xl font-bold"
        >
          Back
        </button>
      </div>
    );

  const currentAverage = calculateAverageRating(product.reviews);

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans overflow-x-hidden">
      <main className="max-w-[1200px] mx-auto w-full px-4 md:px-10 py-10 md:py-16 flex-grow">
        {/* Main Info Section */}
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 mb-16">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-row sm:flex-col gap-3 order-2 sm:order-1">
              <div className="w-16 h-16 md:w-20 md:h-20 border-2 border-[#78a19b] rounded-xl overflow-hidden p-1 bg-[#78a19b]/10 shrink-0">
                <img
                  src={product.imageUrl || "https://via.placeholder.com/100"}
                  alt="thumb"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <div className="w-full lg:w-[450px] h-[300px] md:h-[400px] bg-[#78a19b]/40 rounded-[30px] flex items-center justify-center p-8 relative shadow-inner order-1 sm:order-2">
              <button
                onClick={handleToggleFavorite}
                className={`absolute top-6 right-6 text-3xl transition-transform active:scale-125 ${isFavorite ? "text-red-500" : "text-white"}`}
              >
                {isFavorite ? "❤️" : "♡"}
              </button>
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-h-full max-w-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="flex-1 pt-2">
            <h1 className="text-2xl md:text-3xl font-bold text-[#363636] mb-4">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[#FFB800] text-xl">★</span>
              <span className="text-gray-400 font-bold text-sm">
                ( {currentAverage} ) ( {product.reviews?.length || 0} Reviews )
              </span>
            </div>
            <p className="text-3xl font-black text-[#78a19b] mb-8">
              {product.price} EGP
            </p>
            <div className="flex items-center gap-6 mb-10">
              <span className="font-bold text-gray-700">Quantity:</span>
              <div className="flex items-center gap-5 bg-gray-50 px-6 py-2.5 rounded-full border border-gray-100">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="text-xl font-bold text-gray-400"
                >
                  ⊖
                </button>
                <span className="font-bold text-lg">
                  {quantity < 10 ? `0${quantity}` : quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="text-xl font-bold text-gray-400"
                >
                  ⊕
                </button>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-[#4A4A4A] text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all">
                Buy Now
              </button>

              <button
                onClick={handleAddToCart}
                className="bg-[#78a19b]/20 p-4 rounded-2xl text-[#78a19b] text-center"
              >
                🛒
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="w-full">
          <div className="flex border-b border-gray-100 mb-10 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab("details")}
              className={`whitespace-nowrap px-6 md:px-10 py-4 font-bold text-lg transition-all ${activeTab === "details" ? "text-[#363636] border-b-4 border-[#78a19b]" : "text-gray-300"}`}
            >
              Product Details
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`whitespace-nowrap px-6 md:px-10 py-4 font-bold text-lg transition-all ${activeTab === "reviews" ? "text-[#363636] border-b-4 border-[#78a19b]" : "text-gray-300"}`}
            >
              Reviews ({product.reviews?.length || 0})
            </button>
          </div>

          <div className="min-h-[300px]">
            {activeTab === "details" ? (
              <div className="space-y-10 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 md:gap-x-20 gap-y-6 max-w-3xl bg-gray-50/50 p-6 md:p-8 rounded-[30px]">
                  <DetailItem label="Category" value={product.category} />
                  <DetailItem label="Brand" value={product.brand} />
                  <DetailItem label="Target Pet" value={product.petType} />
                  <DetailItem
                    label="Stock Status"
                    value="In Stock"
                    color="text-green-500"
                  />
                  <DetailItem
                    label="Weight/Size"
                    value={product.size || "Standard"}
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-fadeIn">
                <div className="space-y-6">
                  {product.reviews && product.reviews.length > 0 ? (
                    product.reviews.map((rev, i) => {
                      const displayName = getReviewerName(rev);
                      return (
                        <div
                          key={i}
                          className="flex gap-4 p-5 bg-white border border-gray-100 rounded-[25px] shadow-sm"
                        >
                          <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-100 rounded-full shrink-0 overflow-hidden">
                            <img
                              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=78a19b&color=fff`}
                              alt="user"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <h4 className="font-bold text-[#363636] truncate">
                                {displayName}
                              </h4>
                              <span className="text-[#FFB800] text-xs font-bold">
                                ★ ( {rev.rating || 0} )
                              </span>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed break-words">
                              {rev.comment}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-gray-400 italic text-center py-10">
                      No reviews yet. Be the first to review!
                    </p>
                  )}
                </div>

                <div className="bg-white">
                  <h3 className="text-xl font-bold text-[#363636] mb-6">
                    Add Review
                  </h3>
                  <form onSubmit={handleSubmitReview} className="space-y-5">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">
                        Rating
                      </label>
                      <div className="flex gap-1 text-[#FFB800] text-2xl">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className="cursor-pointer hover:scale-110 transition-transform"
                            onClick={() =>
                              setNewReview({ ...newReview, rating: star })
                            }
                          >
                            {star <= newReview.rating ? "★" : "☆"}
                          </span>
                        ))}
                      </div>
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      className="w-full bg-gray-50 rounded-xl p-4 outline-none border border-transparent focus:border-[#78a19b] transition-all"
                      value={newReview.userName}
                      onChange={(e) =>
                        setNewReview({ ...newReview, userName: e.target.value })
                      }
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      className="w-full bg-gray-50 rounded-xl p-4 outline-none border border-transparent focus:border-[#78a19b] transition-all"
                      value={newReview.userEmail}
                      onChange={(e) =>
                        setNewReview({
                          ...newReview,
                          userEmail: e.target.value,
                        })
                      }
                    />
                    <textarea
                      required
                      rows="4"
                      placeholder="Share your experience with this product..."
                      className="w-full bg-gray-50 rounded-xl p-4 outline-none resize-none border border-transparent focus:border-[#78a19b] transition-all"
                      value={newReview.comment}
                      onChange={(e) =>
                        setNewReview({ ...newReview, comment: e.target.value })
                      }
                    ></textarea>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#4A4A4A] text-white py-4 rounded-xl font-bold hover:bg-black transition-all active:scale-[0.98] disabled:opacity-50"
                    >
                      {submitting ? "Submitting..." : "Post Review"}
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetails;
