import axios from "axios";

<<<<<<< HEAD
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";


const API = axios.create({
  baseURL: API_BASE_URL, 
=======
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";

const API = axios.create({
  baseURL: API_BASE_URL,
>>>>>>> Jana-add-get-review
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// export const getCareProviderById = (id) => API.get(`/care-providers/${id}`);
// Interceptor (كما هو بدون تغيير)
API.interceptors.request.use(
  (config) => {
<<<<<<< HEAD
    const token = localStorage.getItem("accessToken"); 
=======
    const token = localStorage.getItem("accessToken");
>>>>>>> Jana-add-get-review
    if (token) {
      config.headers.Authorization = `Bearer ${token.trim()}`;
    }
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }
    return config;
  },
<<<<<<< HEAD
  (error) => Promise.reject(error)
=======
  (error) => Promise.reject(error),
>>>>>>> Jana-add-get-review
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
<<<<<<< HEAD
        // logic للتوكن المنتهي
    }
    return Promise.reject(error);
  }
);


=======
      // logic للتوكن المنتهي
    }
    return Promise.reject(error);
  },
);

>>>>>>> Jana-add-get-review
// --- Auth (بدون تغيير) ---
export const signUp = (data) => API.post("/auth/signup", data);
export const login = (data) => API.post("/auth/login", data);
export const verifyOtp = (data) => API.post("/auth/verify-otp", data);
<<<<<<< HEAD
export const resendOtp = (email) => API.post("/auth/resend-otp", { email }); 
export const initiateForgotPassword = (email) => API.post("/auth/forgot-password", null, { params: { email } });
=======
export const resendOtp = (email) => API.post("/auth/resend-otp", { email });
export const initiateForgotPassword = (email) =>
  API.post("/auth/forgot-password", null, { params: { email } });
>>>>>>> Jana-add-get-review
export const resetPassword = (data) => API.post("/auth/reset-password", data);

// --- User Profile (بدون تغيير) ---
export const getProfile = () => API.get("/users/profile");
<<<<<<< HEAD
export const updateProfile = (profileData) => API.put("/users/editprofile", profileData);
export const uploadProfileImage = (formData) => API.post("/users/upload-image", formData);
=======
export const updateProfile = (profileData) =>
  API.put("/users/editprofile", profileData);
export const uploadProfileImage = (formData) =>
  API.post("/users/upload-image", formData);
>>>>>>> Jana-add-get-review
export const deleteProfileImage = () => API.delete("/users/delete-image");

// --- Pet Endpoints (بدون تغيير) ---
export const addPet = (petData) => API.post("/pets/add", petData);
export const updatePet = (petId, petData) => API.put(`/pets/${petId}`, petData);
<<<<<<< HEAD
export const uploadPetImage = (petId, formData) => API.post(`/pets/upload-image/${petId}`, formData);
=======
export const uploadPetImage = (petId, formData) =>
  API.post(`/pets/upload-image/${petId}`, formData);
>>>>>>> Jana-add-get-review
export const getUserPets = () => API.get("/pets");
export const getPetById = (petId) => API.get(`/pets/${petId}`);
export const deletePet = (petId) => API.delete(`/pets/${petId}`);
export const deletePetImage = (petId) => API.delete(`/pets/${petId}/pet-image`);

<<<<<<< HEAD



// --- Care Providers  من هنا يا جات جي بي تي  اللي هتعدل فيه لو محتاج تعديل

export const getCleanId = (id) => {
    if (!id) return null;
    if (typeof id === 'object') return id.id || id.providerId || id.userId;
    const stringId = id.toString();
    return stringId.includes(':') ? stringId.split(':')[0] : stringId;
};

// 1. جلب الكل
export const getAllCareProviders = () => API.get("/care-providers"); 
//export const getCareProviderById = (id) => API.get(`/care-providers/${id}`);
export const searchCareProviders = (params) => API.get("/care-providers/search", { params }); 
export const searchByService = (serviceName) => 
  API.get("/care-providers/search/service", { params: { serviceName } });
export const sortCareProviders = (sortBy) => API.get("/care-providers/sort", { params: { sortBy } });
export const freeSearchCareProviders = (query) => API.get("/care-providers/free-search", { params: { query } });












// جلب تفاصيل مقدم الخدمة
export const getCareProviderById = (id) => API.get(`/care-providers/${getCleanId(id)}`);

// جلب المراجعات (استخدمنا API وليس axios العادي لضمان التوكن)
export const getProviderReviews = (providerId) => API.get(`/reviews/provider/${getCleanId(providerId)}`);

// إضافة مراجعة (المسار الصحيح للباك إند هو /reviews)
export const addReview = (reviewData) => API.post(`/reviews`, reviewData);

// إنشاء حجز (المسار في الباك إند هو /bookings)
export const createBooking = (bookingData) => API.post("/bookings", bookingData);






// ---------------- BOOKINGS ----------------
export const bookSession = (data) =>
  API.post("/provider-bookings", data);
=======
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

// إضافة مراجعة (المسار الصحيح للباك إند هو /reviews)
// export const addReview = (reviewData) => API.post(`/reviews`, reviewData);

//====Jana ====
export const addReview = (providerId, reviewData) =>
  API.post(`/care-providers/${getCleanId(providerId)}/review`, reviewData);

// إنشاء حجز (المسار في الباك إند هو /bookings)
export const createBooking = (bookingData) =>
  API.post("/bookings", bookingData);

// ---------------- BOOKINGS ----------------
export const bookSession = (data) => API.post("/provider-bookings", data);
>>>>>>> Jana-add-get-review

// ---------------- REVIEWS ----------------
export const postReview = (providerId, data) =>
  API.post(`/care-providers/${providerId}/review`, data);

// ---------------- PROVIDER DETAILS ----------------
export const fetchProviderDetails = (id) =>
<<<<<<< HEAD
  API.get(`/care-providers/${id}`).then(res => res.data);

export const fetchProviderReviews = (id) =>
  API.get(`/care-providers/${id}/reviews`).then(res => res.data || []);
export default API;


=======
  API.get(`/care-providers/${id}`).then((res) => res.data);

export const fetchProviderReviews = (id) =>
  API.get(`/care-providers/${id}/reviews`).then((res) => res.data || []);
export default API;
>>>>>>> Jana-add-get-review
