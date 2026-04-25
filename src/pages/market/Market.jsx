import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { marketService } from '../../services/marketService';
import Footer from '../../components/layout/Footer';

const Market = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '', petType: '', category: '', type: '', brand: '', ageGroup: '', sortBy: ''
  });

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      // تنظيف الفلاتر: إرسال القيم الموجودة فقط وتجاهل الفارغ
      const activeFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== '')
      );

      const response = await marketService.getProducts(activeFilters);
      
      // الوصول للمصفوفة سواء كانت مباشرة في data أو داخل content (دعم للـ Pagination)
      const result = response.data?.content || response.data || [];
      
      setProducts(Array.isArray(result) ? result : []);
      
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]); 
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value === prev[key] ? '' : value }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <main className="max-w-[1400px] mx-auto w-full px-6 py-10 flex gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-1/4 shrink-0 flex flex-col gap-4">
          <FilterSection 
            title="Pet" 
            options={['Dog', 'Cat']} 
            selected={filters.petType} 
            onSelect={(val) => handleFilterChange('petType', val)} 
          />
          <FilterSection 
            title="Category" 
            options={['Food', 'Toy']} 
            selected={filters.category} 
            onSelect={(val) => handleFilterChange('category', val)} 
          />
          <FilterSection 
            title="Type" 
            options={['Dry Food', 'Wet Food']} 
            selected={filters.type} 
            onSelect={(val) => handleFilterChange('type', val)} 
          />
          <FilterSection 
            title="Age Group" 
            options={['New Born', 'Puppy', 'Junior', 'Adult', 'Mature', 'Senior']} 
            selected={filters.ageGroup} 
            onSelect={(val) => handleFilterChange('ageGroup', val)} 
          />
          <FilterSection 
            title="Brand" 
            options={['Royal Chain', 'Generic', 'Friskies']} 
            selected={filters.brand} 
            onSelect={(val) => handleFilterChange('brand', val)} 
          />
        </aside>

        {/* Products Area */}
        <div className="flex-1">
          {/* Search & Sort Bar */}
          <div className="flex justify-between mb-8 gap-4">
            <div className="relative flex-1">
              <input 
                type="text" 
                placeholder="Search for products..." 
                className="w-full border rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-[#78a19b]/20 focus:border-[#78a19b] transition-all" 
                onChange={(e) => handleFilterChange('search', e.target.value)} 
              />
            </div>
            <select 
              className="border rounded-xl px-4 py-2 bg-white cursor-pointer outline-none focus:border-[#78a19b]" 
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            >
              <option value="">Sort by</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="topRated">Top Rated</option>
            </select>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-32">
               <div className="w-12 h-12 border-4 border-[#78a19b] border-t-transparent rounded-full animate-spin mb-4"></div>
               <p className="text-gray-400 font-bold text-xl">Loading Products...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeIn">
              {products.map(product => (
                <div key={product.id} className="group border border-gray-100 rounded-[25px] p-5 hover:shadow-2xl hover:shadow-[#78a19b]/10 transition-all duration-500 bg-white flex flex-col h-full">
                  
                  {/* Image Container */}
                  <div className="bg-[#78a19b]/10 rounded-[20px] h-52 mb-5 overflow-hidden relative flex items-center justify-center p-6 group-hover:bg-[#78a19b]/20 transition-colors">
                    <button className="absolute top-4 right-4 text-gray-300 hover:text-red-500 text-xl transition-colors">♡</button>
                    <img 
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="max-h-full max-w-full object-contain mix-blend-multiply transform group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/300?text=Product+Image'; }} 
                    />
                  </div>
                  
                  <h3 className="font-bold text-xl mb-2 text-gray-800 truncate">{product.name}</h3>
                  
                  <div className="flex justify-between items-center mb-6">
                    <p className="text-[#363636] text-xl font-black">{product.price} EGP</p>
                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                       <span className="text-[#FFB800] text-sm">★</span>
                       <span className="text-[#FFB800] text-xs font-bold">5.0</span>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-auto">
                    {/* زرار Buy Now يوجه لصفحة التفاصيل بناء على الـ ID */}
                    <button 
                      onClick={() => navigate(`/product/${product.id}`)} 
                      className="flex-1 bg-[#4A4A4A] text-white py-3 rounded-xl font-bold text-sm hover:bg-black hover:shadow-lg active:scale-95 transition-all"
                    >
                      Buy Now
                    </button>
                    <button className="bg-[#78a19b]/20 p-3 rounded-xl text-xl text-[#78a19b] hover:bg-[#78a19b] hover:text-white transition-all active:scale-90">
                      🛒
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="text-center py-32 bg-gray-50 rounded-[40px] border border-dashed border-gray-200">
              <p className="text-gray-400 font-bold text-lg">Oops! No products found matching your search.</p>
              <button 
                onClick={() => setFilters({search: '', petType: '', category: '', type: '', brand: '', ageGroup: '', sortBy: ''})}
                className="mt-4 text-[#78a19b] font-bold underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

const FilterSection = ({ title, options, selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border border-gray-50 rounded-[25px] p-5 bg-[#fdfdfd] shadow-sm mb-2">
      <h4 
        className="font-bold text-[#363636] flex justify-between items-center cursor-pointer select-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <span 
          className={`text-[10px] text-gray-400 transition-transform duration-500 ${isOpen ? 'rotate-0' : 'rotate-180'} group-hover:text-[#78a19b]`}
        >
          ▲
        </span>
      </h4>

      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-80 opacity-100 mt-5' : 'max-h-0 opacity-0 mt-0'}`}>
        <div className="flex flex-col gap-3">
          {options.map(opt => (
            <label key={opt} className="flex items-center gap-3 cursor-pointer group/item">
              <div className="relative flex items-center">
                <input 
                  type="checkbox" 
                  className="peer appearance-none w-5 h-5 rounded-md border-2 border-gray-200 checked:bg-[#78a19b] checked:border-[#78a19b] transition-all cursor-pointer" 
                  checked={selected === opt} 
                  onChange={() => onSelect(opt)} 
                />
                <svg className="absolute w-3 h-3 text-white hidden peer-checked:block left-1 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className={`text-sm transition-colors ${selected === opt ? "text-[#78a19b] font-bold" : "text-gray-500 group-hover/item:text-gray-800"}`}>
                {opt}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Market;