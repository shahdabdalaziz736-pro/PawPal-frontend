// import React, { useState, useEffect } from "react";
// import { Trash2, Plus, Minus, Loader2, ShoppingBag } from "lucide-react";
// import { marketService } from "../../../services/marketService";
// import { checkoutService } from "../../../services/checkoutService"; // إضافة السيرفس الجديد
// import OrderSummary from "../../../components/checkout/OrderSummary";

// // const SelectPayment = ({ onNext, userId }) => {
// //   const [cartItems, setCartItems] = useState([]);
// //   const [subtotal, setSubtotal] = useState(0);
// //   const [loading, setLoading] = useState(true);
// // يفضل تمرير userEmail بدلاً من userId إذا كان الـ Checkout يعتمد عليه

// const SelectPayment = ({ onNext, userEmail }) => {
//   const [cartItems, setCartItems] = useState([]);
//   const [subtotal, setSubtotal] = useState(0);
//   const [loading, setLoading] = useState(true);

//   // // 1. جلب بيانات السلة عند فتح الصفحة
//   // useEffect(() => {
//   //     if (userId) {
//   //         fetchCart();
//   //     } else {
//   //         setLoading(false);
//   //     }
//   // }, [userId]);

//   // const fetchCart = async () => {
//   //     try {
//   //         setLoading(true);
//   //         // التعديل هنا لاستخدام checkoutService
//   //         const response = await checkoutService.getCart(userId);

//   //         const items = response.data?.items || (Array.isArray(response.data) ? response.data : []);
//   //         setCartItems(items);

//   //         // حساب الإجمالي (Subtotal)
//   //         const total = items.reduce((acc, item) => {
//   //             const price = item.product?.price || 0;
//   //             return acc + (price * item.quantity);
//   //         }, 0);

//   //         setSubtotal(total);
//   //     } catch (error) {
//   //         console.error("Error fetching cart:", error);
//   //         setCartItems([]);
//   //         setSubtotal(0);
//   //     } finally {
//   //         setLoading(false);
//   //     }
//   // };

//   // // 2. تحديث الكمية (+ أو -)
//   // const handleUpdateQuantity = async (productId, newQuantity) => {
//   //     if (newQuantity < 1) return;
//   //     try {
//   //         // التعديل هنا لاستخدام checkoutService
//   //         await checkoutService.updateCartQuantity(userId, productId, newQuantity);
//   //         await fetchCart();
//   //     } catch (error) {
//   //         console.error("Failed to update quantity:", error);
//   //     }
//   // };

//   // // 3. حذف منتج من السلة
//   // const handleDeleteItem = async (productId) => {
//   //     try {
//   //         // التعديل هنا لاستخدام checkoutService
//   //         await checkoutService.deleteFromCart(userId, productId);
//   //         await fetchCart();
//   //     } catch (error) {
//   //         console.error("Failed to delete item:", error);
//   //     }
//   // };

//   // if (loading) {
//   //     return (
//   //         <div className="flex flex-col justify-center items-center h-80 gap-4">
//   //             <Loader2 className="animate-spin text-[#78a19b]" size={48} />
//   //             <p className="text-gray-400 font-bold uppercase text-xs tracking-widest animate-pulse">
//   //                 Loading your treats...
//   //             </p>
//   //         </div>
//   //     );

//   //===============Jnan=========
//   //=============== التعديلات الرئيسية =========
//   // داخل SelectPayment.jsx
//   useEffect(() => {
//     if (userEmail) {
//       fetchCart();
//     } else {
//       // إذا لم يوجد إيميل (مستخدم غير مسجل)، أوقفي التحميل لعرض رسالة "السلة فارغة"
//       setLoading(false);
//     }
//   }, [userEmail]);

//   const fetchCart = async () => {
//     try {
//       setLoading(true);
//       const response = await checkoutService.getCart(userEmail);

//       // تأكدي من هيكلة البيانات القادمة من الباك إند
//       const items = response.items || [];
//       setCartItems(items);

//       const total = items.reduce((acc, item) => {
//         const price = item.product?.price || 0;
//         return acc + price * item.quantity;
//       }, 0);

//       setSubtotal(total);
//     } catch (error) {
//       console.error("Error fetching cart:", error);
//       setCartItems([]);
//     } finally {
//       setLoading(false); // هذا السطر سيضمن اختفاء الـ Loader في كل الحالات
//     }
//   };

