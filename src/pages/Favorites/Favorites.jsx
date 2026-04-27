import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  getFavoriteProducts, 
  getFavoriteProviders, 
  getFavoriteVets, 
  removeFromFavorites 
} from '../../services/api';
import Footer from '../../components/layout/Footer';
import { Loader2, Trash2, Star } from "lucide-react";

const Favorites = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Market');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // جلب البيانات بناءً على التبويب النشط
  const fetchFavorites = async () => {
    try {
      setLoading(true);
      let response;
      if (activeTab === 'Market') response = await getFavoriteProducts();
      else if (activeTab === 'Care') response = await getFavoriteProviders();
      else response = await getFavoriteVets();

      const result = response.data?.content || response.data || [];
      setData(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error("Error fetching favorites:", error);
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
      const type = activeTab.toUpperCase(); // PRODUCT, PROVIDER, VET
      await removeFromFavorites(type, id);
      setData(prev => prev.filter(item => (item.id || item.providerId || item.vetId) !== id));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <main className="max-w-[1400px] mx-auto w-full px-6 py-10">
        
        {/* Tabs Navigation */}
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
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#78a19b] rounded-full animate-in slide-in-from-left duration-300" />
              )}
            </button>
          ))}
        </div>

        {/* Content Area with Transition Effect */}
        <div key={activeTab} className="animate-fadeIn">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <Loader2 className="animate-spin text-[#78a19b]" size={48} />
              <p className="text-gray-400 font-bold">Loading your favorites...</p>
            </div>
          ) : data.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {data.map((item) => (
                <FavoriteCard 
                  key={item.id || item.providerId || item.vetId} 
                  item={item} 
                  type={activeTab} 
                  onRemove={handleRemove}
                  onNavigate={() => navigate(activeTab === 'Market' ? `/product/${item.id}` : `/${activeTab.toLowerCase()}/${item.id || item.providerId}`)}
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

// مكون الكارت الموحد (يتغير شكله حسب النوع)
const FavoriteCard = ({ item, type, onRemove, onNavigate }) => {
  const isMarket = type === 'Market';
  const id = item.id || item.providerId || item.vetId;
  
  // تنسيق الصورة بناءً على النوع
  const bgColor = isMarket ? 'bg-[#78a19b]/10' : 'bg-[#E5E7EB]';

  return (
    <div className="group border border-gray-100 rounded-[25px] p-5 hover:shadow-2xl transition-all duration-500 bg-white flex flex-col h-full relative">
      
      {/* Remove Button (Heart Icon) */}
      <button 
        onClick={() => onRemove(id)}
        className="absolute top-7 right-7 z-10 text-red-500 hover:scale-125 transition-transform"
      >
        ❤️
      </button>

      {/* Image Section */}
      <div className={`${bgColor} rounded-[20px] ${isMarket ? 'h-52' : 'h-40'} mb-5 overflow-hidden flex items-center justify-center p-4`}>
        <img 
          src={item.imageUrl || item.profileImageUrl || item.profileImage || 'https://via.placeholder.com/150'} 
          alt={item.name} 
          className={`${isMarket ? 'max-h-full object-contain mix-blend-multiply' : 'w-24 h-24 rounded-full object-cover border-4 border-white shadow-md'} transform group-hover:scale-110 transition-transform duration-500`}
        />
      </div>

      {/* Info Section */}
      <h3 className="font-bold text-lg mb-1 text-gray-800 truncate text-center sm:text-start">
        {item.name || item.fullName}
      </h3>
      
      {/* Subtitle (Price for Market / Title for Care & Health) */}
      <p className="text-gray-500 text-sm mb-4 text-center sm:text-start">
        {isMarket ? `${item.price} EGP` : (item.title || 'Pet Specialist')}
      </p>

      {/* Rating & Action */}
      <div className="mt-auto">
        <div className="flex items-center gap-1 mb-4 justify-center sm:justify-start">
          <Star className="fill-[#FFB800] text-[#FFB800]" size={16} />
          <span className="text-gray-700 font-bold text-sm">{item.rating || '5.0'}</span>
        </div>

        <button 
          onClick={onNavigate}
          className="w-full bg-[#4A4A4A] text-white py-3 rounded-xl font-bold text-sm hover:bg-black transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          {isMarket ? 'Buy Now' : 'View Profile'}
          {isMarket && <span className="bg-[#78a19b]/20 p-1 rounded-md text-xs">🛒</span>}
        </button>
      </div>
    </div>
  );
};

export default Favorites;