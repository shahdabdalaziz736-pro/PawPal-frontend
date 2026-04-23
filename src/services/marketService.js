import axios from 'axios';

const API_URL = "http://localhost:8092/api/products";

export const marketService = {
  // جلب المنتجات مع الفلاتر
  getProducts: (params) => axios.get(API_URL, { params }),
  
  // جلب تفاصيل منتج واحد
  getProductById: (id) => axios.get(`${API_URL}/${id}`),
  
  // إضافة تقييم
  addReview: (productId, reviewData) => 
    axios.post(`${API_URL}/${productId}/review`, reviewData),
};