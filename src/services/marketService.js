import API from "./api";
import axios from "axios"; // السطر ده كان ناقص

export const marketService = {
  // getProducts: (params) => API.get("/api/products", { params }),
  // getProductById: (id) => API.get(`/api/products/${id}`),

  //Jana
  getProducts: (params) => API.get("/api/products", { params }),
  getProductById: (id) => API.get(`/api/products/${id}`),

  // تصحيح: الـ Path لازم يطابق الـ Controller في الصورة (type ثم itemId)
  getFavoriteProducts: () => API.get("/favourites/products"),

  // هنا بنبعت النوع PRODUCT ثابت للماركت
  addToFavorites: (itemId) => API.post(`/favourites/PRODUCT/${itemId}`),

  removeFromFavorites: (itemId) => API.delete(`/favourites/PRODUCT/${itemId}`),

  addProductReview: (productId, reviewData) =>
    API.post(`/api/products/${productId}/review`, reviewData),

  //==========Jana=============
  // جوه marketService.js
  // داخل marketService.js
  // توحيد عملية الإضافة للسلة لتستخدم الإيميل دائماً
  addToCart: async (cartData) => {
    // cartData must contain: { email, productId, quantity }
    return await API.post("/api/v1/cart/add", cartData);
  },

  // داخل marketService.js
  getCart: (userId) => {
    return axios.get(`http://localhost:8092/api/v1/cart/${userId}`);
  },
};
