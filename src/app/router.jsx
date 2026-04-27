import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// استيراد الصفحات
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
import CareFrame from "../components/sections/CareFrame"; // تأكد من صحة المسار حسب مشروعك

//Jana
import PetDetails from "../pages/profile/PetDetails";

const PrivateRoute = ({ children }) => {
  const { accessToken } = useContext(AuthContext);
  return accessToken ? children : <Navigate replace to="/signin" />;
};

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* المسارات العامة */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/oauth-success" element={<OAuthSuccess />} />
        <Route path="/videos" element={<VideoLibrary />} />
        <Route path="/market" element={<Market />} />
        
        {/* إضافة مسار الـ shop ليوجه للماركت تلقائياً لضمان عدم حدوث خطأ */}
        <Route path="/shop" element={<Navigate to="/market" replace />} />

        {/* المسارات المحمية */}

{/* الصفحة الأساسية اللي فيها السلايدر (الشكل الجديد) */}
<Route path="/care-frame" element={<PrivateRoute><CareFrame /></PrivateRoute>} />

{/* الصفحة اللي فيها كل السيترز (القائمة الكاملة) */}
<Route path="/care" element={<PrivateRoute><Care /></PrivateRoute>} />

{/* صفحة البروفايل لمقدم الخدمة */}
<Route path="/care-profile/:id" element={<CareProfile />} />




        {/* قسم الـ Health */}
        <Route path="/health" element={<PrivateRoute><Health /></PrivateRoute>} />
        <Route path="/health-profile/:id" element={<PrivateRoute><HealthProfile /></PrivateRoute>} />

        {/* الملف الشخصي والحيوانات الأليفة */}
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/profile/:id" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/edit-profile" element={<PrivateRoute><EditProfile /></PrivateRoute>} />
        <Route path="/add-pet" element={<PrivateRoute><AddPet /></PrivateRoute>} />
        <Route path="/edit-pet/:id" element={<PrivateRoute><AddPet /></PrivateRoute>} />

        ///==========Jana==========
        {/* مسار صفحة تفاصيل الحيوان */}
        <Route
          path="/pet-details/:id"
          element={
            <PrivateRoute>
              <PetDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <LandingPage />
            </PrivateRoute>
          }
        />

        {/* الـ Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}