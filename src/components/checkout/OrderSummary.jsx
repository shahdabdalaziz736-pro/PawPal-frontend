import React from 'react';

const OrderSummary = ({ subtotal = 0, deliveryCost = 50, itemsCount = 0, onContinue, buttonText = "Continue" }) => {
    console.log("OrderSummary Received:", { subtotal, itemsCount });
    // تحويل القيم لأرقام لضمان العمليات الحسابية ومنع ظهور أخطاء لو كانت البيانات String
    const s = Number(subtotal) || 0;
    const d = Number(deliveryCost) || 0;
    const count = Number(itemsCount) || 0;
    const total = s + d;

    return (
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-32 font-Urbanist">
            <h3 className="text-xl font-black text-[#363636] mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
                {/* عدد العناصر */}
                <div className="flex justify-between text-gray-400 text-sm font-medium">
                    <span>Quantity</span>
                    <span className="text-[#363636]">({count < 10 ? `0${count}` : count}) Items</span>
                </div>
                
                {/* المجموع الفرعي */}
                <div className="flex justify-between text-gray-400 text-sm font-medium">
                    <span>Subtotal</span>
                    <span className="text-[#363636]">{s.toLocaleString(undefined, {minimumFractionDigits: 2})} EGP</span>
                </div>

                {/* تكلفة التوصيل */}
                <div className="flex justify-between text-gray-400 text-sm font-medium">
                    <span>Delivery Cost</span>
                    <span className="text-[#363636]">{d.toFixed(2)} EGP</span>
                </div>
                
                {/* الخصم (ثابت حالياً) */}
                <div className="flex justify-between text-gray-400 text-sm font-medium">
                    <span>Discount</span>
                    <span className="text-red-400 font-bold">-0.00 EGP</span>
                </div>
                
                {/* الإجمالي النهائي */}
                <div className="border-t border-dashed border-gray-200 pt-4 flex justify-between items-center">
                    <span className="font-black text-[#363636] text-lg">Total</span>
                    <span className="font-black text-[#78a19b] text-2xl">
                        {total.toLocaleString(undefined, {minimumFractionDigits: 2})} EGP
                    </span>
                </div>
            </div>

            {/* زر الاستمرار - يتغير لونه ويصبح Disabled إذا كانت السلة فارغة */}
            <button 
                onClick={onContinue}
                disabled={count === 0 && s === 0}
                className={`w-full py-4 rounded-2xl font-bold transition-all shadow-lg active:scale-95 disabled:cursor-not-allowed ${
                    (count === 0 && s === 0) ? 'bg-gray-300' : 'bg-[#78a19b] hover:bg-[#363636] text-white'
                }`}
            >
                {buttonText}
            </button>
        </div>
    );
};

export default OrderSummary;