// import API from "./api";

// /**
//  * Checkout Service - PawPal Project
//  * يجمع كل العمليات الخاصة بالسلة وإتمام الطلبات
//  */

// export const checkoutService = {

//   // --- [ SECTION: CART OPERATIONS ] ---

//   // 1. جلب السلة (مع التأكد من تحويل الـ userId لرقم)
//   getCart: async (userId) => {
//     try {
//       const response = await API.get("/api/v1/cart/items", {
//         params: { userId: Number(userId) }
//       });
//       // بنرجع هيكل بيانات منظم للـ Frontend
//       return {
//         items: response.data.items || [],
//         subtotal: response.data.totalPrice || 0,
//         deliveryCost: 50.0 // تكلفة توصيل ثابتة أو حسب الباك إند
//       };
//     } catch (error) {
//       console.error("Error fetching cart:", error);
//       throw error.response?.data || "Failed to load cart";
//     }
//   },

//   // 2. الإضافة للسلة
//   addToCart: async (userId, productId, quantity) => {
//     try {
//       const response = await API.post("/api/v1/cart/add", {
//         userId: Number(userId),
//         productId: Number(productId),
//         quantity: Number(quantity)
//       });
//       return response.data;
//     } catch (error) {
//       console.error("Error adding to cart:", error);
//       throw error.response?.data || "Failed to add item to cart";
//     }
//   },

//   // 3. تحديث كمية منتج في السلة
//   updateCartQuantity: async (userId, productId, quantity) => {
//     try {
//       const response = await API.put("/api/v1/cart/update", null, {
//         params: {
//           userId: Number(userId),
//           productId: Number(productId),
//           quantity: Number(quantity)
//         }
//       });
//       return response.data;
//     } catch (error) {
//       console.error("Error updating cart:", error);
//       throw error.response?.data || "Failed to update quantity";
//     }
//   },

//   // 4. حذف منتج من السلة
//   deleteFromCart: async (userId, productId) => {
//     try {
//       const response = await API.delete("/api/v1/cart/remove", {
//         params: {
//           userId: Number(userId),
//           productId: Number(productId)
//         }
//       });
//       return response.data;
//     } catch (error) {
//       console.error("Error deleting from cart:", error);
//       throw error.response?.data || "Failed to remove item";
//     }
//   },

//   // --- [ SECTION: CHECKOUT OPERATIONS ] ---

//   // 5. إتمام الطلب (Checkout)
//   // بياخد كائن يحتوي على (userId, address, paymentMethod, الخ)
//   processCheckout: async (checkoutData) => {
//     try {
//       const response = await API.post("/api/v1/orders/checkout", checkoutData);
//       return response.data;
//     } catch (error) {
//       console.error("Checkout process failed:", error);
//       throw error.response?.data || "Checkout failed";
//     }
//   }
// };

// export default checkoutService;

///////////===Jana=============
import API from "./api";

/**
 * Checkout Service - PawPal Project (Updated for Email-based Auth)
 */

export const checkoutService = {
  // --- [ SECTION: CART OPERATIONS ] ---

  // 1. جلب السلة باستخدام الإيميل
  getCart: async (email) => {
    try {
      const response = await API.get("/api/v1/cart/items", {
        params: { email: email }, // نرسل الإيميل كـ Query Parameter
      });

      // التعامل مع رد الباك إند: إما كائن يحتوي على items أو المصفوفة مباشرة
      const items =
        response.data.items ||
        (Array.isArray(response.data) ? response.data : []);

      return {
        items: items,
        subtotal: response.data.totalPrice || 0,
        deliveryCost: 50.0,
      };
    } catch (error) {
      console.error("Error fetching cart:", error);
      throw error.response?.data || "Failed to load cart";
    }
  },

  // 💡 الدالة الجديدة لتفريغ السلة بالكامل
  clearCart: async (email) => {
    try {
      const response = await API.delete("/api/v1/cart/clear", {
        params: { email: email }, // ترسل كـ Query Parameter (?email=...)
      });
      return response.data;
    } catch (error) {
      console.error("Error clearing cart:", error);
      throw error.response?.data || "Failed to clear cart";
    }
  },

  // 2. الإضافة للسلة (تستخدم الإيميل الآن)
  addToCart: async (email, productId, quantity) => {
    try {
      const response = await API.post("/api/v1/cart/add", {
        email: email, // نرسل الإيميل في الـ Body
        productId: Number(productId),
        quantity: Number(quantity),
      });
      return response.data;
    } catch (error) {
      console.error("Error adding to cart:", error);
      throw error.response?.data || "Failed to add item to cart";
    }
  },

  // 3. تحديث كمية منتج في السلة
  updateCartQuantity: async (email, productId, quantity) => {
    try {
      // إرسال البيانات للباك إند (تأكدي إذا كان الباك إند يستقبلها كـ Params أو Body)
      // هنا سنستخدم الـ Body كأفضل ممارسة للـ PUT
      const response = await API.put("/api/v1/cart/update", {
        email: email,
        productId: Number(productId),
        quantity: Number(quantity),
      });
      return response.data;
    } catch (error) {
      console.error("Error updating cart:", error);
      throw error.response?.data || "Failed to update quantity";
    }
  },

  // 4. حذف منتج من السلة (تحديث لتتوافق مع @RequestParam في الباك إند)
  deleteFromCart: async (email, productId) => {
    try {
      const response = await API.delete("/api/v1/cart/remove", {
        params: {
          email: email, // ترسل كـ Query Parameter (?email=...)
          productId: Number(productId), // ترسل كـ Query Parameter (&productId=...)
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error deleting from cart:", error);
      throw error.response?.data || "Failed to remove item";
    }
  },

  // --- [ SECTION: CHECKOUT OPERATIONS ] ---

  // 5. إتمام الطلب (Checkout)
  processCheckout: async (checkoutData) => {
    try {
      // تأكدي أن checkoutData تحتوي على الـ email الآن بدلاً من userId
      const response = await API.post("/api/v1/orders/checkout", checkoutData);
      return response.data;
    } catch (error) {
      console.error("Checkout process failed:", error);
      throw error.response?.data || "Checkout failed";
    }
  },
};

export default checkoutService;
