import axios from 'axios';

const API_URL = 'http://localhost:8080/videos';

export const videoService = {
    // جلب كل الفيديوهات
    getAllVideos: async () => {
        const response = await axios.get(API_URL);
        return response.data;
    },
    // جلب فيديوهات حسب النوع (Dog, Cat...)
    getVideosByType: async (type) => {
        const response = await axios.get(`${API_URL}/type/${type}`);
        return response.data;
    }
};