import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { marketService } from '../../services/marketService';
import Footer from '../../components/layout/Footer';

// 1. تعريف الـ DetailItem Component
const DetailItem = ({ label, value, color = "text-gray-500" }) => (
  <div className="flex flex-col gap-1">
    <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">{label}</span>
    <span className={`font-bold text-lg ${color}`}>{value || 'N/A'}</span>
  </div>
);

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('details');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false); // State للمفضلة

  // 2. Logic المفضلة الموحد
  const handleToggleFavorite = async () => {
    try {
      const idToSend = product.itemId || product.id || id; 
      
      if (isFavorite) {
        await marketService.removeFromFavorites(idToSend);
        setIsFavorite(false);
      } else {
        await marketService.addToFavorites(idToSend);
        setIsFavorite(true);
        alert("Added to favorites! ❤️");
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
      alert("Please login to manage your favorites.");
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
          // تقدري هنا تضيفي check لو المنتج أصلاً في المفضلة لو الباك إند بيدعم ده
        }
      } catch (error) {
        console.error("Fetch Error:", error.message);
        setProduct(null);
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
      <button 
        onClick={() => navigate('/market')}
        className="bg-[#4A4A4A] text-white px-8 py-2 rounded-xl font-bold hover:bg-black transition-all"
      >
        Back to Market
      </button>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <main className="max-w-[1200px] mx-auto w-full px-6 md:px-10 py-10 md:py-16 flex-grow">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 mb-16 animate-fadeIn">
          
          {/* Gallery Section */}
          <div className="flex gap-4">
            <div className="flex flex-col gap-3">
              {[1, 2].map((i) => (
                <div key={i} className={`w-16 h-16 md:w-20 md:h-20 border-2 ${i === 1 ? 'border-[#78a19b]' : 'border-gray-100'} rounded-xl overflow-hidden p-1 bg-[#78a19b]/10`}>
                  <img 
                    src={product.imageUrl || 'https://via.placeholder.com/100?text=Pet'} 
                    alt="thumb" 
                    className="w-full h-full object-contain mix-blend-multiply" 
                  />
                </div>
              ))}
            </div>
            
            <div className="w-full md:w-[450px] h-[300px] md:h-[400px] bg-[#78a19b]/40 rounded-[30px] flex items-center justify-center p-8 md:p-12 relative shadow-inner">
              {/* زر القلب المربوط بالـ Logic */}
              <button 
                onClick={handleToggleFavorite}
                className={`absolute top-6 right-6 text-3xl transition-all hover:scale-125 ${isFavorite ? 'text-red-500' : 'text-white drop-shadow-md'}`}
              >
                {isFavorite ? '❤️' : '♡'}
              </button>
              
              <img 
                src={product.imageUrl || 'https://via.placeholder.com/400?text=No+Image'} 
                alt={product.name} 
                className="max-h-full max-w-full object-contain mix-blend-multiply drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Info Section */}
          <div className="flex-1 pt-2">
            <h1 className="text-3xl md:text-4xl font-bold text-[#363636] mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[#FFB800] text-xl">★</span>
              <span className="text-gray-400 font-bold text-sm">
                ( 5.0 ) ( {product.reviews?.length || 0} Reviews )
              </span>
            </div>

            <p className="text-3xl font-black text-[#78a19b] mb-8">{product.price} EGP</p>
            
            <div className="flex items-center gap-6 mb-10">
              <span className="font-bold text-gray-700">Quantity:</span>
              <div className="flex items-center gap-5 bg-gray-50 px-6 py-2.5 rounded-full border border-gray-100 shadow-sm">
                <button onClick={() => setQuantity(q => Math.max(1, q-1))} className="text-xl font-bold text-gray-400 hover:text-black">⊖</button>
                <span className="font-bold text-lg min-w-[24px] text-center">{quantity < 10 ? `0${quantity}` : quantity}</span>
                <button onClick={() => setQuantity(q => q+1)} className="text-xl font-bold text-gray-400 hover:text-black">⊕</button>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 bg-[#4A4A4A] text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-lg active:scale-95">
                Buy Now
              </button>
              <button 
                onClick={() => alert("Added to Cart!")}
                className="bg-[#78a19b]/20 p-4 rounded-2xl text-2xl text-[#78a19b] hover:bg-[#78a19b] hover:text-white transition-all"
              >
                🛒
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="w-full">
          <div className="flex border-b border-gray-100 mb-10 overflow-x-auto scrollbar-hide">
            <button 
              onClick={() => setActiveTab('details')} 
              className={`px-10 py-4 font-bold text-lg transition-all whitespace-nowrap ${activeTab === 'details' ? 'text-[#363636] border-b-4 border-[#78a19b]' : 'text-gray-300 hover:text-gray-400'}`}
            >
              Product Details
            </button>
            <button 
              onClick={() => setActiveTab('reviews')} 
              className={`px-10 py-4 font-bold text-lg transition-all whitespace-nowrap ${activeTab === 'reviews' ? 'text-[#363636] border-b-4 border-[#78a19b]' : 'text-gray-300 hover:text-gray-400'}`}
            >
              Reviews ({product.reviews?.length || 0})
            </button>
          </div>

          <div className="min-h-[300px]">
            {activeTab === 'details' ? (
              <div className="animate-fadeIn space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-6 max-w-3xl bg-gray-50/50 p-8 rounded-[30px] border border-gray-50">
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
                    {product.description || "The best choice for your furry friend. High quality ingredients and great taste."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="animate-fadeIn grid grid-cols-1 md:grid-cols-2 gap-6">
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map((rev, i) => (
                    <div key={i} className="flex gap-5 p-6 bg-white border border-gray-100 rounded-[30px] shadow-sm hover:shadow-md">
                      <div className="w-14 h-14 bg-[#78a19b]/20 rounded-full flex items-center justify-center shrink-0 overflow-hidden">
                        <img 
                          src={`https://ui-avatars.com/api/?name=${rev.userName || 'User'}&background=78a19b&color=fff&bold=true`} 
                          alt="user" 
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-[#363636]">{rev.userName || 'Anonymous'}</h4>
                          <span className="text-[#FFB800] text-xs">★★★★★</span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">{rev.comment}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-20 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
                    <p className="text-gray-400 font-medium italic">Be the first to review this product!</p>
                  </div>
                )}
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