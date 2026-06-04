import axios from 'axios';

// Khởi tạo một instance axios chuyên biệt cho Dog API
const dogApiInstance = axios.create({
  baseURL: 'https://dogapi.dog/api/v2',
  timeout: 10000, // Timeout 10 giây để đảm bảo xử lý lỗi mạng tốt hơn
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

/**
 * Lấy toàn bộ danh sách giống chó từ API.
 * Thiết lập page[size]=100 để lấy hầu hết các giống chó cùng một lúc.
 * @returns {Promise<Object>}
 */
export const getAllBreeds = async () => {
  try {
    const response = await dogApiInstance.get('/breeds', {
      params: {
        'page[size]': 100,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Lỗi khi gọi API getAllBreeds:', error);
    throw error;
  }
};

/**
 * Lấy thông tin chi tiết của một giống chó theo ID.
 * @param {string} id 
 * @returns {Promise<Object>}
 */
export const getBreedById = async (id) => {
  try {
    const response = await dogApiInstance.get(`/breeds/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Lỗi khi gọi API getBreedById cho ID ${id}:`, error);
    throw error;
  }
};

export default {
  getAllBreeds,
  getBreedById,
};
