import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFavoriteProviders, getFavoriteVets, removeFromFavorites } from '../../services/api';
import { marketService } from '../../services/marketService';
import Footer from '../../components/layout/Footer';
import { Loader2, Star, Heart } from "lucide-react";

const Favorites = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Market');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const isFetching = useRef(false);

  const fetchFavorites = useCallback(async () => {
    if (isFetching.current) return;

    try {
      isFetching.current = true;
      setLoading(true);
      let response;
      
      if (activeTab === 'Market') {
        response = await marketService.getFavoriteProducts();
      } else if (activeTab === 'Care') {
        response = await getFavoriteProviders();
      } else {
        response = await getFavoriteVets();
      }

      const result = response?.data || response || [];
      const rawList = Array.isArray(result) ? result : [];

      const normalizedData = rawList.map(item => {
        let id;
        if (activeTab === 'Market') id = item.itemId || item.productId || item.id;
        else if (activeTab === 'Care') id = item.providerId || item.id;
        else id = item.vetId || item.id;

        return {
          ...item,
          internalId: id,
          displayName: item.name || item.fullName || item.title || "Pet Friend",
          displayImage: item.imageUrl || item.profileImageUrl || item.imagePath || 'https://via.placeholder.com/150',
          displaySub: item.price ? `${item.price} EGP` : (item.specialization || item.category || 'Specialist')
        };
      });

      setData(normalizedData);
    } catch (error) {
      console.error("Fetch error:", error);
      setData([]);
    } finally {
      setLoading(false);
      isFetching.current = false;
    }
  }, [activeTab]);

  useEffect(() => { 
    fetchFavorites(); 
  }, [fetchFavorites]);

  const handleRemove = async (id) => {
    if (!id) return;
    try {
      const type = activeTab === 'Market' ? 'PRODUCT' : activeTab === 'Care' ? 'PROVIDER' : 'VET';
      await removeFromFavorites(type, id);
      setData(prev => prev.filter(item => item.internalId !== id));
    } catch (error) {
      console.error("Remove error:", error);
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
              onClick={() => {
                if (activeTab !== tab) {
                  setData([]);
                  setActiveTab(tab);
                }
              }} 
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
                  key={`${activeTab}-${item.internalId}`} 
                  item={item} 
                  type={activeTab} 
                  onRemove={() => handleRemove(item.internalId)}
                  onNavigate={() => {
                    if (activeTab === 'Market') navigate(`/product/${item.internalId}`);
                    else if (activeTab === 'Care') navigate(`/care-profile/${item.internalId}`);
                    else navigate(`/health-profile/${item.internalId}`);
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
  const isMarket = type === 'Market';

  return (
    <div className="group border border-gray-100 rounded-[25px] p-4 hover:shadow-2xl transition-all duration-500 bg-white flex flex-col h-full relative">
      
      {/* زر الحذف */}
      <button 
        onClick={(e) => { e.stopPropagation(); onRemove(); }}
        className="absolute top-6 right-6 z-10 text-red-500 bg-white/80 p-1.5 rounded-full hover:scale-125 transition-transform shadow-sm"
      >
        <Heart size={18} fill="currentColor" />
      </button>

      {/* الصورة المعدلة (مربعة بحواف دائرية مثل السيتر كارد) */}
      <div 
        onClick={onNavigate}
        className="cursor-pointer aspect-square rounded-[20px] overflow-hidden mb-4 bg-gray-50"
      >
        <img 
          src={item.displayImage} 
          alt={item.displayName} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          onError={(e) => { e.target.src = 'https://via.placeholder.com/150'; }}
        />
      </div>

      {/* البيانات */}
      <div className="flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-lg text-gray-800 truncate pr-2">
            {item.displayName}
          </h3>
          <div className="flex items-center gap-1 shrink-0 mt-1">
            <Star className="fill-[#FFB800] text-[#FFB800]" size={14} />
            <span className="text-gray-700 font-bold text-xs">{item.rating || '5.0'}</span>
          </div>
        </div>
        
        <p className="text-gray-500 text-sm mb-4 truncate">
          {item.displaySub}
        </p>

        <button 
          onClick={onNavigate}
          className="w-full mt-auto bg-[#4A4A4A] text-white py-3 rounded-xl font-bold text-sm hover:bg-black transition-all active:scale-95"
        >
          {isMarket ? 'Buy Now' : 'View Profile'}
        </button>
      </div>
    </div>
  );
};

export default Favorites;