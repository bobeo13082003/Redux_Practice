/**
 * Tiện ích quản lý cache LocalStorage cho ứng dụng Dog Breeds Explorer
 */

const KEYS = {
  BREEDS: 'cachedBreeds',
  TIMESTAMP: 'cachedBreedsTimestamp',
};

/**
 * Lưu danh sách các giống chó vào LocalStorage
 * @param {Array} breeds 
 */
export const saveBreedsToCache = (breeds) => {
  try {
    if (!breeds) return;
    localStorage.setItem(KEYS.BREEDS, JSON.stringify(breeds));
  } catch (error) {
    console.error('Lỗi khi lưu danh sách giống chó vào LocalStorage:', error);
  }
};

/**
 * Lấy danh sách các giống chó từ LocalStorage
 * @returns {Array|null}
 */
export const getBreedsFromCache = () => {
  try {
    const breeds = localStorage.getItem(KEYS.BREEDS);
    return breeds ? JSON.parse(breeds) : null;
  } catch (error) {
    console.error('Lỗi khi lấy danh sách giống chó từ LocalStorage:', error);
    return null;
  }
};

/**
 * Lưu timestamp thời gian cập nhật cuối cùng
 * @param {number} timestamp 
 */
export const saveTimestamp = (timestamp) => {
  try {
    localStorage.setItem(KEYS.TIMESTAMP, timestamp.toString());
  } catch (error) {
    console.error('Lỗi khi lưu timestamp vào LocalStorage:', error);
  }
};

/**
 * Lấy timestamp thời gian cập nhật cuối cùng
 * @returns {number|null}
 */
export const getTimestamp = () => {
  try {
    const timestamp = localStorage.getItem(KEYS.TIMESTAMP);
    return timestamp ? parseInt(timestamp, 10) : null;
  } catch (error) {
    console.error('Lỗi khi lấy timestamp từ LocalStorage:', error);
    return null;
  }
};

/**
 * Xóa toàn bộ cache của ứng dụng
 */
export const clearCache = () => {
  try {
    localStorage.removeItem(KEYS.BREEDS);
    localStorage.removeItem(KEYS.TIMESTAMP);
  } catch (error) {
    console.error('Lỗi khi xóa cache trong LocalStorage:', error);
  }
};
