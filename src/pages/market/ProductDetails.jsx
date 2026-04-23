import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { marketService } from '../../services/marketService';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { toast } from 'react-toastify';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details'); // details or reviews
  
  // State لنموذج التقييم الجديد
  const [newReview, setNewReview] = useState({
    name: '',
    email: '',
    rating: 0,
    comment: ''
  });

  useEffect(() => {
    const fetchProductInfo = async () => {
      try {
        const response = await marketService.getProductById(id);
        setProduct(response.data);
      } catch (error) {
        toast.error("حدث خطأ في جلب بيانات المنتج");
      } finally {
        setLoading(false);
      }
    };
    fetchProductInfo();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await marketService.addReview(id, newReview);
      toast.success("تم إضافة تقييمك بنجاح");
      // إعادة تحميل البيانات لتحديث قائمة التقييمات
      const response = await marketService.getProductById(id);
      setProduct(response.data);
      setNewReview({ name: '', email: '', rating: 0, comment: '' });
    } catch (error) {
      toast.error("فشل إرسال التقييم");
    }
  };

  if (loading) return <div className="text-center py-20 font-bold">جاري التحميل...</div>;
  if (!product) return <div className="text-center py-20 font-bold">المنتج غير موجود</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="max-w-[1200px] mx-auto w-full px-6 py-12 flex-1">
        {/* قسم عرض المنتج العلوي */}
        <div className="flex flex-col md:flex-row gap-12 mb-16">
          <div className="md:w-1/2 bg-[#f3f4f6] rounded-[30px] p-8 flex items-center justify-center min-h-[400px]">
            <img src={product.imageUrl} alt={product.name} className="max-w-full h-auto object-contain" />
          </div>
          
          <div className="md:w-1/2 flex flex-col justify-center">
            <h1 className="text-4xl font-black text-[#363636] mb-4">{product.name}</h1>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[#FFB800] text-xl">★</span>
              <span className="font-bold text-gray-600">({product.rating || '5.0'})</span>
              <span className="text-gray-400">| {product.reviewsCount || 0} مراجعة</span>
            </div>
            <p className="text-3xl font-black text-[#78a19b] mb-8">{product.price} EGP</p>
            
            <div className="flex items-center gap-4 mb-10">
              <div className="flex border rounded-xl overflow-hidden">
                <button className="px-4 py-2 hover:bg-gray-100">-</button>
                <span className="px-6 py-2 font-bold">01</span>
                <button className="px-4 py-2 hover:bg-gray-100">+</button>
              </div>
              <button className="flex-1 bg-[#4A4A4A] text-white py-3 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity">
                Buy Now
              </button>
              <button className="bg-[#78a19b]/20 p-3 rounded-xl text-[#78a19b]">🛒</button>
            </div>
          </div>
        </div>

        {/* Tabs: Details & Reviews */}
        <div className="border-b mb-8 flex gap-12 justify-center">
          <button 
            onClick={() => setActiveTab('details')}
            className={`pb-4 text-xl font-bold transition-all ${activeTab === 'details' ? 'border-b-4 border-[#B6A6D3] text-[#363636]' : 'text-gray-400'}`}
          >
            Details
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 text-xl font-bold transition-all ${activeTab === 'reviews' ? 'border-b-4 border-[#B6A6D3] text-[#363636]' : 'text-gray-400'}`}
          >
            Reviews
          </button>
        </div>

        {/* محتوى الـ Tabs */}
        <div className="min-h-[300px]">
          {activeTab === 'details' ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-black mb-4">Information</h3>
                <div className="grid grid-cols-2 gap-4 max-w-md">
                  <span className="text-gray-500 font-bold">Category</span>
                  <span className="font-bold">{product.category}</span>
                  <span className="text-gray-500 font-bold">Brand</span>
                  <span className="font-bold">{product.brand}</span>
                  <span className="text-gray-500 font-bold">Quantitative</span>
                  <span className="font-bold">{product.quantity}</span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black mb-4">Description</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{product.description}</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-16">
              {/* قائمة التقييمات السابقة */}
              <div className="lg:w-1/2 space-y-8">
                {product.reviews?.map((review, idx) => (
                  <div key={idx} className="flex gap-4 border-b pb-6">
                    <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 overflow-hidden">
                       <img src={review.userImage} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-lg">{review.userName}</h4>
                        <span className="text-[#FFB800]">★ {review.rating}</span>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* فورم إضافة تقييم جديد */}
              <div className="lg:w-1/2 bg-gray-50 p-8 rounded-[30px]">
                <h3 className="text-2xl font-black mb-6">Add Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                   <div className="flex gap-2 mb-4">
                     {[1,2,3,4,5].map(star => (
                       <button 
                        key={star} type="button" 
                        onClick={() => setNewReview({...newReview, rating: star})}
                        className={`text-2xl ${newReview.rating >= star ? 'text-[#FFB800]' : 'text-gray-300'}`}
                       >★</button>
                     ))}
                   </div>
                   <input 
                    type="text" placeholder="Name" required
                    className="w-full p-4 rounded-xl border"
                    value={newReview.name}
                    onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                   />
                   <input 
                    type="email" placeholder="Email" required
                    className="w-full p-4 rounded-xl border"
                    value={newReview.email}
                    onChange={(e) => setNewReview({...newReview, email: e.target.value})}
                   />
                   <textarea 
                    placeholder="Write Your Review..." rows="4" required
                    className="w-full p-4 rounded-xl border"
                    value={newReview.comment}
                    onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                   ></textarea>
                   <button type="submit" className="w-full bg-[#4A4A4A] text-white py-4 rounded-xl font-bold">Submit</button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetails;