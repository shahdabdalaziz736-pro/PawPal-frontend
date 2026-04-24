// داخل مكون Market.jsx في جزء الـ Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {products.map(product => (
    <div key={product.id} className="border rounded-2xl p-4 hover:shadow-lg transition-shadow bg-white">
      {/* حاوية الصورة مع لون الخلفية المعتمد */}
      <div className="bg-[#78a19b]/40 rounded-xl h-48 mb-4 overflow-hidden relative flex items-center justify-center p-4">
        <button className="absolute top-2 right-2 text-gray-400 hover:text-red-500">♡</button>
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="max-h-full max-w-full object-contain mix-blend-multiply" // لضمان دمج الصورة مع الخلفية
        />
      </div>
      
      {/* تفاصيل المنتج */}
      <h3 className="font-bold text-lg mb-1 text-gray-800 truncate">{product.name}</h3>
      <div className="flex justify-between items-center mb-3">
        <p className="text-gray-800 font-bold">{product.price} EGP</p>
        <span className="text-[#FFB800] text-sm font-bold">★ {product.rating || '5.0'}</span>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={() => navigate(`/product/${product.id}`)}
          className="flex-1 bg-[#4A4A4A] text-white py-2 rounded-lg font-bold hover:bg-black transition-colors"
        >
          Buy Now
        </button>
        <button className="bg-[#78a19b] p-2 rounded-lg text-white hover:bg-[#6b8f8a]">🛒</button>
      </div>
    </div>
  ))}
</div>