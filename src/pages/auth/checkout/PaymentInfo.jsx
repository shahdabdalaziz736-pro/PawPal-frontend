import React, { useState, useEffect } from 'react';
import axios from 'axios';
import OrderSummary from "../../../components/checkout/OrderSummary";

const PaymentInfo = ({ onNext, onBack, cartItems = [], subtotal = 0 }) => {
    // حالة لتخزين بيانات العميل
    const [userData, setUserData] = useState({
        userName: '',
        email: '',
        phone: '',
        address: ''
    });

    // حالة لتخزين بيانات الدفع
    const [paymentData, setPaymentData] = useState({
        cardNumber: '',
        day: '',
        month: '',
        cvc: ''
    });

    const [loadingProfile, setLoadingProfile] = useState(true);

    // جلب بيانات البروفايل تلقائياً عند تحميل الصفحة
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                if (token) {
                    const response = await axios.get('http://localhost:8092/users/profile', {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    setUserData({
                        userName: response.data.userName || '',
                        email: response.data.email || '',
                        phone: response.data.phone || '',
                        address: response.data.address || ''
                    });
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            } finally {
                setLoadingProfile(false);
            }
        };
        fetchProfile();
    }, []);

    // الحسابات البرمجية لضمان عدم ظهور أصفار في حالة تأخر الـ API
    const itemsCount = (cartItems || []).reduce((acc, item) => {
        return acc + (item?.quantity || 0);
    }, 0);

    const calculatedSubtotal = (cartItems || []).reduce((acc, item) => {
        const price = item?.product?.price || 0;
        const quantity = item?.quantity || 0;
        return acc + (price * quantity);
    }, 0);

    const finalSubtotal = (subtotal > 0) ? subtotal : calculatedSubtotal;

    const inputClass = "w-full h-[52px] px-4 bg-white border border-[#ECECEC] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[#78a19b] transition-all placeholder:text-[#B0B0B0]";

    return (
        <div className="min-h-screen bg-[#FAFAFA] font-Urbanist">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <h1 className="text-[28px] font-bold text-[#363636] mb-8">Check out</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                    <div className="lg:col-span-2 space-y-10">
                        
                        {/* Purchase Information Section */}
                        <div className="space-y-6">
                            <h2 className="text-xl font-bold text-[#363636]">Purchase Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[#363636]">User Name</label>
                                    <input 
                                        type="text" 
                                        placeholder="Enter Your Name" 
                                        value={userData.userName} 
                                        onChange={(e) => setUserData({ ...userData, userName: e.target.value })} 
                                        className={inputClass} 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[#363636]">Email</label>
                                    <input 
                                        type="email" 
                                        placeholder="Enter Your Email" 
                                        value={userData.email} 
                                        onChange={(e) => setUserData({ ...userData, email: e.target.value })} 
                                        className={inputClass} 
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[#363636]">Phone Number</label>
                                    <div className="flex gap-3">
                                        <div className="h-[52px] min-w-[75px] flex items-center justify-center bg-white border border-[#ECECEC] rounded-xl text-sm text-[#8E9CB2]">+20</div>
                                        <input 
                                            type="text" 
                                            placeholder="Enter Your Phone Number" 
                                            value={userData.phone} 
                                            onChange={(e) => setUserData({ ...userData, phone: e.target.value })} 
                                            className={inputClass} 
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[#363636]">Address</label>
                                    <input 
                                        type="text" 
                                        placeholder="Enter Your Address" 
                                        value={userData.address} 
                                        onChange={(e) => setUserData({ ...userData, address: e.target.value })} 
                                        className={inputClass} 
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Payment Detail Section */}
                        <div className="space-y-6 pt-4">
                            <h2 className="text-xl font-bold text-[#363636]">Payment Detail</h2>
                            <div className="space-y-5">
                                <div className="relative space-y-2">
                                    <label className="text-sm font-medium text-[#363636]">Card Number</label>
                                    <div className="relative">
                                        <input 
                                            type="text" 
                                            placeholder="Enter Your Card Number" 
                                            value={paymentData.cardNumber} 
                                            onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })} 
                                            className={`${inputClass} pr-14`} 
                                        />
                                        <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-black italic text-[#1A1F71]">VISA</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-[#363636]">Expire Date & CVV</label>
                                    <div className="grid grid-cols-3 gap-4">
                                        <input type="text" placeholder="Day" value={paymentData.day} className={`${inputClass} text-center`} onChange={(e) => setPaymentData({ ...paymentData, day: e.target.value })} />
                                        <input type="text" placeholder="Month" value={paymentData.month} className={`${inputClass} text-center`} onChange={(e) => setPaymentData({ ...paymentData, month: e.target.value })} />
                                        <input type="text" placeholder="CVC" value={paymentData.cvc} className={`${inputClass} text-center`} onChange={(e) => setPaymentData({ ...paymentData, cvc: e.target.value })} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button onClick={onBack} className="text-[#78a19b] font-semibold text-sm hover:underline mt-4 transition-all">
                            ← Back to payment selection
                        </button>
                    </div>

                    {/* ملخص الطلب - يرسل البيانات كاملة للأب عند الضغط على Continue */}
                    <div className="w-full lg:sticky lg:top-32">
                        <OrderSummary
                            itemsCount={itemsCount}
                            subtotal={finalSubtotal} 
                            deliveryCost={50.0}
                            buttonText="Continue" 
                            onContinue={() => onNext({ ...userData, ...paymentData })}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentInfo;