import { createContext, useState, useEffect, useCallback } from "react";
// التعديل 1: استيراد getProfile من ملف api الموحد اللي ظبطناه
import { getProfile } from "../services/api"; 

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(localStorage.getItem("accessToken") || null);
  const [role, setRole] = useState(localStorage.getItem("role") || null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // التعديل 2: دالة الخروج بتمسح بيانات الدخول بس وتحافظ على إعدادات اللغة (lang)
  const logout = useCallback(() => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("role");
    
    setAccessToken(null);
    setRole(null);
    setUser(null);
    window.location.href = "/";
  }, []);

  const refreshUserData = useCallback(async () => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        // التعديل 3: استخدام الـ API الموحد والوصول للـ data
        const response = await getProfile(); 
        setUser(response.data); 
      } catch (err) {
        console.error("Failed to refresh user data:", err);
        // التعديل 4: تفعيل الخروج الإجباري لو التوكن انتهى (بعد 24 ساعة زي الباك آند)
        if (err.response?.status === 401) {
           logout(); 
        }
      }
    }
    setIsInitialLoad(false);
  }, [logout]);

  const updateUserLocally = (newData) => {
    setUser((prev) => (prev ? { ...prev, ...newData } : newData));
  };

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
    
    if (role) {
      // التعديل 5: ضمان إن الـ Role دايماً متطابق مع الـ Spring Security (بيبدأ بـ ROLE_)
      const formattedRole = role.startsWith("ROLE_") ? role : `ROLE_${role}`;
      localStorage.setItem("role", formattedRole);
      setRole(formattedRole);
    }
    
    setAccessToken(accessToken);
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
        isInitialLoad 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};