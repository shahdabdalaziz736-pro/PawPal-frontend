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
import { Care } from "../pages/auth/Care"; // استيراد صفحة الكير الجديدة

/**
 * مكون لحماية المسارات الخاصة (Route Guard)
 */
const PrivateRoute = ({ children }) => {
  const { accessToken } = useContext(AuthContext);
  return accessToken ? children : <Navigate replace to="/signin" />;
};

export default function Router() {
  return (
    <BrowserRouter>
    
      <Routes>
        {/* المسارات العامة (Public Routes) */}
        {/* الصفحة الرئيسية (Landing Page) */}
        <Route path="/" element={<LandingPage />} />
        
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/oauth-success" element={<OAuthSuccess />} />

        {/* مسار صفحة الكير (أضفناه كمسار عام لسهولة التصفح) */}
        <Route path="/care" element={<Care />} />

        {/* مسار عرض بروفايل معين (لربطه مع الـ PetCard) */}
        <Route path="/profile/:id" element={<Profile />} />

        {/* المسارات المحمية (Protected Routes) */}
        
        {/* صفحة البروفايل الشخصية لليوزر المسجل */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        <Route
          path="/edit-profile"
          element={
            <PrivateRoute>
              <EditProfile />
            </PrivateRoute>
          }
        />

        {/* مسار إضافة حيوان أليف جديد */}
        <Route
          path="/add-pet"
          element={
            <PrivateRoute>
              <AddPet />
            </PrivateRoute>
          }
        />

        {/* مسار تعديل حيوان أليف موجود */}
        <Route
          path="/edit-pet/:id"
          element={
            <PrivateRoute>
              <AddPet />
            </PrivateRoute>
          }
        />

        {/* مسار الـ Home الفعلي بعد تسجيل الدخول */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
               {/* هنا ممكن تحطي LandingPage لو هي نفسها الصفحة الرئيسية بعد الدخول */}
              <LandingPage /> 
            </PrivateRoute>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoute>
              <div className="p-10 text-red-600 text-2xl font-bold">
                Admin Dashboard - Restricted Access
              </div>
            </PrivateRoute>
          }
        />
      

        {/* Fallback: أي مسار غير معروف يرجع للـ Landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
        
      </Routes>
    </BrowserRouter>
  );
}