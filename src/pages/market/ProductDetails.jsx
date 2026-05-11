import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { marketService } from '../../services/marketService';
import { checkoutService } from '../../services/checkoutService'; // إضافة ملف السيرفس الجديد
import { AuthContext } from '../../context/AuthContext'; 
import Footer from '../../components/layout/Footer';

const DetailItem = ({ label, value, color = "text-gray-500" }) => (
  <div className="flex flex-col gap-1">
    <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">{label}</span>
    <span className={`font-bold text-lg ${color}`}>{value || 'N/A'}</span>
  </div>
);

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { user, isAuthenticated, isInitialLoad } = useContext(AuthContext); 
  
  const getUserId = () => {
    if (user?.id) return user.id;
    if (user?.userId) return user.userId;
    const savedId = localStorage.getItem("userId");
    return savedId;
  };

  const currentUserId = getUserId();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', name: '', email: '' });

  // التعديل هنا: المسميات تطابق الـ Request في الـ Spring Boot
  const [newReview, setNewReview] = useState({ 
    rating: 5, 
    comment: '', 
    userName: '', 
    userEmail: '' 
  });
  const [submitting, setSubmitting] = useState(false);

  const calculateAverageRating = (reviews) => {
    if (!reviews || reviews.length === 0) return 0;
    const total = reviews.reduce((acc, rev) => acc + (Number(rev.rating) || 0), 0);
    return (total / reviews.length).toFixed(1);
  };

  // --- التعديل هنا لاستخدام checkoutService ---
  const handleAddToCart = async () => {
    if (isInitialLoad) return;
    
    // التحقق من التوكن
    const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
    
    if (!currentUserId && !token) {
      alert("Please login first to add items to your cart! 🐾");
      navigate('/login');
      return;
    }

    try {
      setIsAdding(true);
      const finalUserId = currentUserId || localStorage.getItem("userId");
      
      if (!finalUserId) {
        alert("Session expired. Please login again.");
        navigate('/login');
        return;
      }

      // استخدام السيرفس الجديد المنظم
      await checkoutService.addToCart(finalUserId, product.id, quantity);
      alert(`🎉 Added ${quantity} of ${product.name} to your cart!`);
    } catch (error) {
      console.error("Cart Error:", error);
      const errorMsg = error.message || "Failed to add to cart. Please try again!";
      alert(errorMsg);
    } finally {
      setIsAdding(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!currentUserId) {
      alert("Please login to manage your favorites. ❤️");
      return;
    }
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
    return rev.userName || rev.name || rev.user || "Anonymous";
    // الترتيب الصحيح لاستلام الاسم من الباك إند
    return rev.userName || rev.name || "Anonymous";
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // إرسال الـ newReview (الذي يحتوي الآن على userName و userEmail)
      const response = await marketService.addProductReview(id, newReview);
      
      if (response.status === 200 || response.status === 201) {
        const addedReview = { 
          userName: newReview.name,
          name: newReview.name,
          userName: newReview.userName, 
          comment: newReview.comment, 
          rating: newReview.rating 
        };

        setProduct(prev => ({
          ...prev,
          reviews: [...(prev.reviews || []), addedReview]
        }));
        
        // إعادة تهيئة الفورم بالمسميات الجديدة
        setNewReview({ rating: 5, comment: '', userName: '', userEmail: '' });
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
        if (!id) throw new Error("No product ID found");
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

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-40 bg-white">
      <div className="w-12 h-12 border-4 border-[#78a19b] border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-gray-400 font-bold">Loading Product...</p>
    </div>
  );

  if (!product) return (
    <div className="text-center py-40">
      <h2 className="text-3xl font-bold text-red-400 mb-4">Oops! Product Not Found</h2>
      <button onClick={() => navigate('/market')} className="bg-[#4A4A4A] text-white px-8 py-2 rounded-xl font-bold hover:bg-black transition-all">
        Back to Market
      </button>
    </div>
  );

  const currentAverage = calculateAverageRating(product.reviews);

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <main className="max-w-[1200px] mx-auto w-full px-6 md:px-10 py-10 md:py-16 flex-grow">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 mb-16">
          <div className="flex gap-4">
            <div className="flex flex-col gap-3">
              <div className="w-16 h-16 md:w-20 md:h-20 border-2 border-[#78a19b] rounded-xl overflow-hidden p-1 bg-[#78a19b]/10">
                <img src={product.imageUrl || 'https://via.placeholder.com/100'} alt="thumb" className="w-full h-full object-contain" />
              </div>
            </div>
            
            <div className="w-full md:w-[450px] h-[300px] md:h-[400px] bg-[#78a19b]/40 rounded-[30px] flex items-center justify-center p-8 md:p-12 relative shadow-inner">
              <button 
                onClick={handleToggleFavorite}
                className={`absolute top-6 right-6 text-3xl transition-all hover:scale-125 ${isFavorite ? 'text-red-500' : 'text-white drop-shadow-md'}`}
              >
                {isFavorite ? '❤️' : '♡'}
              </button>
              <img src={product.imageUrl} alt={product.name} className="max-h-full max-w-full object-contain drop-shadow-2xl" />
            </div>
          </div>

          <div className="flex-1 pt-2">
            <h1 className="text-3xl font-bold text-[#363636] mb-4">{product.name}</h1>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[#FFB800] text-xl">★</span>
              <span className="text-gray-400 font-bold text-sm">
                ( {currentAverage} ) ( {product.reviews?.length || 0} Reviews )
              </span>
            </div>
            <p className="text-3xl font-black text-[#78a19b] mb-8">{product.price} EGP</p>
            <div className="flex items-center gap-6 mb-10">
              <span className="font-bold text-gray-700">Quantity:</span>
              <div className="flex items-center gap-5 bg-gray-50 px-6 py-2.5 rounded-full border border-gray-100">
                <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="text-xl font-bold text-gray-400">⊖</button>
                <span className="font-bold text-lg">{quantity < 10 ? `0${quantity}` : quantity}</span>
                <button onClick={() => setQuantity(q => q+1)} className="text-xl font-bold text-gray-400">⊕</button>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="flex-1 bg-[#4A4A4A] text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-lg active:scale-95">
                Buy Now
              </button>
              
              <button 
                onClick={handleAddToCart}
                disabled={isAdding}
                className={`bg-[#78a19b]/20 p-4 rounded-2xl text-2xl text-[#78a19b] hover:bg-[#78a19b] hover:text-white transition-all shadow-sm active:scale-90 ${isAdding ? 'opacity-50 cursor-not-allowed' : ''}`}
                title="Add to Cart"
              >
                {isAdding ? '⏳' : '🛒'}
              </button>
            </div>
          </div>
        </div>

        <div className="w-full">
          <div className="flex border-b border-gray-100 mb-10">
            <button onClick={() => setActiveTab('details')} className={`px-10 py-4 font-bold text-lg ${activeTab === 'details' ? 'text-[#363636] border-b-4 border-[#78a19b]' : 'text-gray-300'}`}>Product Details</button>
            <button onClick={() => setActiveTab('reviews')} className={`px-10 py-4 font-bold text-lg ${activeTab === 'reviews' ? 'text-[#363636] border-b-4 border-[#78a19b]' : 'text-gray-300'}`}>
              Reviews ({product.reviews?.length || 0})
            </button>
          </div>

          <div className="min-h-[300px]">
            {activeTab === 'details' ? (
              <div className="space-y-10 animate-fadeIn">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-6 max-w-3xl bg-gray-50/50 p-8 rounded-[30px]">
                  <DetailItem label="Category" value={product.category} />
                  <DetailItem label="Brand" value={product.brand} />
                  <DetailItem label="Target Pet" value={product.petType} />
                  <DetailItem label="Stock Status" value="In Stock" color="text-green-500" />
                  <DetailItem label="Weight/Size" value={product.size || 'Standard'} />
                </div>
                
                <div className="max-w-4xl">
                  <h3 className="text-2xl font-bold text-[#363636] mb-5 flex items-center gap-3">
                    <span className="w-2 h-8 bg-[#78a19b] rounded-full inline-block"></span>
                    Description
                  </h3>
                  <p className="text-gray-500 leading-relaxed text-lg italic bg-white p-2">
                    {product.description || "The best choice for your furry friend."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-fadeIn">
                <div className="space-y-6">
                  {product.reviews && product.reviews.length > 0 ? (
                    product.reviews.map((rev, i) => {
                      const displayName = getReviewerName(rev);
                      return (
                        <div key={i} className="flex gap-4 p-5 bg-white border border-gray-100 rounded-[25px] shadow-sm">
                          <div className="w-14 h-14 bg-gray-100 rounded-full shrink-0 overflow-hidden">
                            <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=78a19b&color=fff`} alt="user" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-bold text-[#363636]">{displayName}</h4>
                              <span className="text-[#FFB800] text-xs">★ ( {rev.rating || 0} )</span>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed">{rev.comment}</p>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-gray-400 italic text-center py-10">No reviews yet. Be the first to review!</p>
                  )}
                </div>

                <div className="bg-white">
                  <h3 className="text-xl font-bold text-[#363636] mb-6">Add Review</h3>
                  <form onSubmit={handleSubmitReview} className="space-y-5">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Rating</label>
                      <div className="flex gap-1 text-[#FFB800] text-2xl">
                        {[1, 2, 3, 4, 5].map(star => (
                          <span key={star} className="cursor-pointer" onClick={() => setNewReview({...newReview, rating: star})}>
                            {star <= newReview.rating ? '★' : '☆'}
                          </span>
                        ))}
                      </div>
                    </div>
                    <input 
                      type="text" required placeholder="Full Name"
                      className="w-full bg-gray-50 rounded-xl p-4 outline-none border border-transparent focus:border-[#78a19b] transition-all"
                      value={newReview.userName}
                      onChange={(e) => setNewReview({...newReview, userName: e.target.value})}
                    />
                    <input 
                      type="email" required placeholder="Email Address"
                      className="w-full bg-gray-50 rounded-xl p-4 outline-none border border-transparent focus:border-[#78a19b] transition-all"
                      value={newReview.userEmail}
                      onChange={(e) => setNewReview({...newReview, userEmail: e.target.value})}
                    />
                    <textarea 
                      required rows="4" placeholder="Share your experience with this product..."
                      className="w-full bg-gray-50 rounded-xl p-4 outline-none resize-none border border-transparent focus:border-[#78a19b] transition-all"
                      value={newReview.comment}
                      onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                    ></textarea>
                    <button 
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#4A4A4A] text-white py-4 rounded-xl font-bold hover:bg-black transition-all active:scale-[0.98] disabled:opacity-50"
                    >
                      {submitting ? 'Submitting...' : 'Post Review'}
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
}

export default ProductDetails;