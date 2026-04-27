import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// استيراد الصفحات الأساسية
import LandingPage from "../pages/auth/LandingPage";
import SignIn from "../pages/auth/SignIn";
import SignUp from "../pages/auth/SignUp";
import VerifyOtp from "../pages/auth/VerifyOtp";
import ResetPassword from "../pages/auth/ResetPassword";
import OAuthSuccess from "../pages/auth/OAuthSuccess";
import Profile from "../pages/profile/Profile";
import EditProfile from "../pages/profile/EditProfile";
import { AddPet } from "../pages/profile/AddPet";
import { Care } from "../pages/auth/Care";
import CareProfile from "../pages/careProfile/CareProfile";
import { Health } from "../pages/auth/Health";
import HealthProfile from "../pages/health/HealthProfile";
import VideoLibrary from "../pages/Videos/VideoLibrary";
import Market from "../pages/market/Market";
import CareFrame from "../components/sections/CareFrame";

// استيرادات منار وجنى (تأكدي من صحة المسارات في جهازك)
import ProductDetails from "../pages/market/ProductDetails";
import Favorites from "../pages/Favorites/Favorites"; 
import PetDetails from "../pages/profile/PetDetails";

const PrivateRoute = ({ children }) => {
  const { accessToken } = useContext(AuthContext);
  return accessToken ? children : <Navigate replace to="/signin" />;
};

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- المسارات العامة (Public) --- */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/oauth-success" element={<OAuthSuccess />} />
        <Route path="/videos" element={<VideoLibrary />} />
        <Route path="/market" element={<Market />} />
        
        {/* توجيه تلقائي من shop إلى market */}
        <Route path="/shop" element={<Navigate to="/market" replace />} />

        {/* --- المسارات المحمية (Protected) --- */}
        
        {/* قسم الرعاية (Care) */}
        <Route path="/care-frame" element={<PrivateRoute><CareFrame /></PrivateRoute>} />
        <Route path="/care" element={<PrivateRoute><Care /></PrivateRoute>} />
        <Route path="/care-profile/:id" element={<PrivateRoute><CareProfile /></PrivateRoute>} />

        {/* قسم الصحة (Health) */}
        <Route path="/health" element={<PrivateRoute><Health /></PrivateRoute>} />
        <Route path="/health-profile/:id" element={<PrivateRoute><HealthProfile /></PrivateRoute>} />

        {/* المفضلة */}
        <Route path="/favorites" element={<PrivateRoute><Favorites /></PrivateRoute>} />

        {/* الملف الشخصي والحيوانات الأليفة */}
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/profile/:id" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/edit-profile" element={<PrivateRoute><EditProfile /></PrivateRoute>} />
        <Route path="/add-pet" element={<PrivateRoute><AddPet /></PrivateRoute>} />
        <Route path="/edit-pet/:id" element={<PrivateRoute><AddPet /></PrivateRoute>} />
        <Route path="/pet-details/:id" element={<PrivateRoute><PetDetails /></PrivateRoute>} />

        {/* الماركت وتفاصيل المنتج */}
        <Route path="/product/:id" element={<PrivateRoute><ProductDetails /></PrivateRoute>} />

        {/* مسار الصفحة الرئيسية بعد تسجيل الدخول */}
        <Route path="/home" element={<PrivateRoute><LandingPage /></PrivateRoute>} />

        {/* Fallback - لو كتب لينك غلط يرجعه للرئيسية */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}