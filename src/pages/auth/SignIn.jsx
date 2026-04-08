import React, { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { login, initiateForgotPassword } from "../../services/authService";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

import sideImg from "../../assets/images/side.jpg";
import googleIcon from "../../assets/icons/google.svg";
import facebookIcon from "../../assets/icons/facebook.svg";
import logoIcon from "../../assets/images/logo.svg";

export default function SignIn() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const { saveAuth } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);

  const userEmail = watch("email");

  // جلب رابط الـ API من ملف الـ .env
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await login(data);
      saveAuth(response); 
      toast.success(isAr ? "أهلاً بك مجدداً في باو بال!" : "Welcome back to PawPal!");
      
      if (response.role === "ADMIN") {
        navigate("/admin-dashboard");
      } else {
        navigate("/"); 
      }
    } catch (error) {
      if (error === "User is disabled" || error?.message?.includes("disabled")) {
        toast.warning(t('auth.verify_first', 'Please verify your account first.'));
        navigate("/verify-otp", { state: { email: data.email, fromForgot: false } });
      } else {
        toast.error(isAr ? "البريد الإلكتروني أو كلمة المرور غير صحيحة" : (error || "Invalid email or password"));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!userEmail || errors.email) {
      return toast.error(t('auth.enter_email_first', 'Please enter a valid email first.'));
    }

    setForgotLoading(true);
    try {
      await initiateForgotPassword(userEmail);
      toast.success(t('auth.otp_sent', 'Verification code sent to your email!'));
      navigate("/verify-otp", { state: { email: userEmail, fromForgot: true } });
    } catch (error) {
      toast.error(error || "Error sending code");
    } finally {
      setForgotLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    // التعديل هنا ليعمل مع أي سيرفر يتم رفعه عليه مستقبلاً
    window.location.href = `${API_BASE_URL}/oauth2/authorization/${provider}`;
  };

  return (
    <div className={`flex min-h-screen bg-white ${isAr ? 'font-Cairo' : 'font-Poppins'}`}>
      {/* Left Section - Form */}
      <div className="flex flex-col justify-center w-full lg:w-[50%] px-8 md:px-24 py-12">
        <div className="max-w-[612px] w-full mx-auto">
          <div className={`flex items-center gap-4 mb-10 ${isAr ? 'flex-row-reverse' : ''}`}>
            <h1 className="text-[40px] md:text-[48px] font-semibold text-[#363636]">
              {t('auth.sign_in_title', 'Sign In')}
            </h1>
            <img src={logoIcon} alt="PawPal Logo" className="w-[48px] h-[56px] object-contain" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2 text-start">
              <label className="text-[22px] md:text-[26px] text-[#363636] block font-medium">
                {t('auth.email_label', 'Email')}
              </label>
              <input
                type="email"
                placeholder={t('auth.email_placeholder', 'Enter Your Email')}
                {...register("email", { 
                  required: t('auth.email_required', "Email is required"),
                  pattern: { value: /^\S+@\S+$/i, message: t('auth.email_invalid', "Invalid email format") }
                })}
                className={`w-full h-14 px-6 bg-[#FCFAFA] rounded-2xl border ${errors.email ? 'border-red-400' : 'border-gray-100'} outline-none focus:ring-2 focus:ring-[#78a19b] transition-all`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            <div className="space-y-2 text-start">
              <label className="text-[22px] md:text-[26px] text-[#363636] block font-medium">
                {t('auth.password_label', 'Password')}
              </label>
              <input
                type="password"
                placeholder={t('auth.password_placeholder', 'Enter Your Password')}
                {...register("password", { required: t('auth.password_required', "Password is required") })}
                className={`w-full h-14 px-6 bg-[#FCFAFA] rounded-2xl border ${errors.password ? 'border-red-400' : 'border-gray-100'} outline-none focus:ring-2 focus:ring-[#78a19b] transition-all`}
              />
              <div className={isAr ? 'text-left' : 'text-right'}>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={forgotLoading}
                  className="text-[#78a19b] text-[18px] hover:underline font-medium disabled:opacity-50 mt-2"
                >
                  {forgotLoading ? t('auth.sending', "Sending...") : t('auth.forgot_password', "Forgot Password?")}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>

            <div className="pt-4 space-y-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full h-16 bg-[#434D4B] text-white text-[24px] font-medium rounded-2xl hover:bg-[#353d3b] disabled:bg-gray-400 shadow-lg transition-all"
              >
                {loading ? t('auth.signing_in', "Signing In...") : t('auth.sign_in_button', "Sign In")}
              </button>

              <div className="flex flex-col gap-4 mt-6">
                <button type="button" onClick={() => handleSocialLogin('google')} className="w-full h-16 bg-white border border-gray-200 flex items-center justify-center gap-4 rounded-2xl shadow-sm text-[20px] text-[#434D4B] hover:bg-gray-50 transition-all">
                  <img src={googleIcon} alt="Google" className="w-8 h-8" /> 
                  {isAr ? "تسجيل الدخول عبر جوجل" : "Sign In with Google"}
                </button>
                <button type="button" onClick={() => handleSocialLogin('facebook')} className="w-full h-16 bg-white border border-gray-200 flex items-center justify-center gap-4 rounded-2xl shadow-sm text-[20px] text-[#434D4B] hover:bg-gray-50 transition-all">
                  <img src={facebookIcon} alt="Facebook" className="w-8 h-8" /> 
                  {isAr ? "تسجيل الدخول عبر فيسبوك" : "Sign In with Facebook"}
                </button>
              </div>
            </div>
          </form>

          <p className="mt-12 text-center text-[18px] text-[#363636]">
            {t('auth.no_account', "Don't have an account?")}
            <button onClick={() => navigate("/signup")} className={`text-[#78a19b] font-bold hover:underline ${isAr ? 'mr-1' : 'ml-1'}`}>
              {t('auth.sign_up_link', 'Sign Up')}
            </button>
          </p>
        </div>
      </div>

      {/* Right Section - Side Image */}
      <div className="hidden lg:block lg:w-[50%] h-screen sticky top-0">
        <img src={sideImg} alt="PawPal" className={`w-full h-full object-cover ${isAr ? 'scale-x-[-1]' : ''}`} />
      </div>
    </div>
  );
}