//   return (
//     <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mt-8">
//       {/* جدول المنتجات - الجانب الأيسر */}
//       <div className="lg:col-span-2 overflow-x-auto bg-white rounded-3xl p-4 shadow-sm border border-gray-50">
//         <table className="w-full text-left border-separate border-spacing-y-4">
//           <thead className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">
//             <tr>
//               <th className="px-4 pb-2">Product</th>
//               <th className="px-4 pb-2 text-center">Price</th>
//               <th className="px-4 pb-2 text-center">Quantity</th>
//               <th className="px-4 pb-2 text-center">Total</th>
//               <th className="px-4 pb-2"></th>
//             </tr>
//           </thead>
//           <tbody>
//             {cartItems.length > 0 ? (
//               cartItems.map((item) => (
//                 <tr
//                   key={item.product?.id || Math.random()}
//                   className="bg-white shadow-sm border border-gray-100 rounded-2xl transition-all hover:shadow-md"
//                 >
//                   <td className="px-4 py-4 flex items-center gap-4">
//                     <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0 p-1">
//                       <img
//                         src={
//                           item.product?.imagePath ||
//                           "https://via.placeholder.com/150"
//                         }
//                         className="w-full h-full object-contain mix-blend-multiply"
//                         alt={item.product?.name}
//                       />
//                     </div>
//                     <div>
//                       <h4 className="font-bold text-[#363636] text-sm uppercase leading-tight">
//                         {item.product?.name || "PawPal Item"}
//                       </h4>
//                       <p className="text-[#78a19b] text-[9px] font-black mt-1 uppercase tracking-tighter">
//                         ID: {item.product?.id}
//                       </p>
//                     </div>
//                   </td>
//                   <td className="px-4 py-4 text-center font-bold text-[#363636] text-sm">
//                     {item.product?.price?.toLocaleString()}{" "}
//                     <span className="text-[10px]">EGP</span>
//                   </td>
//                   <td className="px-4 py-4">
//                     <div className="flex items-center justify-center gap-3 bg-gray-50 w-fit mx-auto px-2 py-1 rounded-lg border border-gray-100">
//                       <button
//                         onClick={() =>
//                           handleUpdateQuantity(
//                             item.product.id,
//                             item.quantity - 1,
//                           )
//                         }
//                         className="text-gray-400 hover:text-red-400 transition-colors"
//                       >
//                         <Minus size={12} />
//                       </button>
//                       <span className="font-bold text-xs min-w-[15px] text-center">
//                         {item.quantity}
//                       </span>
//                       <button
//                         onClick={() =>
//                           handleUpdateQuantity(
//                             item.product.id,
//                             item.quantity + 1,
//                           )
//                         }
//                         className="text-gray-400 hover:text-[#78a19b] transition-colors"
//                       >
//                         <Plus size={12} />
//                       </button>
//                     </div>
//                   </td>
//                   <td className="px-4 py-4 text-center font-black text-[#78a19b] text-sm">
//                     {(item.product?.price * item.quantity).toLocaleString()}{" "}
//                     <span className="text-[10px]">EGP</span>
//                   </td>
//                   <td className="px-4 py-4 text-right">
//                     <button
//                       onClick={() => handleDeleteItem(item.product.id)}
//                       className="p-2 text-gray-300 hover:text-red-500 transition-colors"
//                     >
//                       <Trash2 size={16} />
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="5" className="py-20 text-center">
//                   <div className="flex flex-col items-center gap-4 opacity-20">
//                     <ShoppingBag size={48} />
//                     <p className="font-bold uppercase tracking-widest text-xs">
//                       Your cart is empty
//                     </p>
//                   </div>
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* ملخص الطلب - الجانب الأيمن */}
//       <div className="w-full sticky top-10">
//         <OrderSummary
//           itemsCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
//           subtotal={subtotal}
//           deliveryCost={50.0}
//           onContinue={onNext}
//         />
//       </div>
//     </div>
//   );
// };

// export default SelectPayment;

// =====Jana==========

import React, { useState, useEffect } from "react";
import { Trash2, Plus, Minus, Loader2, ShoppingBag } from "lucide-react";
import { checkoutService } from "../../../services/checkoutService";
import OrderSummary from "../../../components/checkout/OrderSummary";

