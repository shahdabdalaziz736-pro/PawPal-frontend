import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { marketService } from '../../services/marketService';
import logo from '../../assets/images/logo.svg';
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

const ProductShopFrame = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState({ food: [], toys: [] });
  const [loading, setLoading] = useState(true);
  
  const FALLBACK_IMAGE = "https://placehold.co/400x400/8DA9A6/FFF?text=PawPal";

  const foodScrollRef = useRef(null);
  const toysScrollRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    const loadProducts = async () => {
      try {
        setLoading(true);
        const response = await marketService.getProducts();
        if (!isMounted) return;

        const allItems = response.data?.content || response.data || [];

        const filterItems = (cat) => allItems.filter(item => {
          const category = item.category?.toLowerCase();
          const reviews = item.reviews || [];
          const avg = reviews.length > 0 
            ? reviews.reduce((acc, rev) => acc + (rev.rating || 0), 0) / reviews.length 
            : 0;
          return (category === cat) && (avg >= 4.5 || item.rating === 5);
        }).slice(0, 10);

        setProducts({ food: filterItems('food'), toys: filterItems('toy') });
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadProducts();
    return () => { isMounted = false; };
  }, []);

  const scroll = useCallback((ref, direction) => {
    const { current } = ref;
    if (current) {
      const scrollAmount = 350;
      current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  }, []);

  const ProductCard = React.memo(({ item }) => {
    const [imgSrc, setImgSrc] = useState(item.imageUrl || item.image || FALLBACK_IMAGE);

    return (
      <div className="bg-[#F3F3F3] rounded-[15px] p-2 flex flex-col relative group shadow-sm h-full w-[170px] sm:w-[220px] md:w-[240px] flex-shrink-0 snap-start transition-transform hover:shadow-md">
        <div 
          onClick={() => navigate(`/product/${item.id}`)}
          className="bg-[#8DA9A6] rounded-[12px] h-24 sm:h-28 flex items-center justify-center mb-2 overflow-hidden cursor-pointer p-1"
        >
          <img 
            src={imgSrc} 
            alt={item.name}
            onError={() => { if (imgSrc !== FALLBACK_IMAGE) setImgSrc(FALLBACK_IMAGE); }}
            className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105" 
          />
        </div>

        <h3 className="font-bold text-[#363636] text-[10px] sm:text-xs uppercase mb-1 truncate px-1">
          {item.name}
        </h3>
        
        <div className="flex justify-between items-center mb-2 px-1">
          <span className="text-[#363636] font-bold text-xs">{item.price} EGP</span>
          <div className="flex items-center gap-1 text-[#363636] text-[10px]">
            <span className="text-yellow-500">★</span> 5.0
          </div>
        </div>

        <div className="flex gap-1 mt-auto">
          <button className="flex-1 bg-[#4A4A4A] text-white py-1.5 rounded-md text-[10px] font-bold hover:bg-black transition-all">
            Buy Now
          </button>
          <button className="bg-[#8DA9A6] p-1.5 rounded-md text-[#363636] hover:bg-[#78a19b] transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 110 4 2 2 0 010-4z" />
            </svg>
          </button>
        </div>
      </div>
    );
  });

  if (loading) return (
    <div className="w-full h-screen flex items-center justify-center font-bold text-[#78a19b]">
      <Loader2 className="animate-spin mr-2" /> Loading...
    </div>
  );

  return (
    <section className="w-full min-h-screen bg-white flex flex-col items-center py-12 md:py-20">
      <div className="max-w-[1400px] mx-auto w-full flex flex-col px-6 md:px-20 gap-12 md:gap-16">
        
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <h2 className="text-[28px] md:text-[36px] font-bold text-[#434D4B]">Pet Shop</h2>
            <img src={logo} className="w-10 h-10 md:w-12 md:h-12 object-contain" alt="paw" />
          </div>
          <p className="text-gray-500 text-[16px] md:text-[18px] max-w-2xl font-medium">
            Tasty meals and playful toys for your pets.
          </p>
        </div>

        <div className="flex flex-col gap-16">
          {/* Pet Food Section */}
          {products.food.length > 0 && (
            <div className="flex flex-col gap-5">
              <h3 className="text-[22px] md:text-[28px] font-bold text-[#363636]">Pet Food</h3>
              <div className="relative group">
                <button onClick={() => scroll(foodScrollRef, 'left')} className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#8DA9A6] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronLeft size={24} />
                </button>
                
                {/* ✅ تم إخفاء السكرول بار تماماً بـ CSS inline لضمان النتيجة */}
                <div 
                  ref={foodScrollRef} 
                  className="flex gap-4 overflow-x-auto scroll-smooth py-2 snap-x snap-mandatory"
                  style={{ 
                    scrollbarWidth: 'none', 
                    msOverflowStyle: 'none',
                    WebkitOverflowScrolling: 'touch'
                  }}
                >
                   <style>{`div::-webkit-scrollbar { display: none; }`}</style>
                  {products.food.map(p => <ProductCard key={p.id} item={p} />)}
                </div>

                <button onClick={() => scroll(foodScrollRef, 'right')} className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#8DA9A6] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          )}

          {/* Pet Toy Section */}
          {products.toys.length > 0 && (
            <div className="flex flex-col gap-5">
              <h3 className="text-[22px] md:text-[28px] font-bold text-[#363636]">Pet Toy</h3>
              <div className="relative group">
                <button onClick={() => scroll(toysScrollRef, 'left')} className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#8DA9A6] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronLeft size={24} />
                </button>
                
                <div 
                  ref={toysScrollRef} 
                  className="flex gap-4 overflow-x-auto scroll-smooth py-2 snap-x snap-mandatory"
                  style={{ 
                    scrollbarWidth: 'none', 
                    msOverflowStyle: 'none',
                    WebkitOverflowScrolling: 'touch'
                  }}
                >
                  {products.toys.map(p => <ProductCard key={p.id} item={p} />)}
                </div>

                <button onClick={() => scroll(toysScrollRef, 'right')} className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 z-20 p-2 bg-[#8DA9A6] rounded-full text-white shadow-md hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-center mt-6">
          <button 
            onClick={() => navigate('/market')}
            className="w-full max-w-[400px] bg-[#4A4A4A] text-white py-4 rounded-xl text-[17px] md:text-[20px] font-bold hover:bg-black transition-all shadow-md active:scale-95 mb-10"
          >
            View All Market
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductShopFrame;