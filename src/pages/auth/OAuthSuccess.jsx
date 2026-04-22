import { useEffect, useContext } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { decodeToken } from "../../utils/token"; // استخدمنا الفانكشن اللي في الـ utils عشان نوحد الشغل
import { AuthContext } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

export default function OAuthSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { saveAuth } = useContext(AuthContext);
  const { t } = useTranslation();

  useEffect(() => {
    const token = params.get("token");
    // لو مفيش توكن، يرجعه للاندينج فوراً
    if (!token) return navigate("/");

    try {
      // فك التوكن عشان نعرف الـ Role
      const decoded = decodeToken(token); 
      const role = decoded?.role || decoded?.roles || "PET_OWNER";

      // حفظ البيانات في الـ Context (دي اللي بتسمع في الـ Landing Page وتخلي أيقونة البروفايل تتغير)
      saveAuth({ 
        accessToken: token, 
        refreshToken: params.get("refreshToken") || null 
      });

      // التوجيه بناءً على الـ Role
      if (role === "ADMIN" || role === "ROLE_ADMIN") {
        navigate("/admin-dashboard");
      } else {
        // بنبعته للاندينج بعد النجاح زي ما طلبتي
        navigate("/");
      }
    } catch (err) {
      console.error("OAuth Success Error:", err);
      navigate("/");
    }
  }, [params, navigate, saveAuth]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fcfafa] font-Cairo">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#78a19b] mx-auto mb-4"></div>
        <p className="text-xl text-[#363636] font-medium">
          {t('auth.logging_in', 'جاري تسجيل الدخول...')}
        </p>
      </div>
    </div>
  );
}