const SelectPayment = ({ onNext, userEmail }) => {
  const [cartItems, setCartItems] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userEmail) {
      fetchCart();
    } else {
      setLoading(false);
    }
  }, [userEmail]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const result = await checkoutService.getCart(userEmail);

      const items = result.items || [];

      // حسبة يدوية لضمان تحديث السعر الفرعي فوراً في الفرونت إند
      const calculatedSubtotal = items.reduce((acc, item) => {
        const price = item.product?.price || 0;
        const quantity = item.quantity || 0;
        return acc + price * quantity;
      }, 0);

      setCartItems(items);

      // نستخدم السعر القادم من الباك إند، وإذا كان 0 نستخدم الحسبة اليدوية
      setSubtotal(result.subtotal > 0 ? result.subtotal : calculatedSubtotal);
    } catch (error) {
      console.error("Error fetching cart:", error);
      setCartItems([]);
      setSubtotal(0);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await checkoutService.updateCartQuantity(
        userEmail,
        productId,
        newQuantity,
      );
      await fetchCart(); // تحديث البيانات والحسابات
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const handleDeleteItem = async (productId) => {
    try {
      await checkoutService.deleteFromCart(userEmail, productId);
      await fetchCart(); // تحديث البيانات والحسابات
    } catch (error) {
      console.error("Failed to delete item:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-80 gap-4">
        <Loader2 className="animate-spin text-[#78a19b]" size={48} />
        <p className="text-gray-400 font-bold uppercase text-xs tracking-widest animate-pulse">
          Loading your treats...
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mt-8">
      {/* جدول المنتجات */}
      <div className="lg:col-span-2 overflow-x-auto bg-white rounded-3xl p-4 shadow-sm border border-gray-50">
        <table className="w-full text-left border-separate border-spacing-y-4">
          <thead className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">
            <tr>
              <th className="px-4 pb-2">Product</th>
              <th className="px-4 pb-2 text-center">Price</th>
              <th className="px-4 pb-2 text-center">Quantity</th>
              <th className="px-4 pb-2 text-center">Total</th>
              <th className="px-4 pb-2"></th>
            </tr>
          </thead>
          <tbody>
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <tr
                  key={item.product?.id || Math.random()}
                  className="bg-white shadow-sm border border-gray-100 rounded-2xl transition-all hover:shadow-md"
                >
                  <td className="px-4 py-4 flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0 p-1">
                      <img
                        src={
                          item.product?.imageUrl || "https://picsum.photos/200"
                        }
                        className="w-full h-full object-contain"
                        alt={item.product?.name}
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#363636] text-sm uppercase leading-tight">
                        {item.product?.name}
                      </h4>
                      {/* <p className="text-[#78a19b] text-[9px] font-black mt-1 uppercase">
                        ID: {item.product?.id}
                      </p> */}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center font-bold text-[#363636] text-sm">
                    {item.product?.price?.toLocaleString()}{" "}
                    <span className="text-[10px]">EGP</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-3 bg-gray-50 w-fit mx-auto px-2 py-1 rounded-lg border border-gray-100">
                      <button
                        onClick={() =>
                          handleUpdateQuantity(
                            item.product.id,
                            item.quantity - 1,
                          )
                        }
                        className="text-gray-400 hover:text-red-400 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-bold text-xs">{item.quantity}</span>
                      <button
                        onClick={() =>
                          handleUpdateQuantity(
                            item.product.id,
                            item.quantity + 1,
                          )
                        }
                        className="text-gray-400 hover:text-[#78a19b] transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center font-black text-[#78a19b] text-sm">
                    {(item.product?.price * item.quantity).toLocaleString()}{" "}
                    <span className="text-[10px]">EGP</span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => handleDeleteItem(item.product.id)}
                      className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-20 text-center">
                  <div className="flex flex-col items-center gap-4 opacity-20">
                    <ShoppingBag size={48} />
                    <p className="font-bold uppercase tracking-widest text-xs">
                      Your cart is empty
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ملخص الطلب الجانبي */}
      <div className="w-full lg:sticky lg:top-32">
        <OrderSummary
          itemsCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
          subtotal={subtotal}
          deliveryCost={50.0}
          onContinue={onNext}
        />
      </div>
    </div>
  );
};

export default SelectPayment;
