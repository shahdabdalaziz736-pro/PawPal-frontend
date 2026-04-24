import API from "./api";

export const marketService = {
  // جلب كل المنتجات
  getProducts: (params) => API.get("/api/products", { params }),

  // جلب منتج واحد - ده اللي الصفحة محتاجاه عشان تفتح
  getProductById: (id) => API.get(`/api/products/${id}`),

  // إضافة تقييم
  addProductReview: (productId, reviewData) => 
    API.post(`/api/products/${productId}/review`, reviewData),
};