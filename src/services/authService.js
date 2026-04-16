import * as API from "./api";

// جلب رابط الباك إند الأساسي من الـ env (مثلاً http://localhost:8092)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


// --- Auth Services ---

export const signup = async (data) => {
  try {
    const response = await API.signUp(data);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Signup failed";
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
    throw error.response?.data?.message || error.response?.data || "Login failed";
  }
};

export const verifyOtp = async (data) => {
  try {
    const response = await API.verifyOtp(data);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Verification failed";
  }
};

export const resendOtp = async (email) => {
  try {
    const response = await API.resendOtp(email); 
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Error resending OTP";
  }
};

export const initiateForgotPassword = async (email) => {
  try {
    const response = await API.initiateForgotPassword(email);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Error initiating password reset";
  }
};

export const resetPassword = async (resetData) => {
  try {
    const response = await API.resetPassword(resetData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Password reset failed";
  }
};

// --- User & Profile Services ---

/**
 * جلب بيانات البروفايل
 */

export const fetchProfile = async () => {
  try {
    const response = await API.getProfile();
    // فك التغليف بناءً على رد الباك إند
    const data = response.data.user || response.data.data || response.data;

    // بنجرب كل المسميات اللي ممكن جنا تبعتها من الباك إند
    const rawImagePath = data.profileImageUrl || data.profileImage || data.profile_image_url;

    if (rawImagePath) {
      // بما إن الباك إند عندك في UserServiceImpl بيرجع الـ URL كامل بيبدأ بـ http
      // فإحنا بنستخدمه زي ما هو لو كان كامل
      if (rawImagePath.startsWith('http')) {
        data.profileImageUrl = rawImagePath;
      } else {
        // لو الباك إند بعت اسم الصورة بس، بنركب المسار يدوي
        const cleanPath = rawImagePath.startsWith('/') ? rawImagePath.substring(1) : rawImagePath;
        data.profileImageUrl = `${API_BASE_URL}/pawpal-uploads/profile_images/${cleanPath}`;
      }
    } else {
      data.profileImageUrl = null;
    }

    console.log("🛠️ Profile Image Final URL:", data.profileImageUrl);
    return data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to load profile";
  }
};

/**
 * تحديث بيانات البروفايل النصية
 */
export const updateUserProfile = async (formData) => {
  try {
    const response = await API.updateProfile(formData);
    
    // تحديث التوكن لو الإيميل اتغير
    if (response.data.accessToken) {
      localStorage.setItem("accessToken", response.data.accessToken);
    } else if (response.data.data?.accessToken) {
      localStorage.setItem("accessToken", response.data.data.accessToken);
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data || "Failed to update profile";
  }
};

/**
 * رفع صورة البروفايل فقط
 */
export const uploadImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file); // "file" هو المفتاح المطلوب في الباك إند
    const response = await API.uploadProfileImage(formData);
    return response.data; // هيرجع الـ URL الجديد للصورة
  } catch (error) {
    throw error.response?.data?.message || "Image upload failed";
  }
};

/**
 * مسح صورة البروفايل
 */
export const removeImage = async () => {
  try {
    const response = await API.deleteProfileImage();
    return response?.data;
  } catch (error) {
    // لو الباك إند بعت null والـ axios رمى error، إحنا بنعتبرها نجاح لأننا عارفين الباك إند مسح فعلاً
    console.warn("Handled empty response from server");
    return { message: "Success" }; 
  }
};






export const fetchCareProviders = async (filters = {}) => {
  try {
    let response;
    
    // 1. البحث الحر (الخانة اللي فوق) - مفيش تغيير في المنطق
    if (filters.query) {
      response = await API.freeSearchCareProviders(filters.query);
    } 
    
    // 2. الترتيب (Sort) - مفيش تغيير في المنطق
    else if (filters.sortBy) {
      response = await API.sortCareProviders(filters.sortBy);
    } 
    
    // 3. البحث بالخدمة فقط (التعديل المهم هنا)
    // صاحبتك عملت لها Endpoint مستقل: /search/service
    else if (filters.serviceName) {
      response = await API.searchByService(filters.serviceName);
    } 
    
    // 4. الفلترة بالنوع (title) أو المهارات (about)
    else if (filters.petType || filters.about) {
      const params = {
        title: filters.petType || null,
        about: filters.about || null
      };
      response = await API.searchCareProviders(params);
    } 
    
    // 5. العرض العادي لو مفيش أي فلاتر
    else {
      response = await API.getAllCareProviders();
    }

    // معالجة البيانات (Data Mapping)
    const data = response.data.data || response.data || [];
    
    return data.map(p => ({
      ...p,
      // تأكدي إن المابينج بياخد الـ field الصح من الـ Entity
      profileImageUrl: p.profileImageUrl || p.profileImage || null, 
      fullName: p.name || "Care Provider",
      id: p.id
    }));

  } catch (error) {
    console.error("Fetch Providers Error:", error);
    return [];
  }
};