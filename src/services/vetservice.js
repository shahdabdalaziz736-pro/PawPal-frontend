import axios from 'axios';

// ده الـ URL اللي في الـ BookingController عندك
const API_URL = "http://localhost:8092/api/v1/bookings";

const getAuthHeaders = () => {
    // إحنا بنجيب التوكن اللي الـ AuthController بتاعك بيطلعه وقت اللوجن
    const token = localStorage.getItem('accessToken'); 
    return { headers: { Authorization: `Bearer ${token}` } };
};

export const bookingService = {
    // مطابق لـ @PostMapping("/add")
    addBooking: (data) => axios.post(`${API_URL}/add`, data, getAuthHeaders()),
    
    // مطابق لـ @GetMapping("/my-bookings")
    getMyBookings: () => axios.get(`${API_URL}/my-bookings`, getAuthHeaders()),
    
    // مطابق لـ @DeleteMapping("/cancel/{id}")
    cancelBooking: (id) => axios.delete(`${API_URL}/cancel/${id}`, getAuthHeaders())
};