import { jwtDecode } from "jwt-decode";



/**
 * فك تشفرة التوكن وقراءة البيانات (Payload)
 */
export const decodeToken = (token) => {
  if (!token || typeof token !== 'string') return null;
  try {
    return jwtDecode(token);
  } catch (err) {
    console.error("Invalid token format", err);
    return null;
  }
};

/**
 * التأكد من صلاحية التوكن (Expired or Not)
 * بنقارن وقت الانتهاء (exp) بالوقت الحالي
 */
export const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const decoded = jwtDecode(token);
    if (!decoded.exp) return false; // لو التوكن ملوش وقت انتهاء (نادر جداً)

    const currentTime = Math.floor(Date.now() / 1000); // الوقت الحالي بالثواني
    return decoded.exp < currentTime; 
  } catch (err) {
    return true; 
  }
};

/**
 * استخراج بيانات محددة من التوكن (مثل الإيميل أو الأدوار)
 * مفيدة جداً في الـ Authorization داخل الكومبوننتس
 */
export const getUserInfoFromToken = (token) => {
  const decoded = decodeToken(token);
  if (!decoded) return null;

  return {
    id: decoded.sub || decoded.id, // حسب ما جنى بتبعته في الباك إند
    email: decoded.email,
    roles: decoded.roles || [], // عشان لو فيه Admin أو User عادي
    username: decoded.username
  };
};