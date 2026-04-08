import { createContext, useState, useEffect } from "react";
import { decodeToken } from "../utils/token"; // هنستخدم الفانكشن اللي راجعناها سوا

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(localStorage.getItem("accessToken") || null);
  const [refreshToken, setRefreshToken] = useState(localStorage.getItem("refreshToken") || null);
  
  // بدل ما نعتمد على الـ role المخزن، هنفكه من التوكن عشان الأمان
  const [role, setRole] = useState(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      const decoded = decodeToken(token);
      return decoded?.role || null; // الباك إند بيبعت الـ role جوه التوكن
    }
    return null;
  });

  const saveAuth = ({ accessToken, refreshToken = null }) => {
    if (!accessToken) return;

    // 1. حفظ في الـ LocalStorage
    localStorage.setItem("accessToken", accessToken);
    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
    }

    // 2. فك الـ Role من التوكن الجديد وحفظه
    const decoded = decodeToken(accessToken);
    const userRole = decoded?.role || "PET_OWNER"; // قيمة افتراضية لو منجحش
    localStorage.setItem("role", userRole);

    // 3. تحديث الـ State
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);
    setRole(userRole);
  };

  const logout = () => {
    // تمظيف كل البيانات
    localStorage.clear(); // أضمن عشان نمسح أي بيانات تانية

    setAccessToken(null);
    setRefreshToken(null);
    setRole(null);

    // التحويل للصفحة الرئيسية
    window.location.href = "/";
  };

  // قيمة الـ context اللي هتتوزع على الأبليكيشن
  const value = {
    role,
    accessToken,
    refreshToken,
    saveAuth,
    logout,
    isAuthenticated: !!accessToken // معلومة سريعة هل اليوزر مسجل دخول ولا لأ
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};