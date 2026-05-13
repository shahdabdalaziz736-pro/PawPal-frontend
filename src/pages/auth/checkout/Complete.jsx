import React from 'react';
import { Check, User, Phone, MapPin } from 'lucide-react';

// أضفت orderId هنا كـ prop جديد
const Complete = ({ formData = {}, cartItems = [], orderId }) => {
    // حساب الإجمالي بناءً على المنتجات الفعلية فقط
    const subtotal = cartItems.reduce((acc, item) => acc + (item.product?.price * item.quantity), 0);
    const deliveryFee = cartItems.length > 0 ? 50 : 0; 
    const total = subtotal + deliveryFee;

    // التحقق من وجود بيانات الشحن
    const hasShippingInfo = formData.userName || formData.phone || formData.address;

    return (
        <div className="max-w-[750px] mx-auto py-12 px-4 font-Urbanist animate-in fade-in duration-700">
            {/* Success Icon Section */}
            <div className="flex flex-col items-center text-center mb-12">
                <div className="w-20 h-20 bg-[#78a19b] rounded-full flex items-center justify-center text-white mb-6 shadow-sm">
                    <Check size={42} strokeWidth={2.5} />
                </div>
                <h1 className="text-3xl font-bold text-[#333] mb-4">Payment Successful</h1>
                <p className="text-[#888] text-[14px] max-w-[550px] leading-relaxed">
                    Your payment was successful! Thank you for your purchase. A confirmation email has been sent, and your order is now being processed.
                </p>
            </div>

            {/* Delivery Address Section - Only shows if data exists */}
            {hasShippingInfo && (
                <div className="bg-[#F9F9F9] border border-[#EEEEEE] rounded-xl p-8 mb-6">
                    <h2 className="text-[#555] font-bold text-[17px] mb-5">Delivery Address</h2>
                    <div className="space-y-4 text-[#666]">
                        {formData.userName && (
                            <div className="flex items-center gap-3">
                                <User size={18} className="text-[#999]" />
                                <span className="text-[15px] font-medium">{formData.userName}</span>
                            </div>
                        )}
                        {formData.phone && (
                            <div className="flex items-center gap-3">
                                <Phone size={18} className="text-[#999]" />
                                <span className="text-[15px]">+20 {formData.phone}</span>
                            </div>
                        )}
                        {formData.address && (
                            <div className="flex items-start gap-3">
                                <MapPin size={18} className="text-[#999] mt-1" />
                                <span className="text-[15px] leading-relaxed">{formData.address}</span>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Order Summary Section */}
            <div className="bg-[#F9F9F9] border border-[#EEEEEE] rounded-xl p-8">
                <div className="mb-8">
                    {/* يعرض رقم الطلب فقط إذا كان موجوداً */}
                    <h2 className="text-[#555] font-bold text-[17px]">
                        Your Order {orderId ? `#${orderId}` : "Summary"}
                    </h2>
                    {cartItems.length > 0 && (
                        <p className="text-[#78a19b] text-[14px] font-semibold mt-1">Your order will arrive within 2 days</p>
                    )}
                </div>

                {cartItems.length > 0 ? (
                    <>
                        {/* Table Header */}
                        <div className="grid grid-cols-12 pb-4 border-b border-[#E5E5E5] text-[12px] font-bold text-[#BBB] uppercase tracking-widest">
                            <div className="col-span-6 text-left">Product</div>
                            <div className="col-span-3 text-center">Quantity</div>
                            <div className="col-span-3 text-right">Total Price</div>
                        </div>

                        {/* Products List */}
                        <div className="divide-y divide-[#EEEEEE]">
                            {cartItems.map((item, index) => (
                                <div key={index} className="grid grid-cols-12 py-6 items-center">
                                    <div className="col-span-6 flex items-center gap-5">
                                        <div className="w-16 h-16 bg-white border border-[#F0F0F0] rounded-xl p-2 shrink-0">
                                            <img 
                                                src={item.product?.imagePath} 
                                                alt={item.product?.name}
                                                className="w-full h-full object-contain"
                                                onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=No+Image'; }}
                                            />
                                        </div>
                                        <div>
                                            <h4 className="text-[13px] font-black text-[#444] leading-tight uppercase tracking-tight">
                                                {item.product?.name}
                                            </h4>
                                            {item.product?.description && (
                                                <p className="text-[11px] text-[#999] mt-1.5 font-medium line-clamp-1">
                                                    {item.product.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-span-3 text-center text-[15px] font-bold text-[#666]">
                                        {String(item.quantity || 0).padStart(2, '0')}
                                    </div>
                                    <div className="col-span-3 text-right text-[15px] font-black text-[#333]">
                                        {((item.product?.price || 0) * (item.quantity || 0)).toLocaleString()} EGP
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        {/* Total Section */}
                        <div className="mt-6 pt-6 border-t border-[#E5E5E5] flex justify-end">
                            <div className="text-right">
                                <span className="text-[#888] text-sm font-medium mr-4">Total Paid:</span>
                                <span className="text-[#78a19b] text-xl font-black">{total.toLocaleString()} EGP</span>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="py-8 text-center text-[#AAA] italic text-sm">
                        No items were processed in this order.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Complete;