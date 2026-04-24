import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";

const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// export const getCareProviderById = (id) => API.get(`/care-providers/${id}`);
// Interceptor (كما هو بدون تغيير)
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token.trim()}`;
    }
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }
    return config;
  },
  (error) => Promise.reject(error),
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // logic للتوكن المنتهي
    }
    return Promise.reject(error);
  },
);

// --- Auth (بدون تغيير) ---
export const signUp = (data) => API.post("/auth/signup", data);
export const login = (data) => API.post("/auth/login", data);
export const verifyOtp = (data) => API.post("/auth/verify-otp", data);
export const resendOtp = (email) => API.post("/auth/resend-otp", { email });
export const initiateForgotPassword = (email) =>
  API.post("/auth/forgot-password", null, { params: { email } });
export const resetPassword = (data) => API.post("/auth/reset-password", data);

// --- User Profile (بدون تغيير) ---
export const getProfile = () => API.get("/users/profile");
export const updateProfile = (profileData) =>
  API.put("/users/editprofile", profileData);
export const uploadProfileImage = (formData) =>
  API.post("/users/upload-image", formData);
export const deleteProfileImage = () => API.delete("/users/delete-image");

// --- Pet Endpoints (بدون تغيير) ---
export const addPet = (petData) => API.post("/pets/add", petData);
export const updatePet = (petId, petData) => API.put(`/pets/${petId}`, petData);
export const uploadPetImage = (petId, formData) =>
  API.post(`/pets/upload-image/${petId}`, formData);
export const getUserPets = () => API.get("/pets");
export const getPetById = (petId) => API.get(`/pets/${petId}`);
export const deletePet = (petId) => API.delete(`/pets/${petId}`);
export const deletePetImage = (petId) => API.delete(`/pets/${petId}/pet-image`);

// --- Care Providers  من هنا يا جات جي بي تي  اللي هتعدل فيه لو محتاج تعديل

export const getCleanId = (id) => {
  if (!id) return null;
  if (typeof id === "object") return id.id || id.providerId || id.userId;
  const stringId = id.toString();
  return stringId.includes(":") ? stringId.split(":")[0] : stringId;
};

// 1. جلب الكل
export const getAllCareProviders = () => API.get("/care-providers");
//export const getCareProviderById = (id) => API.get(`/care-providers/${id}`);
export const searchCareProviders = (params) =>
  API.get("/care-providers/search", { params });
export const searchByService = (serviceName) =>
  API.get("/care-providers/search/service", { params: { serviceName } });
export const sortCareProviders = (sortBy) =>
  API.get("/care-providers/sort", { params: { sortBy } });
export const freeSearchCareProviders = (query) =>
  API.get("/care-providers/free-search", { params: { query } });

// جلب تفاصيل مقدم الخدمة
export const getCareProviderById = (id) =>
  API.get(`/care-providers/${getCleanId(id)}`);

// جلب المراجعات (استخدمنا API وليس axios العادي لضمان التوكن)
// export const getProviderReviews = (providerId) => API.get(`/reviews/provider/${getCleanId(providerId)}`);

//===== Jana =========
export const getProviderReviews = (providerId) =>
  API.get(`/care-providers/${getCleanId(providerId)}/reviews`);

export const calculateBookingPrice = (data) =>
  API.post("/provider-bookings/calculate", data);

// إضافة مراجعة (المسار الصحيح للباك إند هو /reviews)
// export const addReview = (reviewData) => API.post(`/reviews`, reviewData);

//====Jana ====
export const addReview = (providerId, reviewData) =>
  API.post(`/care-providers/${getCleanId(providerId)}/review`, reviewData);

// إنشاء حجز (المسار في الباك إند هو /bookings)
export const createBooking = (bookingData) =>
  API.post("/provider-bookings", bookingData);

// ---------------- BOOKINGS ----------------
export const bookSession = (data) => API.post("/provider-bookings", data);

// ---------------- REVIEWS ----------------
export const postReview = (providerId, data) =>
  API.post(`/care-providers/${providerId}/review`, data);

// ---------------- PROVIDER DETAILS ----------------
export const fetchProviderDetails = (id) =>
  API.get(`/care-providers/${id}`).then((res) => res.data);

export const fetchProviderReviews = (id) =>
  API.get(`/care-providers/${id}/reviews`).then((res) => res.data || []);
export default API;


// ============================================================
// أضيفي السطور دي في نهاية ملف api.js
// (بدل الكود القديم للفيديوهات)
// ============================================================

export const getAllVideos = () =>
  API.get(`/videos`);

export const getVideosByCategory = (category) =>
  API.get(`/videos/category/${category}`);

export const searchVideos = (term) =>
  API.get(`/videos/search?q=${encodeURIComponent(term)}`);

export const getTopRatedVideos = () =>
  API.get(`/videos/top-rated`);

export const getMostPopularVideos = () =>
  API.get(`/videos/most-popular`);