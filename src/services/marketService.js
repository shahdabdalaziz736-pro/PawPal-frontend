import API from "./api";

export const marketService = {
  getProducts: (params) => API.get("/api/products", { params }),
  getProductById: (id) => API.get(`/api/products/${id}`),
  addProductReview: (productId, reviewData) => 
    API.post(`/api/products/${productId}/review`, reviewData),

  // إضافة للمفضلة
  addToFavorites: (productId) => API.post(`/favourites/products/${productId}`),

  // حذف من المفضلة - تعديل ليستخدم API الموحد اللي عندك في آخر الملف
  removeFromFavorites: (productId) => API.delete(`/favourites/PRODUCT/${productId}`)
};