import * as API from "./api";

// 1. تسجيل حساب جديد (Signup)
export const signup = async (data) => {
  try {
    const response = await API.signUp(data);
    return response.data;
  } catch (error) {
    // سحب الرسالة من الباك إند سواء كانت String أو Object جواه message
    throw error.response?.data?.message || error.response?.data || "Signup failed";
  }
};

// 2. تسجيل الدخول (Login)
export const login = async (data) => {
  try {
    const response = await API.login(data);
    // تأكدي إن التوكن بيتحفظ هنا لو مش بيتحفظ في مكان تاني
    if (response.data.accessToken) {
      localStorage.setItem("accessToken", response.data.accessToken);
    }
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Login failed";
  }
};

// 3. تفعيل الحساب بالكود (Verify OTP)
export const verifyOtp = async (data) => {
  try {
    // data = { email: "...", code: "..." }
    const response = await API.verifyOtp(data);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Verification failed";
  }
};

// 4. إعادة إرسال كود التفعيل
export const resendOtp = async (email) => {
  try {
    // نبعت الإيميل مباشرة والـ API.js هي اللي هتعمله Wrap في Object
    const response = await API.resendOtp(email); 
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.message || error.response?.data || "Error resending OTP";
    throw errorMsg;
  }
};

// 5. طلب كود نسيان كلمة المرور (Forgot Password)
export const initiateForgotPassword = async (email) => {
  try {
    // نادينا الميثود بالاسم الجديد اللي في api.js
    const response = await API.initiateForgotPassword(email);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Error initiating password reset";
  }
};

// 6. تغيير الباسورد الفعلي (Reset Password)
export const resetPassword = async (resetData) => {
  try {
    // resetData = { email, otp, newPassword }
    const response = await API.resetPassword(resetData);
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.message || error.response?.data || "Password reset failed";
    throw errorMsg;
  }
};