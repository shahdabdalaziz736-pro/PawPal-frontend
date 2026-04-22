import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { resetPassword } from "../../services/authService"; 
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next"; 

import sideImg from "../../assets/images/side.jpg"; 
import logoIcon from "../../assets/images/logo.svg";

export default function ResetPassword() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const isAr = i18n.language === "ar";
  
  const email = location.state?.email;
  const otp = location.state?.otp; 

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({}); 
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!email || !otp) {
      toast.error(t('auth.session_expired', 'Session expired, please start over.'));
      navigate("/signin");
    }
  }, [email, otp, navigate, t]);

  const validateForm = () => {
    const newErrors = {};

    if (!password) {
      newErrors.password = t('auth.password_required', 'Password is required');
    } else if (password.length < 6) {
      newErrors.password = t('auth.password_min', 'Password must be at least 6 characters');
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = t('auth.confirm_password_required', 'Please confirm your password');
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = t('auth.passwords_dont_match', 'Passwords do not match');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      await resetPassword({ 
        email: email, 
        otp: otp,
        newPassword: password 
      });
      toast.success(isAr ? "تم تحديث كلمة المرور بنجاح!" : "Password updated successfully!");
      navigate("/signin", { replace: true }); 
    } catch (err) {
      const errorMsg = typeof err === 'string' ? err : (err?.message || t('auth.reset_failed', "Failed to reset password"));
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = (e, field) => {
    if (field === "password") setPassword(e.target.value);
    else setConfirmPassword(e.target.value);
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    /* التعديل هنا: أضفت w-full و overflow-x-hidden لضمان عدم خروج أي عنصر عن حدود الشاشة */
    <div className={`flex flex-wrap min-h-screen bg-white w-full overflow-x-hidden ${isAr ? 'font-Cairo' : 'font-Poppins'}`}>
      
      <div className="flex flex-col justify-start pt-[88px] w-full lg:w-[50%] px-8 md:px-24">
        <div className="max-w-[612px] w-full mx-auto lg:mx-0">
          
          <header className={`flex items-center gap-3 mb-[58px] ${isAr ? 'flex-row-reverse' : ''}`}>
            <h1 className="text-[48px] font-medium text-[#363636] leading-normal">
              {t('auth.new_password_title', 'New Password')}
            </h1>
            <img src={logoIcon} alt="PawPal" className="w-[48.88px] h-[56.16px] object-contain" />
          </header>

          <form onSubmit={handleSubmit} className="space-y-[24px]">
            
            {/* Input Password */}
            <div className="space-y-[8px]">
              <label className="text-[26px] font-normal text-[#363636] block">
                {t('auth.password_label', 'Password')}
              </label>
              <div className={`h-14 bg-[#FCFAFA] rounded-2xl shadow-[0px_2px_2px_#00000040] border transition-all overflow-hidden ${errors.password ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-100'}`}>
                <input
                  type="password"
                  placeholder={t('auth.new_password_placeholder', 'Enter New Password')}
                  value={password}
                  onChange={(e) => handlePasswordChange(e, "password")}
                  className="w-full h-full px-[32px] text-[18px] text-[#363636] placeholder:text-[#00000066] outline-none bg-transparent"
                />
              </div>
              {errors.password && <p className="text-red-500 text-sm font-medium animate-fade-in">{errors.password}</p>}
            </div>

            {/* Input Confirm Password */}
            <div className="space-y-[8px]">
              <label className="text-[26px] font-normal text-[#363636] block">
                {t('auth.confirm_password_label', 'Confirm Password')}
              </label>
              <div className={`h-14 bg-[#FCFAFA] rounded-2xl shadow-[0px_2px_2px_#00000040] border transition-all overflow-hidden ${errors.confirmPassword ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-100'}`}>
                <input
                  type="password"
                  placeholder={t('auth.confirm_password_placeholder', 'Confirm Password')}
                  value={confirmPassword}
                  onChange={(e) => handlePasswordChange(e, "confirmPassword")}
                  className="w-full h-full px-[32px] text-[18px] text-[#363636] placeholder:text-[#00000066] outline-none bg-transparent"
                />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-sm font-medium animate-fade-in">{errors.confirmPassword}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-16 bg-[#434D4B] text-white text-[26px] font-normal rounded-2xl shadow-[0px_2px_2px_#00000040] hover:bg-[#353d3b] transition-all mt-12 md:mt-24 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? t('auth.updating', "Updating...") : t('auth.reset_button', "Reset Password")}
            </button>
          </form>
        </div>
      </div>

      <div className="hidden lg:block lg:w-[50%] h-screen sticky top-0">
        <img 
          src={sideImg} 
          alt="PawPal Side" 
          className={`w-full h-full object-cover ${isAr ? 'scale-x-[-1]' : ''}`} 
        />
      </div>

      {/* التعديل الجوهري للفوتر: 
          استخدام w-[100vw] مع relative left-1/2 -translate-x-1/2 
          يجعل العنصر يتجاهل padding الأب ويملأ الشاشة تماماً
      */}
      <div className="w-[100vw] relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
         {/* استدعي مكون الفوتر هنا أو ضعي كوده مباشرة */}
         {/* <Footer /> */}
      </div>

    </div>
  );
}