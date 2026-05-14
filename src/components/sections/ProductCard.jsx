<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {products.map(product => (
    <div key={product.id} className="border rounded-2xl p-4 hover:shadow-lg transition-shadow bg-white flex flex-col justify-between">
      <div>
        {/* حاوية الصورة - عند الضغط عليها تفتح صفحة تفاصيل المنتج */}
        <div 
          onClick={() => navigate(`/product/${product.id}`)}
          className="bg-[#78a19b]/40 rounded-xl h-48 mb-4 overflow-hidden relative flex items-center justify-center p-4 cursor-pointer group"
        >
          <button 
            onClick={(e) => {
              e.stopPropagation(); // يمنع فتح صفحة التفاصيل عند الضغط على المفضلة
              // هنا لوجيك التبديل للمفضلة لو متاح
            }} 
            className="absolute top-2 right-2 text-gray-400 hover:text-red-500 text-xl transition-colors z-10"
          >
            ♡
          </button>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" 
          />
        </div>
        
        {/* اسم المنتج - عند الضغط عليه يفتح صفحة التفاصيل أيضاً */}
        <h3 
          onClick={() => navigate(`/product/${product.id}`)}
          className="font-bold text-lg mb-1 text-gray-800 truncate cursor-pointer hover:text-[#78a19b] transition-colors"
        >
          {product.name}
        </h3>
        
        {/* السعر والتقييم */}
        <div className="flex justify-between items-center mb-3">
          <p className="text-gray-800 font-bold">{product.price} EGP</p>
          <span className="text-[#FFB800] text-sm font-bold">★ {product.rating || '5.0'}</span>
        </div>
      </div>

      {/* أزرار التحكم - تم حذف الأيقونة وتحويل الزرار بالكامل لـ Add to Cart مع الحفاظ على الفكرة */}
      <div className="flex gap-2 mt-2">
        <button 
          onClick={() => {
            // هنا اللوجيك اللي كان المفروض يتنفذ عند الضغط على أيقونة العربة القديمة
            if (typeof handleAddToCart === 'function') {
              handleAddToCart(product); 
            } else {
              console.log(`Product ${product.id} added to cart`);
            }
          }}
          className="flex-1 bg-[#4A4A4A] text-white py-3 rounded-xl font-bold hover:bg-black transition-all active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  ))}
</div>