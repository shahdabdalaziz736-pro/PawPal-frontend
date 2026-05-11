import React from 'react';
import { checkoutService } from '../../services/checkoutService'; // إضافة السيرفس الجديد

const OrderSummary = ({ subtotal, deliveryCost = 50, itemsCount, onContinue, buttonText = "Continue" }) => {
    // الحسابات بتيجي من الباك ونعرضها هنا
    const total = subtotal + deliveryCost;

    return (
        <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-32">
            <h3 className="text-xl font-black text-[#363636] mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 text-sm font-medium">
                    <span>Quantity</span>
                    <span className="text-[#363636]">({itemsCount < 10 ? `0${itemsCount}` : itemsCount}) Items</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm font-medium">
                    <span>Delivery Cost</span>
                    <span className="text-[#363636]">{deliveryCost.toFixed(2)} EGP</span>
                </div>
                <div className="flex justify-between text-gray-500 text-sm font-medium">
                    <span>Discount</span>
                    <span className="text-red-400 font-bold">-0.00 EGP</span>
                </div>
                
                <div className="border-t border-dashed border-gray-200 pt-4 flex justify-between items-center">
                    <span className="font-black text-[#363636] text-lg">Total</span>
                    <span className="font-black text-[#78a19b] text-2xl">{total.toFixed(2)} EGP</span>
                </div>
            </div>

            <button 
                onClick={onContinue}
                className="w-full py-4 bg-[#4A5568] text-white rounded-2xl font-bold hover:bg-[#363c4a] transition-all shadow-lg active:scale-95"
            >
                {buttonText}
            </button>
        </div>
    );
};

export default OrderSummary;