import React, { useState, useContext, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/layout/Footer";
import { AuthContext } from "../../context/AuthContext";
import checkoutService from "../../services/checkoutService";

import SelectPayment from "./checkout/SelectPayment";
import PaymentInfo from "./checkout/PaymentInfo";
import PaymentInfotwo from "./checkout/PaymentInfotwo";
import Complete from "./checkout/Complete";

// --- Stepper Component (3 Steps with Matching Text Color) ---
const CheckoutStepper = ({ currentStep }) => {
  const steps = [
    { id: 1, name: "Select Payment", internalSteps: [1] },
    { id: 2, name: "Payment Information", internalSteps: [2, 3] },
    { id: 3, name: "Complete", internalSteps: [4] },
  ];

  return (
    <div className="flex items-center justify-center gap-6 md:gap-12 mb-16 font-Urbanist">
      {steps.map((step, index) => {
        // تحديد إذا كانت الخطوة نشطة أو اكتملت
        const isActiveOrCompleted =
          step.internalSteps.includes(currentStep) ||
          step.internalSteps.every((s) => currentStep > s);

        return (
          <div key={index} className="flex items-center gap-3">
            {/* الدائرة */}
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                            ${
                              isActiveOrCompleted
                                ? "bg-[#B2A4D4] text-white shadow-md"
                                : "bg-[#F0F0F0] text-[#B0B0B0]"
                            }`}
            >
              {step.id}
            </div>

            {/* النص: يتغير لونه ليطابق الدائرة عند النشاط */}
            <span
              className={`text-[15px] font-bold hidden sm:inline transition-colors duration-300
                            ${isActiveOrCompleted ? "text-[#B2A4D4]" : "text-[#B0B0B0]"}`}
            >
              {step.name}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const Check = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const [purchasedItems, setPurchasedItems] = useState([]); // للاحتفاظ بالمنتجات في صفحة النجاح
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({});

  const fetchCartData = useCallback(async () => {
    if (!user?.email) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const data = await checkoutService.getCart(user.email);
      setCartItems(data.items || []);
      setSubtotal(data.subtotal || 0);
    } catch (error) {
      console.error("Error fetching cart data:", error);
    } finally {
      setLoading(false);
    }
  }, [user?.email]);

  useEffect(() => {
    fetchCartData();
  }, [fetchCartData]);

  // const handleNextStep = (stepData) => {
  //     if (stepData) {
  //         setFormData(prev => ({ ...prev, ...stepData }));
  //     }
  //     setCurrentStep(prev => prev + 1);
  // };

  ///=========Jana===========
  // 💡 تعديل الدالة لربط تفريغ السلة بالباك إند
  const handleNextStep = async (stepData) => {
    if (stepData) {
      setFormData((prev) => ({ ...prev, ...stepData }));
    }

    // 💡 إذا كان المستخدم في الصفحة الثالثة (PaymentInfotwo) وضغط لإنهاء الدفع والذهاب لصفحة Complete
    if (currentStep === 3) {
      try {
        // 1️⃣ الترتيب مهم جداً: أولاً نأخذ نسخة ثابتة من المنتجات الحالية ونحفظها للـ الفاتورة
        setPurchasedItems([...cartItems]);

        // 2️⃣ نرسل طلب الحذف الفعلي للباك إند ليقوم بتنظيف قاعدة البيانات
        if (user?.email) {
          await checkoutService.clearCart(user.email);
        }

        // 3️⃣ نصفر السلة الحالية في الفرونت إند
        setCartItems([]);
        setSubtotal(0);
      } catch (error) {
        console.error("Failed to clear cart on backend:", error);
        // كخطة بديلة إذا فشل الباك إند لأي سبب، نضمن عدم اختفاء الفاتورة من أمام المستخدم
        setPurchasedItems([...cartItems]);
        setCartItems([]);
      }
    }

    setCurrentStep((prev) => prev + 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-Urbanist">
        <div className="text-[#78a19b] font-bold animate-pulse text-xl">
          Loading PawPal Cart...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-Urbanist overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto pt-32 pb-20 px-4">
        <CheckoutStepper currentStep={currentStep} />

        <div className="transition-all duration-500 w-full">
          {currentStep === 1 && (
            <SelectPayment
              onNext={() => setCurrentStep(2)}
              userEmail={user?.email}
              cartItems={cartItems}
              subtotal={subtotal}
            />
          )}

          {currentStep === 2 && (
            <PaymentInfo
              onNext={handleNextStep}
              onBack={() => setCurrentStep(1)}
              cartItems={cartItems}
              subtotal={subtotal}
            />
          )}

          {currentStep === 3 && (
            <PaymentInfotwo
              onNext={() => handleNextStep()}
              onBack={() => setCurrentStep(2)}
              cartItems={cartItems}
              subtotal={subtotal}
              formData={formData}
            />
          )}

          {currentStep === 4 && (
            <Complete formData={formData} cartItems={purchasedItems} />
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Check;
