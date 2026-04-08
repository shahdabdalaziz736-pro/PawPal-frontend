import axios from "axios";

// جلب الرابط من ملف الـ .env الخاص بـ Vite
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// إنشاء instance من axios
const API = axios.create({
  baseURL: API_BASE_URL, // هنا التغيير: أصبح يقرأ من الـ .env بدلاً من الرابط الثابت
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor لإضافة التوكن بشكل آلي في كل Request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      // التأكد من إضافة التوكن بصيغة Bearer الصحيحة
      config.headers.Authorization = `Bearer ${token.trim()}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- Auth Endpoints ---

// 1. تسجيل جديد
export const signUp = (data) => API.post("/auth/signup", data);

// 2. تسجيل دخول
export const login = (data) => API.post("/auth/login", data);

// 3. تفعيل الحساب (إيميل + كود)
export const verifyOtp = (data) => API.post("/auth/verify-otp", data);

// 4. إعادة إرسال الكود (نرسل الإيميل كجسم للطلب)
export const resendOtp = (email) => API.post("/auth/resend-otp", { email }); 

// 5. طلب كود نسيان كلمة المرور
export const initiateForgotPassword = (email) => 
  API.post("/auth/forgot-password", null, { params: { email } });

// 6. تغيير كلمة المرور (OTP + New Password)
export const resetPassword = (data) => API.post("/auth/reset-password", data);

// 7. تجديد التوكن
export const refreshToken = (token) => 
  API.post("/auth/refresh-token", null, { params: { refreshToken: token } });

// --- User Profile Endpoints ---
export const getProfile = () => API.get("/api/v1/users/profile");

export const updateProfile = (data) => {
  // لو فيه رفع صور، بنحتاج نغير الـ Content-Type لـ multipart/form-data
  const isFormData = data instanceof FormData;
  return API.put("/api/v1/users/editprofile", data, {
    headers: {
      "Content-Type": isFormData ? "multipart/form-data" : "application/json",
    },
  });
};

export default API;