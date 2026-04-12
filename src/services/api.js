import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8092";

const API = axios.create({
  baseURL: API_BASE_URL, 
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor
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
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
       // logic للتوكن المنتهي
    }
    return Promise.reject(error);
  }
);

// --- Auth ---
export const signUp = (data) => API.post("/auth/signup", data);
export const login = (data) => API.post("/auth/login", data);
export const verifyOtp = (data) => API.post("/auth/verify-otp", data);
export const resendOtp = (email) => API.post("/auth/resend-otp", { email }); 
export const initiateForgotPassword = (email) => API.post("/auth/forgot-password", null, { params: { email } });
export const resetPassword = (data) => API.post("/auth/reset-password", data);

// --- User Profile ---
export const getProfile = () => API.get("/users/profile");
export const updateProfile = (profileData) => API.put("/users/editprofile", profileData);
export const uploadProfileImage = (formData) => API.post("/users/upload-image", formData);
// ✅ إضافة الميثود المفقودة هنا
export const deleteProfileImage = () => API.delete("/users/delete-image");

// --- Pet Endpoints ---
export const addPet = (petData) => API.post("/pets/add", petData);
export const updatePet = (petId, petData) => API.put(`/pets/${petId}`, petData);
export const uploadPetImage = (petId, formData) => API.post(`/pets/upload-image/${petId}`, formData);
export const getUserPets = () => API.get("/pets");
export const getPetById = (petId) => API.get(`/pets/${petId}`);
export const deletePet = (petId) => API.delete(`/pets/${petId}`);
export const deletePetImage = (petId) => API.delete(`/pets/${petId}/pet-image`);

export default API;