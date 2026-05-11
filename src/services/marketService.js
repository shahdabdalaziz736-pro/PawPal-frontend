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


};




