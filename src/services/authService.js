import * as API from "./api";
import { getCleanId } from "./api"; // استيراد الدالة من ملف api

// جلب رابط الباك إند الأساسي من الـ env
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";

// --- [Auth Services] (حاجتك - بدون تغيير) ---

export const signup = async (data) => {
  try {
    const response = await API.signUp(data);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message || error.response?.data || "Signup failed"
    );
  }
};

export const login = async (data) => {
  try {
    const response = await API.login(data);
    if (response.data.accessToken) {
      localStorage.setItem("accessToken", response.data.accessToken);
    }
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message || error.response?.data || "Login failed"
    );
  }
};

export const verifyOtp = async (data) => {
  try {
    const response = await API.verifyOtp(data);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Verification failed"
    );
  }
};

export const resendOtp = async (email) => {
  try {
    const response = await API.resendOtp(email);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Error resending OTP"
    );
  }
};

export const initiateForgotPassword = async (email) => {
  try {
    const response = await API.initiateForgotPassword(email);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Error initiating password reset"
    );
  }
};

export const resetPassword = async (resetData) => {
  try {
    const response = await API.resetPassword(resetData);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Password reset failed"
    );
  }
};

// --- [User & Profile Services] (حاجتك - بدون تغيير) ---

export const fetchProfile = async () => {
  try {
    const response = await API.getProfile();
    const data = response.data.user || response.data.data || response.data;
    const rawImagePath =
      data.profileImageUrl || data.profileImage || data.profile_image_url;

    if (rawImagePath) {
      if (rawImagePath.startsWith("http")) {
        data.profileImageUrl = rawImagePath;
      } else {
        const cleanPath = rawImagePath.startsWith("/")
          ? rawImagePath.substring(1)
          : rawImagePath;
        data.profileImageUrl = `${API_BASE_URL}/pawpal-uploads/profile_images/${cleanPath}`;
      }
    } else {
      data.profileImageUrl = null;
    }
    return data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to load profile";
  }
};

export const updateUserProfile = async (formData) => {
  try {
    const response = await API.updateProfile(formData);
    if (response.data.accessToken) {
      localStorage.setItem("accessToken", response.data.accessToken);
    } else if (response.data.data?.accessToken) {
      localStorage.setItem("accessToken", response.data.data.accessToken);
    }
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Failed to update profile"
    );
  }
};

export const uploadImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    const response = await API.uploadProfileImage(formData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Image upload failed";
  }
};

export const removeImage = async () => {
  try {
    const response = await API.deleteProfileImage();
    return response?.data;
  } catch (error) {
    console.warn("Handled empty response from server");
    return { message: "Success" };
  }
};

// --- Care Providers  من هنا يا جات جي بي تي  اللي هتعدل فيه لو محتاج تعديل

export const fetchCareProviders = async (filters = {}) => {
  try {
    let response;
    // الحفاظ على طريقة السيرش والسورت كما هي لأنها شغالة عندك
    if (filters.query) {
      response = await API.freeSearchCareProviders(filters.query);
    } else if (filters.sortBy) {
      response = await API.sortCareProviders(filters.sortBy);
    } else if (filters.serviceName) {
      response = await API.searchByService(filters.serviceName);
    } else if (filters.petType || filters.about) {
      const params = {
        title: filters.petType || null,
        about: filters.about || null,
      };
      response = await API.searchCareProviders(params);
    } else {
      response = await API.getAllCareProviders();
    }

    const data = response.data.data || response.data || [];

    return data.map((p) => ({
      ...p,
      // تصحيح مسمى الصورة ليقرأ من الداتابيز (profile_image)
      profileImageUrl:
        (p.profile_image || p.profileImage) &&
        !(p.profile_image || p.profileImage).startsWith("http")
          ? `${API_BASE_URL}/pawpal-uploads/profile_images/${p.profile_image || p.profileImage}`
          : p.profile_image || p.profileImage || "/placeholder-avatar.png",
      fullName: p.name || "Care Provider",
      // التأكد من وجود ID صحيح للكارت عشان الزرار ما يطلعش temp-0
      id: p.id || p.providerId,
    }));
  } catch (error) {
    console.error("Fetch Providers Error:", error);
    return [];
  }
};

// --- [Care Providers & Reviews Details] ---

export const fetchProviderDetails = async (id) => {
  try {
    const response = await API.getCareProviderById(id);
    return response.data.data || response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to load provider details";
  }
};

export const fetchProviderReviews = async (providerId) => {
  try {
    const response = await API.getProviderReviews(providerId);
    return response.data.data || response.data || [];
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }
};

export const bookSession = async (bookingData) => {
  try {
    // الباك إند مستني التوكن من الـ Header و البيانات دي في الـ Body
    const response = await API.createBooking(bookingData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Booking failed";
  }
};

//===========Jana
export const calculateBookingPrice = async (bookingData) => {
  try {
    const response = await API.calculateBookingPrice(bookingData);
    return response.data.totalPrice || response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to calculate price";
  }
};

// export const postReview = async (reviewData) => {
//   try {
//     const response = await API.addReview(reviewData);
//     return response.data;
//   } catch (error) {
//     throw error.response?.data?.message || "Failed to add review";
//   }
// };

//====Jana===
export const postReview = async (providerId, reviewData) => {
  try {
    const response = await API.addReview(providerId, {
      rating: reviewData.rating,
      comment: reviewData.comment,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to add review";
  }
};
// <<<<<<< Updated upstream
// =======
// ================= [Health Services] =================

export const fetchHealthProviderDetails = async (id) => {
  try {
    // استخدمنا fetchVetDetails اللي في api.js
    const data = await API.fetchVetDetails(id); 
    if (!data) return null;

    // عملنا Mapping عشان الفرونت عندك بيفهم المسميات دي
    return {
      ...data,
      profileImage: data.imagePath, // الباكيند بيبعت imagePath
      about: data.aboutMe,         // الباكيند بيبعت aboutMe
      title: data.specialization,  // الباكيند بيبعت specialization
      yearsOfExperience: data.experience
    };
  } catch (error) { 
    console.error("Error fetching vet details:", error);
    return null; 
  }
};

export const fetchHealthProviderReviews = async (id) => {
  try {
    // استخدمنا fetchVetReviews اللي في api.js
    const data = await API.fetchVetReviews(id);
    return Array.isArray(data) ? data : [];
  } catch (error) { 
    console.error("Error fetching vet reviews:", error);
    return []; 
  }
};

// ================= [Common / Booking & Reviews] =================

export const bookHealthSession = async (data) => {
  try {
    // تأكدي إن الدالة دي موجودة في api.js (إحنا سميناها bookSessions هناك)
    const response = await API.bookSessions(data);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Booking failed";
  }
};

export const postHealthReview = async (providerId, reviewData) => {
  try {
    // تجهيز البيانات حسب AddReviewRequest في الباكيند
    const requestBody = {
      reviewerName: reviewData.reviewerName || reviewData.name,
      comment: reviewData.comment,
      rating: parseFloat(reviewData.rating)
    };
    
    // بننادي postVetReview اللي في api.js
    const response = await API.postVetReview(providerId, requestBody);
    return response.data;
  } catch (error) { 
    throw error.response?.data?.message || "Failed to post review"; 
  }
};
// >>>>>>> Stashed changes
