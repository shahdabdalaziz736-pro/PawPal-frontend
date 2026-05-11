import React, { useState, useContext } from 'react';
import { useTranslation } from 'react-i18next';
// استيراد السيرفس الجديد
import { checkoutService } from '../../services/checkoutService';
// استيراد الفرامز
import SelectPayment from './checkout/SelectPayment';
import PaymentInfo from './checkout/PaymentInfo';
import Complete from './checkout/Complete';
import Footer from '../../components/layout/Footer';
import { AuthContext } from '../../context/AuthContext';

const Check = () => {
    const { t } = useTranslation();
    const { user, userId } = useContext(AuthContext); // جلب الـ user والـ userId الجديد
    const [currentStep, setCurrentStep] = useState(1);

    const nextStep = () => setCurrentStep((prev) => prev + 1);
    const prevStep = () => setCurrentStep((prev) => prev - 1);

    return (
        // إضافة overflow-x-hidden هنا تمنع أي سكرول بالعرض نهائياً
        <div className="min-h-screen bg-white font-Urbanist overflow-x-hidden">
            <div className="max-w-[1200px] mx-auto pt-32 pb-20 px-4">
                
                {/* --- الـ Stepper --- */}
                <div className="flex justify-center items-center mb-16 gap-2 md:gap-10 flex-nowrap">
                    {/* الخطوة الأولى */}
                    <div className="flex items-center gap-2 md:gap-3 shrink-0">
                        <span className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-bold transition-all duration-300 ${currentStep >= 1 ? 'bg-[#A391C4] text-white' : 'bg-gray-200 text-gray-500'}`}>
                            1
                        </span>
                        <span className={`text-[12px] md:text-base font-medium whitespace-nowrap ${currentStep >= 1 ? 'text-[#363636]' : 'text-gray-400'}`}>
                            {t('check.select_payment', 'Select Payment')}
                        </span>
                    </div>

                    <div className={`h-[1px] w-4 md:w-16 shrink-0 transition-colors duration-300 ${currentStep > 1 ? 'bg-[#A391C4]' : 'bg-gray-200'}`}></div>

                    {/* الخطوة الثانية */}
                    <div className="flex items-center gap-2 md:gap-3 shrink-0">
                        <span className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-bold transition-all duration-300 ${currentStep >= 2 ? 'bg-[#A391C4] text-white' : 'bg-gray-200 text-gray-500'}`}>
                            2
                        </span>
                        <span className={`text-[12px] md:text-base font-medium whitespace-nowrap ${currentStep >= 2 ? 'text-[#363636]' : 'text-gray-400'}`}>
                            {t('check.payment_info', 'Payment Information')}
                        </span>
                    </div>

                    <div className={`h-[1px] w-4 md:w-16 shrink-0 transition-colors duration-300 ${currentStep > 2 ? 'bg-[#A391C4]' : 'bg-gray-200'}`}></div>

                    {/* الخطوة الثالثة */}
                    <div className="flex items-center gap-2 md:gap-3 shrink-0">
                        <span className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-bold transition-all duration-300 ${currentStep === 3 ? 'bg-[#A391C4] text-white' : 'bg-gray-200 text-gray-500'}`}>
                            3
                        </span>
                        <span className={`text-[12px] md:text-base font-medium whitespace-nowrap ${currentStep === 3 ? 'text-[#363636]' : 'text-gray-400'}`}>
                            {t('check.complete', 'Complete')}
                        </span>
                    </div>
                </div>

                {/* --- محتوى الفرامز --- */}
                <div className="transition-all duration-500 ease-in-out w-full">
                    {currentStep === 1 && (
                        <SelectPayment 
                            onNext={nextStep} 
                            userId={userId || user?.id} 
                        />
                    )}

                    {currentStep === 2 && (
                        <PaymentInfo 
                            onNext={nextStep} 
                            onBack={prevStep} 
                            userId={userId || user?.id}
                        />
                    )}

                    {currentStep === 3 && (
                        <Complete />
                    )}
                </div>

            </div>
            
            <Footer />
        </div>
    );
};

export default Check;