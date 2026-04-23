import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { marketService } from '../../services/marketService';
import Navbar from '../../components/layout/Navbar'; // تأكدي من مسار النيفبار
import Footer from '../../components/layout/Footer';

const Market = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    petType: '',
    category: '',
    type: '',
    brand: '',
    ageGroup: '',
    sortBy: ''
  });

  // جلب البيانات عند تغيير أي فلتر
  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await marketService.getProducts(filters);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value === prev[key] ? '' : value }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-[1400px] mx-auto w-full px-6 py-10 flex gap-8">
        {/* Sidebar Filters - كما في الصورة */}
        <aside className="w-1/4 shrink-0 space-y-6">
          <FilterSection title="Pet" options={['Dog', 'Cat']} 
            selected={filters.petType} onSelect={(val) => handleFilterChange('petType', val)} />
          <FilterSection title="Category" options={['Food', 'Toy']} 
            selected={filters.category} onSelect={(val) => handleFilterChange('category', val)} />
          <FilterSection title="Type" options={['Dry Food', 'Wet Food']} 
            selected={filters.type} onSelect={(val) => handleFilterChange('type', val)} />
          <FilterSection title="Age Group" options={['Puppy', 'Adult', 'Senior']} 
            selected={filters.ageGroup} onSelect={(val) => handleFilterChange('ageGroup', val)} />
        </aside>

        {/* Products Area */}
        <div className="flex-1">
          {/* Search & Sort Bar */}
          <div className="flex justify-between mb-8 gap-4">
            <input 
              type="text" placeholder="Search..." 
              className="flex-1 border rounded-xl px-4 py-2"
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
            <select 
              className="border rounded-xl px-4 py-2"
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            >
              <option value="">Sort by</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="topRated">Top Rated</option>
            </select>
          </div>

          {/* Grid Products */}
          {loading ? <p>Loading...</p> : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <div key={product.id} className="border rounded-2xl p-4 hover:shadow-lg transition-shadow">
                  <div className="bg-[#f3f4f6] rounded-xl h-48 mb-4 overflow-hidden">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                  <p className="text-gray-600 font-bold mb-3">{product.price} EGP</p>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="flex-1 bg-[#4A4A4A] text-white py-2 rounded-lg font-bold"
                    >
                      Buy Now
                    </button>
                    <button className="bg-[#78a19b] p-2 rounded-lg text-white">🛒</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

// مكون صغير لقسم الفلاتر
const FilterSection = ({ title, options, selected, onSelect }) => (
  <div className="border rounded-xl p-4">
    <h4 className="font-bold mb-3 border-b pb-2">{title}</h4>
    {options.map(opt => (
      <label key={opt} className="flex items-center gap-2 mb-2 cursor-pointer">
        <input type="checkbox" checked={selected === opt} onChange={() => onSelect(opt)} />
        <span className={selected === opt ? "text-[#78a19b] font-bold" : ""}>{opt}</span>
      </label>
    ))}
  </div>
);

export default Market;