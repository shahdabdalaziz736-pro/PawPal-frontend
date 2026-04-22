import * as API from "./api";
import { getCleanId } from "./api"; // استيراد الدالة من ملف api

// جلب رابط الباك إند الأساسي من الـ env
<<<<<<< HEAD
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";


=======
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";
>>>>>>> Jana-add-get-review

// --- [Auth Services] (حاجتك - بدون تغيير) ---

export const signup = async (data) => {
  try {
    const response = await API.signUp(data);
    return response.data;
  } catch (error) {
<<<<<<< HEAD
    throw error.response?.data?.message || error.response?.data || "Signup failed";
=======
    throw (
      error.response?.data?.message || error.response?.data || "Signup failed"
    );
>>>>>>> Jana-add-get-review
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
<<<<<<< HEAD
    throw error.response?.data?.message || error.response?.data || "Login failed";
=======
    throw (
      error.response?.data?.message || error.response?.data || "Login failed"
    );
>>>>>>> Jana-add-get-review
  }
};

export const verifyOtp = async (data) => {
  try {
    const response = await API.verifyOtp(data);
    return response.data;
  } catch (error) {
<<<<<<< HEAD
    throw error.response?.data?.message || error.response?.data || "Verification failed";
=======
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Verification failed"
    );
>>>>>>> Jana-add-get-review
  }
};

export const resendOtp = async (email) => {
  try {
<<<<<<< HEAD
    const response = await API.resendOtp(email); 
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Error resending OTP";
=======
    const response = await API.resendOtp(email);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Error resending OTP"
    );
>>>>>>> Jana-add-get-review
  }
};

export const initiateForgotPassword = async (email) => {
  try {
    const response = await API.initiateForgotPassword(email);
    return response.data;
  } catch (error) {
<<<<<<< HEAD
    throw error.response?.data?.message || error.response?.data || "Error initiating password reset";
=======
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Error initiating password reset"
    );
>>>>>>> Jana-add-get-review
  }
};

export const resetPassword = async (resetData) => {
  try {
    const response = await API.resetPassword(resetData);
    return response.data;
  } catch (error) {
<<<<<<< HEAD
    throw error.response?.data?.message || error.response?.data || "Password reset failed";
=======
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Password reset failed"
    );
>>>>>>> Jana-add-get-review
  }
};

// --- [User & Profile Services] (حاجتك - بدون تغيير) ---

export const fetchProfile = async () => {
  try {
    const response = await API.getProfile();
    const data = response.data.user || response.data.data || response.data;
<<<<<<< HEAD
    const rawImagePath = data.profileImageUrl || data.profileImage || data.profile_image_url;

    if (rawImagePath) {
      if (rawImagePath.startsWith('http')) {
        data.profileImageUrl = rawImagePath;
      } else {
        const cleanPath = rawImagePath.startsWith('/') ? rawImagePath.substring(1) : rawImagePath;
=======
    const rawImagePath =
      data.profileImageUrl || data.profileImage || data.profile_image_url;

    if (rawImagePath) {
      if (rawImagePath.startsWith("http")) {
        data.profileImageUrl = rawImagePath;
      } else {
        const cleanPath = rawImagePath.startsWith("/")
          ? rawImagePath.substring(1)
          : rawImagePath;
>>>>>>> Jana-add-get-review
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
<<<<<<< HEAD
    throw error.response?.data?.message || error.response?.data || "Failed to update profile";
=======
    throw (
      error.response?.data?.message ||
      error.response?.data ||
      "Failed to update profile"
    );
>>>>>>> Jana-add-get-review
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
<<<<<<< HEAD
    return { message: "Success" }; 
  }
};





=======
    return { message: "Success" };
  }
};

>>>>>>> Jana-add-get-review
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
<<<<<<< HEAD
      const params = { title: filters.petType || null, about: filters.about || null };
=======
      const params = {
        title: filters.petType || null,
        about: filters.about || null,
      };
>>>>>>> Jana-add-get-review
      response = await API.searchCareProviders(params);
    } else {
      response = await API.getAllCareProviders();
    }

    const data = response.data.data || response.data || [];
<<<<<<< HEAD
    
    return data.map(p => ({
      ...p,
      // تصحيح مسمى الصورة ليقرأ من الداتابيز (profile_image)
      profileImageUrl: (p.profile_image || p.profileImage) && !(p.profile_image || p.profileImage).startsWith('http')
        ? `${API_BASE_URL}/pawpal-uploads/profile_images/${p.profile_image || p.profileImage}`
        : (p.profile_image || p.profileImage || "/placeholder-avatar.png"),
      fullName: p.name || "Care Provider",
      // التأكد من وجود ID صحيح للكارت عشان الزرار ما يطلعش temp-0
      id: p.id || p.providerId 
=======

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
>>>>>>> Jana-add-get-review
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

<<<<<<< HEAD
export const postReview = async (reviewData) => {
  try {
    const response = await API.addReview(reviewData);
=======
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
>>>>>>> Jana-add-get-review
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to add review";
  }
<<<<<<< HEAD
};
=======
};
>>>>>>> Jana-add-get-review
