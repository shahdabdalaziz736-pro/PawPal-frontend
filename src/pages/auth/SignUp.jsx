import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next"; 
import sideImg from "../../assets/images/side.jpg";
import googleIcon from "../../assets/icons/google.svg";
import facebookIcon from "../../assets/icons/facebook.svg";
import logoIcon from "../../assets/images/logo.svg";
import { signup } from "../../services/authService";

export default function SignUp() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const navigate = useNavigate();
  const isSubmitting = useRef(false);

  // جلب رابط الـ API من ملف الـ .env
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.userName.trim()) {
      newErrors.userName = t('auth.name_required', "Name is required");
    } else if (formData.userName.trim().length < 3) {
      newErrors.userName = t('auth.name_min', "Name must be at least 3 characters");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; 
    if (!formData.email.trim()) {
      newErrors.email = t('auth.email_required', "Email is required");
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = t('auth.email_invalid', "Please enter a valid email");
    }

    const phoneRegex = /^01[0-9]{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = t('auth.phone_required', "Phone number is required");
    } else if (formData.phone.length !== 11) {
      newErrors.phone = t('auth.phone_len', "Phone number must be 11 digits");
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = t('auth.phone_invalid', "Invalid format. Must start with 01");
    }

    if (!formData.password) {
      newErrors.password = t('auth.password_required', "Password is required");
    } else if (formData.password.length < 6) {
      newErrors.password = t('auth.password_min', "Password must be at least 6 characters");
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = t('auth.confirm_password_required', "Please confirm your password");
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t('auth.passwords_dont_match', "Passwords do not match");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || isSubmitting.current) return;
    if (!validateForm()) return;

    isSubmitting.current = true;
    setLoading(true);

    try {
      const response = await signup({
        userName: formData.userName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
      });

      toast.success(isAr ? "تم إنشاء الحساب! برجاء تأكيد رمز التحقق." : (response.message || "Account created! Please verify OTP."));
      navigate("/verify-otp", { state: { email: formData.email, fromForgot: false } });

    } catch (err) {
      isSubmitting.current = false;
      const errorData = err.response?.data;
      const errorMsg = typeof errorData === 'string' ? errorData : (errorData?.message || err.message || "Sign up failed.");

      if (err.response?.status === 409 || errorMsg.toLowerCase().includes("exists")) {
        toast.info(isAr ? "هذا الحساب مسجل بالفعل. برجاء التأكيد." : "User already registered. Please verify your account.");
        navigate("/verify-otp", { state: { email: formData.email, fromForgot: false } });
      } else {
        toast.error(errorMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    // التعديل هنا لربط الـ Social Login باللينك الموجود في .env
    window.location.href = `${API_BASE_URL}/oauth2/authorization/${provider}`;
  };

  return (
    <div className={`flex min-h-screen bg-white ${isAr ? 'font-Cairo' : 'font-Poppins'}`}>
      <div className="flex flex-col justify-center w-full lg:w-[50%] px-8 md:px-24 py-12">
        <form onSubmit={handleSubmit} noValidate className="max-w-[500px] mx-auto w-full">
          <header className={`flex items-center gap-3 mb-10 ${isAr ? 'flex-row-reverse' : ''}`}>
            <h1 className="text-[40px] md:text-[48px] font-semibold text-[#363636]">
              {t('auth.sign_up_title', 'Sign Up')}
            </h1>
            <img src={logoIcon} alt="Logo" className="w-[48px] h-[56px]" />
          </header>

          <div className="space-y-4 mb-8 text-start">
            <div className="space-y-1">
              <label className="block text-[20px] md:text-[22px] text-[#363636] font-medium">
                {t('auth.name_label', 'User Name')}
              </label>
              <input
                type="text"
                name="userName"
                value={formData.userName}
                onChange={handleInputChange}
                placeholder={t('auth.name_placeholder', 'Enter Your Name')}
                className={`w-full h-14 px-6 bg-[#FCFAFA] rounded-2xl shadow shadow-[#00000020] outline-none transition-all ${errors.userName ? 'ring-2 ring-red-500' : 'focus:ring-2 focus:ring-[#78a19b]/30'}`}
              />
              {errors.userName && <p className="text-red-500 text-sm font-medium animate-fade-in">{errors.userName}</p>}
            </div>

            <div className="space-y-1">
              <label className="block text-[20px] md:text-[22px] text-[#363636] font-medium">
                {t('auth.email_label', 'Email')}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder={t('auth.email_placeholder', 'Enter Your Email')}
                className={`w-full h-14 px-6 bg-[#FCFAFA] rounded-2xl shadow shadow-[#00000020] outline-none transition-all ${errors.email ? 'ring-2 ring-red-500' : 'focus:ring-2 focus:ring-[#78a19b]/30'}`}
              />
              {errors.email && <p className="text-red-500 text-sm font-medium animate-fade-in">{errors.email}</p>}
            </div>

            <div className="space-y-1">
              <label className="block text-[20px] md:text-[22px] text-[#363636] font-medium">
                {t('auth.phone_label', 'Phone Number')}
              </label>
              <div className={`flex items-center w-full h-14 bg-[#FCFAFA] rounded-2xl shadow shadow-[#00000020] px-6 transition-all ${isAr ? 'flex-row-reverse' : ''} ${errors.phone ? 'ring-2 ring-red-500' : 'focus-within:ring-2 focus-within:ring-[#78a19b]/30'}`}>
                <span className={`text-[#363636] font-medium text-[18px] ${isAr ? 'ml-3' : 'mr-3'}`} dir="ltr">+20</span>
                <div className="w-[1px] h-7 bg-gray-300"></div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="01xxxxxxxxx"
                  className={`w-full h-full outline-none bg-transparent text-[18px] ${isAr ? 'pr-3 text-right' : 'pl-3'}`}
                />
              </div>
              {errors.phone && <p className="text-red-500 text-sm font-medium animate-fade-in">{errors.phone}</p>}
            </div>

            <div className="space-y-1">
              <label className="block text-[20px] md:text-[22px] text-[#363636] font-medium">
                {t('auth.password_label', 'Password')}
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder={t('auth.password_placeholder', 'Enter Your Password')}
                className={`w-full h-14 px-6 bg-[#FCFAFA] rounded-2xl shadow shadow-[#00000020] outline-none transition-all ${errors.password ? 'ring-2 ring-red-500' : 'focus:ring-2 focus:ring-[#78a19b]/30'}`}
              />
              {errors.password && <p className="text-red-500 text-sm font-medium animate-fade-in">{errors.password}</p>}
            </div>

            <div className="space-y-1">
              <label className="block text-[20px] md:text-[22px] text-[#363636] font-medium">
                {t('auth.confirm_password_label', 'Confirm Password')}
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder={t('auth.confirm_password_placeholder', 'Confirm Password')}
                className={`w-full h-14 px-6 bg-[#FCFAFA] rounded-2xl shadow shadow-[#00000020] outline-none transition-all ${errors.confirmPassword ? 'ring-2 ring-red-500' : 'focus:ring-2 focus:ring-[#78a19b]/30'}`}
              />
              {errors.confirmPassword && <p className="text-red-500 text-sm font-medium animate-fade-in">{errors.confirmPassword}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-16 bg-[#434D4B] text-white text-[24px] font-medium rounded-2xl shadow shadow-[#00000020] hover:bg-[#353d3b] transition mb-5 disabled:bg-gray-400"
          >
            {loading ? t('auth.signing_up', "Signing Up...") : t('auth.sign_up_button', "Sign Up")}
          </button>

          <div className="space-y-3">
            <button type="button" onClick={() => handleSocialLogin('google')} className="w-full h-14 flex items-center justify-center gap-4 bg-white border border-gray-200 rounded-2xl shadow-sm hover:bg-gray-50 transition">
              <img src={googleIcon} alt="Google" className="w-7 h-7" />
              <span className="text-[18px] text-[#363636]">
                {isAr ? "التسجيل عبر جوجل" : "Sign Up with Google"}
              </span>
            </button>
            <button type="button" onClick={() => handleSocialLogin('facebook')} className="w-full h-14 flex items-center justify-center gap-4 bg-white border border-gray-200 rounded-2xl shadow-sm hover:bg-gray-50 transition">
              <img src={facebookIcon} alt="Facebook" className="w-7 h-7" />
              <span className="text-[18px] text-[#363636]">
                {isAr ? "التسجيل عبر فيسبوك" : "Sign Up with Facebook"}
              </span>
            </button>
          </div>

          <p className="mt-8 text-center text-[18px] text-[#363636]">
            {t('auth.have_account', "Already have an account?")}
            <button onClick={() => navigate("/signin")} className={`text-[#78a19b] hover:underline cursor-pointer font-semibold ${isAr ? 'mr-1' : 'ml-1'}`}>
              {t('auth.sign_in_link', 'Sign In')}
            </button>
          </p>
        </form>
      </div>

      <div className="hidden lg:block lg:w-[50%] h-screen sticky top-0">
        <img src={sideImg} alt="Side" className={`w-full h-full object-cover ${isAr ? 'scale-x-[-1]' : ''}`} />
      </div>
    </div>
  );
}