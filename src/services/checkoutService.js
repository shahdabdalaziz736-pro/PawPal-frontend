import API from "./api";

/**
 * Checkout Service - PawPal Project
 * يجمع كل العمليات الخاصة بالسلة وإتمام الطلبات
 */

export const checkoutService = {
  
  // --- [ SECTION: CART OPERATIONS ] ---

  // 1. جلب السلة (مع التأكد من تحويل الـ userId لرقم)
  getCart: async (userId) => {
    try {
      const response = await API.get("/api/v1/cart/items", { 
        params: { userId: Number(userId) } 
      });
      // بنرجع هيكل بيانات منظم للـ Frontend
      return {
        items: response.data.items || [],
        subtotal: response.data.totalPrice || 0,
        deliveryCost: 50.0 // تكلفة توصيل ثابتة أو حسب الباك إند
      };
    } catch (error) {
      console.error("Error fetching cart:", error);
      throw error.response?.data || "Failed to load cart";
    }
  },

  // 2. الإضافة للسلة
  addToCart: async (userId, productId, quantity) => {
    try {
      const response = await API.post("/api/v1/cart/add", {
        userId: Number(userId),
        productId: Number(productId),
        quantity: Number(quantity)
      });
      return response.data;
    } catch (error) {
      console.error("Error adding to cart:", error);
      throw error.response?.data || "Failed to add item to cart";
    }
  },

  // 3. تحديث كمية منتج في السلة
  updateCartQuantity: async (userId, productId, quantity) => {
    try {
      const response = await API.put("/api/v1/cart/update", null, { 
        params: { 
          userId: Number(userId), 
          productId: Number(productId), 
          quantity: Number(quantity) 
        } 
      });
      return response.data;
    } catch (error) {
      console.error("Error updating cart:", error);
      throw error.response?.data || "Failed to update quantity";
    }
  },

  // 4. حذف منتج من السلة
  deleteFromCart: async (userId, productId) => {
    try {
      const response = await API.delete("/api/v1/cart/remove", { 
        params: { 
          userId: Number(userId), 
          productId: Number(productId) 
        } 
      });
      return response.data;
    } catch (error) {
      console.error("Error deleting from cart:", error);
      throw error.response?.data || "Failed to remove item";
    }
  },

  // --- [ SECTION: CHECKOUT OPERATIONS ] ---

  // 5. إتمام الطلب (Checkout)
  // بياخد كائن يحتوي على (userId, address, paymentMethod, الخ)
  processCheckout: async (checkoutData) => {
    try {
      const response = await API.post("/api/v1/orders/checkout", checkoutData);
      return response.data;
    } catch (error) {
      console.error("Checkout process failed:", error);
      throw error.response?.data || "Checkout failed";
    }
  }
};

export default checkoutService;