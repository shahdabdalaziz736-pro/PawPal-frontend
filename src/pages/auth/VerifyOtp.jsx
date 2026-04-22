import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { verifyOtp, resendOtp } from "../../services/authService";
import sideImg from "../../assets/images/side.jpg";
import logoIcon from "../../assets/images/logo.svg";

const VerifyOtp = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const location = useLocation();
  const navigate = useNavigate();
  
  const email = location.state?.email || "";
  const fromForgot = location.state?.fromForgot || false;

  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(180);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const inputRefs = useRef([]);

  useEffect(() => {
    if (!email) {
      toast.error(t('auth.no_email_found', "No email found, please try again."));
      navigate("/signin");
    }
  }, [email, navigate, t]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otpValues];
    newOtp[index] = value.substring(value.length - 1);
    setOtpValues(newOtp);
    if (value && index < 5) inputRefs.current[index + 1].focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = async () => {
    const code = otpValues.join("");
    if (code.length < 6) {
      toast.error(t('auth.enter_6_digits', "Please enter 6 digits"));
      return;
    }

    if (fromForgot) {
      navigate("/reset-password", { 
        state: { email, otp: code } 
      });
    } else {
      setLoading(true);
      try {
        await verifyOtp({ email, code });
        toast.success(isAr ? "تم تفعيل الحساب بنجاح!" : "Account Verified!");
        navigate("/signin");
      } catch (err) {
        toast.error(err || t('auth.invalid_code', "Invalid Code"));
      } finally {
        setLoading(false);
      }
    }
  };

  const handleResendAction = async () => {
    setResendLoading(true);
    try {
      await resendOtp(email);
      toast.success(t('auth.new_code_sent', "A new code has been sent."));
      setTimeLeft(180);
    } catch (err) {
      toast.error(t('auth.resend_failed', "Failed to resend code."));
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className={`flex min-h-screen bg-white ${isAr ? 'font-Cairo' : 'font-Poppins'}`}>
      <div className="flex flex-col justify-center w-full lg:w-[55%] px-8 md:px-24 py-12 relative text-start items-center lg:items-start">
        
        {/* Container لضمان ثبات العرض لكل العناصر */}
        <div className="w-full max-w-[612px]">
          
          <header className={`flex items-center gap-4 mb-6 ${isAr ? 'flex-row-reverse' : ''}`}>
            <h1 className="text-[36px] md:text-[48px] font-semibold text-[#363636] leading-tight">
              {t('auth.check_email_title', 'Check Your Email')}
            </h1>
            <img className="w-[35px] md:w-[40px] object-contain" alt="logo" src={logoIcon} />
          </header>

          <p className="text-[16px] md:text-[18px] text-[#4A4A4A] mb-12 leading-relaxed">
            {t('auth.otp_instruction', 'Please Enter The 6 Digit Code Sent To')} <br/>
            <strong className="text-[#78a19b] font-sans text-[19px]" dir="ltr">{email}</strong>
          </p>

          {/* مربعات الـ OTP - تم تحسين التباعد والمحاذاة */}
          <div 
            className={`flex gap-2 sm:gap-3 md:gap-4 mb-12 justify-between w-full`} 
            dir="ltr" // دائماً من اليسار لليمين في الـ Inputs لسهولة الـ UX
          >
            {otpValues.map((value, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength={1}
                value={value}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-[45px] h-[55px] sm:w-[60px] sm:h-[70px] md:w-[85px] md:h-[90px] bg-[#FCFAFA] rounded-2xl shadow-sm text-center text-[24px] md:text-[28px] font-bold text-[#363636] focus:outline-none focus:ring-2 focus:ring-[#78a19b] border border-gray-200 transition-all focus:bg-white"
              />
            ))}
          </div>

          <div className="w-full text-center text-[17px] md:text-[18px] space-y-6">
            <div className="flex items-center justify-center gap-2">
              <span className="text-[#666]">{t('auth.otp_expire', 'OTP will expire in:')}</span>
              <span className="text-[#78a19b] font-bold font-sans tracking-wider">{formatTime(timeLeft)}</span>
            </div>
            
            <div className="flex items-center justify-center gap-2">
              <span className="text-[#666]">{t('auth.no_code', "Didn't receive the code?")}</span>
              <button
                onClick={handleResendAction}
                disabled={resendLoading}
                className="text-[#78a19b] font-semibold hover:text-[#5a7d78] transition-colors disabled:opacity-50"
              >
                {resendLoading ? t('auth.resending', "Resending...") : t('auth.resend_btn', "Resend")}
              </button>
            </div>

            <button
              onClick={handleVerify}
              disabled={loading || otpValues.join("").length !== 6}
              className="w-full h-16 bg-[#434D4B] text-white rounded-2xl shadow-lg hover:bg-[#353d3b] disabled:bg-gray-300 disabled:cursor-not-allowed text-[22px] md:text-[24px] font-semibold transition-all mt-8"
            >
              {loading ? t('auth.verifying', "Verifying...") : t('auth.submit_btn', "Submit")}
            </button>
          </div>
        </div>
      </div>

      {/* الجزء الجانبي (الصورة) */}
      <div className="hidden lg:block lg:w-[45%] h-screen sticky top-0 shadow-2xl">
        <img className={`w-full h-full object-cover ${isAr ? 'scale-x-[-1]' : ''}`} alt="Side" src={sideImg} />
      </div>
    </div>
  );
};

export default VerifyOtp;