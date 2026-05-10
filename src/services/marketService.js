import API from "./api";

export const marketService = {
  getProducts: (params) => API.get("/api/products", { params }),
  getProductById: (id) => API.get(`/api/products/${id}`),
  
  // تصحيح: الـ Path لازم يطابق الـ Controller في الصورة (type ثم itemId)
  getFavoriteProducts: () => API.get("/favourites/products"),
  
  // هنا بنبعت النوع PRODUCT ثابت للماركت
  addToFavorites: (itemId) => API.post(`/favourites/PRODUCT/${itemId}`), 
  
  removeFromFavorites: (itemId) => API.delete(`/favourites/PRODUCT/${itemId}`),

  addProductReview: (productId, reviewData) => 
    API.post(`/api/products/${productId}/review`, reviewData),


 

  //shahd checkout



// 1. جلب السلة (بنبعت الـ userId كـ Query Parameter)
  getCart: (userId) => API.get("/api/v1/cart/items", { params: { userId: Number(userId) } }),

  // 2. الإضافة للسلة (التعديل اللي جنى طلبته: الـ ID في الـ Body مش في الـ URL)
  addToCart: async (userId, productId, quantity) => {
    // نبعت الـ userId جوه الـ Object معproductId
    const response = await axios.post(`${API_BASE_URL}/cart/add`, {
      userId: userId,    // تأكدي إن الاسم هنا (userId) هو نفس اللي جنى مستنياه في الـ DTO
      productId: productId,
      quantity: quantity
    });
    return response.data;
  },

  // 3. تحديث الكمية
  updateCartQuantity: (userId, productId, quantity) => 
    API.put("/api/v1/cart/update", null, { 
      params: { 
        userId: Number(userId), 
        productId: Number(productId), 
        quantity: Number(quantity) 
      } 
    }),

  // 4. حذف منتج
  deleteFromCart: (userId, productId) => 
    API.delete("/api/v1/cart/remove", { 
      params: { 
        userId: Number(userId), 
        productId: Number(productId) 
      } 
    }),

  // 5. إتمام الطلب
  processCheckout: (checkoutData) => 
    API.post("/api/v1/orders/checkout", checkoutData).then(res => res.data),
};