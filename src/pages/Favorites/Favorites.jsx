import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFavoriteProviders, getFavoriteVets, removeFromFavorites } from '../../services/api';
import { marketService } from '../../services/marketService';
import Footer from '../../components/layout/Footer';
import { Loader2, Star, Trash2 } from "lucide-react";

const Favorites = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Market');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      let response;
      
      // التبديل بين الـ Services حسب التبويب
      if (activeTab === 'Market') {
        response = await marketService.getFavoriteProducts();
      } else if (activeTab === 'Care') {
        response = await getFavoriteProviders();
      } else {
        response = await getFavoriteVets();
      }

      // الباك إند بيرجع البيانات مباشرة كـ List أو جوه response.data
      const result = response.data || response || [];
      setData(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error("Fetch error:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchFavorites(); 
  }, [activeTab]);

  const handleRemove = async (id) => {
    try {
      // تحديد الـ Type بدقة للباك إند
      const type = activeTab === 'Market' ? 'PRODUCT' : activeTab === 'Care' ? 'PROVIDER' : 'VET';
      
      await removeFromFavorites(type, id);
      
      // تحديث الداتا فوراً في الواجهة
      setData(prev => prev.filter(item => {
        const currentId = item.itemId || item.id || item.providerId || item.vetId;
        return currentId !== id;
      }));
    } catch (error) {
      console.error("Remove error:", error);
      alert("Failed to remove item. Please try again.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <main className="max-w-[1400px] mx-auto w-full px-6 py-10 flex-grow">
        
        {/* Tabs */}
        <div className="flex justify-center gap-12 mb-12 border-b border-gray-100">
          {['Market', 'Care', 'Health'].map((tab) => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)} 
              className={`pb-4 text-xl font-bold transition-all relative ${
                activeTab === tab ? 'text-[#78a19b]' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#78a19b] rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="animate-fadeIn">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <Loader2 className="animate-spin text-[#78a19b]" size={48} />
              <p className="text-gray-400 font-bold">Loading your favorites...</p>
            </div>
          ) : data.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {data.map((item) => (
                <FavoriteCard 
                  key={item.itemId || item.id || item.providerId || item.vetId} 
                  item={item} 
                  type={activeTab} 
                  onRemove={handleRemove}
                  onNavigate={() => {
                    if (activeTab === 'Market') navigate(`/product/${item.itemId}`);
                    else if (activeTab === 'Care') navigate(`/care-providers/${item.providerId || item.id}`);
                    else navigate(`/vets/${item.vetId || item.id}`);
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-gray-50 rounded-[40px] border border-dashed border-gray-200">
              <p className="text-gray-400 font-bold text-lg">Your {activeTab} favorites list is empty 🐾</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

const FavoriteCard = ({ item, type, onRemove, onNavigate }) => {
  // الـ ID اللي هنبعته للحذف (حسب الـ DTO)
  const currentId = item.itemId || item.id || item.providerId || item.vetId;
  const isMarket = type === 'Market';

  return (
    <div className="group border border-gray-100 rounded-[25px] p-5 hover:shadow-2xl transition-all duration-500 bg-white flex flex-col h-full relative">
      
      {/* زر الحذف - القلب الأحمر */}
      <button 
        onClick={(e) => { e.stopPropagation(); onRemove(currentId); }}
        className="absolute top-6 right-6 z-10 text-red-500 hover:scale-125 transition-transform"
      >
        ❤️
      </button>

      {/* الصورة */}
      <div className={`rounded-[20px] ${isMarket ? 'bg-[#78a19b]/10 h-48' : 'bg-gray-100 h-40'} mb-5 overflow-hidden flex items-center justify-center p-4`}>
        <img 
          src={item.imageUrl || item.profileImageUrl || 'https://via.placeholder.com/150'} 
          alt={item.name} 
          className={`${isMarket ? 'max-h-full object-contain' : 'w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm'} transition-transform duration-500 group-hover:scale-110`} 
        />
      </div>

      {/* البيانات */}
      <h3 className="font-bold text-lg mb-1 text-gray-800 truncate">
        {item.name || item.fullName || item.title || "Pet Friend"}
      </h3>
      
      <p className="text-gray-500 text-sm mb-4">
        {isMarket ? `${item.price} EGP` : (item.specialization || item.category || 'Specialist')}
      </p>

      {/* التقييم */}
      <div className="mt-auto">
        <div className="flex items-center gap-1 mb-4">
          <Star className="fill-[#FFB800] text-[#FFB800]" size={16} />
          <span className="text-gray-700 font-bold text-sm">{item.rating || '5.0'}</span>
        </div>

        <button 
          onClick={onNavigate}
          className="w-full bg-[#4A4A4A] text-white py-3 rounded-xl font-bold text-sm hover:bg-black transition-all active:scale-95"
        >
          {isMarket ? 'Buy Now' : 'View Profile'}
        </button>
      </div>
    </div>
  );
};

export default Favorites;