import React from 'react';
import OrderSummary from "../../../components/checkout/OrderSummary";

const PaymentInfotwo = ({ onNext, onBack, cartItems = [], subtotal = 0, formData = {} }) => {

    const itemsCount = (cartItems || []).reduce((acc, item) => acc + (item?.quantity || 0), 0);
    const calculatedSubtotal = (cartItems || []).reduce((acc, item) => 
        acc + ((item?.product?.price || 0) * (item?.quantity || 0)), 0);
    const finalSubtotal = (subtotal > 0) ? subtotal : calculatedSubtotal;

    return (
        <div className="min-h-screen bg-[#FAFAFA] font-Urbanist">
            <div className="max-w-[1200px] mx-auto px-4 py-10">
                <h1 className="text-[28px] font-bold text-[#363636] mb-8">Check out</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-8">
                        
                        {/* Delivery Address Review */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <h2 className="text-lg font-bold text-[#363636]">Delivery Address</h2>
                                <button onClick={onBack} className="text-xs bg-[#E8E8E8] px-3 py-1 rounded-lg text-[#666]">✏️ Edit</button>
                            </div>
                            <div className="bg-white p-6 rounded-2xl border border-[#ECECEC] shadow-sm space-y-2">
                                <p className="font-bold text-[#363636]">👤 {formData.userName || "Customer Name"}</p>
                                <p className="text-sm text-[#717171]">📞 +20 {formData.phone}</p>
                                <p className="text-sm text-[#717171]">📍 {formData.address}</p>
                            </div>
                        </div>

                        {/* Payment Detail Review */}
                     {/* Payment Detail Review */}
<div className="space-y-4">
    <h2 className="text-lg font-bold text-[#363636]">Payment Detail</h2>
    <div className="bg-white p-6 rounded-2xl border border-[#ECECEC] shadow-sm flex items-start gap-4">
        <div className="bg-[#f0f4f4] p-3 rounded-lg text-[#1A1F71] font-black italic">VISA</div>
        <div>
            <p className="text-sm font-medium text-[#363636]">
                {/* تم تعديل السطر بالأسفل ليصبح فارغاً إذا لم يوجد رقم كارت */}
                {formData.cardNumber ? `**** **** **** ${formData.cardNumber.slice(-4)}` : ""}
            </p>
            <p className="text-xs text-[#717171] mt-1">{formData.userName || ""}</p>
        </div>
    </div>
</div>
                    </div>

                    <div className="w-full lg:sticky lg:top-32">
                        <OrderSummary
                            itemsCount={itemsCount}
                            subtotal={finalSubtotal} 
                            deliveryCost={50.0}
                            buttonText="Confirm " 
                            onContinue={onNext} // هينقلنا لـ Step 4 (Complete)
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentInfotwo;