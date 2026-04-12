import { createContext, useState, useEffect, useCallback } from "react";
import { fetchProfile } from "../services/authService"; 

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(localStorage.getItem("accessToken") || null);
  const [role, setRole] = useState(localStorage.getItem("role") || null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  /**
   * استخدمنا useCallback عشان نمنع الـ Function إنها تتكريت من جديد كل شوية
   * وده بيساعد جداً في منع الـ Infinite Loops في الـ useEffects اللي بتستخدمها
   */
  const refreshUserData = useCallback(async () => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        const data = await fetchProfile(); 
        setUser(data);
      } catch (err) {
        console.error("Failed to refresh user data:", err);
        // لو التوكن باظ أو انتهى، يفضل نمسحه عشان الـ Loop يوقف
        if (err.response?.status === 401) {
           // logout(); // اختياري حسب رغبتك في التعامل مع انتهاء الجلسة
        }
      }
    }
    setIsInitialLoad(false);
  }, []);

  /**
   * تحديث بيانات اليوزر محلياً (زي صورة البروفايل)
   */
  const updateUserLocally = (newData) => {
    setUser((prev) => (prev ? { ...prev, ...newData } : newData));
  };

  // التحميل الأول لبيانات اليوزر
  useEffect(() => {
    if (accessToken) {
      refreshUserData();
    } else {
      setIsInitialLoad(false);
    }
  }, [accessToken, refreshUserData]);

  const saveAuth = ({ accessToken, refreshToken, role }) => {
    localStorage.setItem("accessToken", accessToken);
    if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
    if (role) localStorage.setItem("role", role);
    setAccessToken(accessToken);
    setRole(role);
  };

  const logout = () => {
    localStorage.clear();
    setAccessToken(null);
    setRole(null);
    setUser(null);
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        role, 
        accessToken, 
        saveAuth, 
        logout, 
        refreshUserData, 
        updateUserLocally, 
        isAuthenticated: !!accessToken,
        isInitialLoad // ضفت ده عشان تقدري تمنعي الـ Profile من الرندر قبل ما الداتا تجهز
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};