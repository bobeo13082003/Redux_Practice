import { createAsyncThunk } from '@reduxjs/toolkit';
import { getAllBreeds, getBreedById } from '../../services/dogApi';
import {
  saveBreedsToCache,
  getBreedsFromCache,
  saveTimestamp,
  getTimestamp
} from '../../utils/cacheManager';

/**
 * Thunk fetchBreeds thực hiện việc tải dữ liệu giống chó.
 * Có cơ chế tự động chuyển sang đọc từ LocalStorage cache khi ngoại tuyến (offline)
 * hoặc khi API gặp sự cố và có sẵn dữ liệu cache cũ.
 */
export const fetchBreeds = createAsyncThunk(
  'breeds/fetchBreeds',
  async (isOnline, { rejectWithValue }) => {
    try {
      if (isOnline) {
        // Trạng thái Trực tuyến: Gọi API
        const responseData = await getAllBreeds();
        const breeds = responseData.data || [];
        const timestamp = Date.now();

        // Lưu cache và timestamp
        saveBreedsToCache(breeds);
        saveTimestamp(timestamp);

        return {
          breeds,
          isOffline: false,
          lastUpdated: timestamp,
        };
      } else {
        // Trạng thái Ngoại tuyến: Đọc từ cache
        const cachedBreeds = getBreedsFromCache();
        const cachedTimestamp = getTimestamp();

        if (!cachedBreeds) {
          // Offline và không có cache
          return rejectWithValue('Không tìm thấy dữ liệu cache. Vui lòng kết nối Internet.');
        }

        return {
          breeds: cachedBreeds,
          isOffline: true,
          lastUpdated: cachedTimestamp,
        };
      }
    } catch (error) {
      console.error('Lỗi trong fetchBreeds thunk:', error);
      
      // Fallback: Nếu API lỗi nhưng có cache thì nạp cache thay thế
      const cachedBreeds = getBreedsFromCache();
      const cachedTimestamp = getTimestamp();
      
      if (cachedBreeds) {
        return {
          breeds: cachedBreeds,
          isOffline: true,
          lastUpdated: cachedTimestamp,
          fallbackWarning: 'Có lỗi xảy ra khi kết nối máy chủ. Đang hiển thị dữ liệu lưu từ cache.'
        };
      }

      const errorMessage = error.response?.data?.errors?.[0]?.title || error.message || 'Lỗi kết nối API';
      return rejectWithValue(errorMessage);
    }
  }
);

/**
 * Thunk tải chi tiết một giống chó theo ID.
 * Hữu ích cho việc liên kết trực tiếp (Deep linking).
 */
export const fetchBreedDetail = createAsyncThunk(
  'breeds/fetchBreedDetail',
  async ({ id, isOnline }, { rejectWithValue, getState }) => {
    try {
      // Đầu tiên, kiểm tra xem giống chó có sẵn trong Redux store chưa
      const state = getState();
      const existingBreed = state.breeds.breeds.find(b => b.id === id);
      if (existingBreed) {
        return { breed: existingBreed, source: 'store' };
      }

      if (isOnline) {
        const responseData = await getBreedById(id);
        return { breed: responseData.data, source: 'api' };
      } else {
        // Nếu offline, tìm trong cache LocalStorage
        const cachedBreeds = getBreedsFromCache();
        const cachedBreed = cachedBreeds?.find(b => b.id === id);
        
        if (!cachedBreed) {
          return rejectWithValue('Không thể tải chi tiết giống chó khi offline và không có dữ liệu cache.');
        }
        
        return { breed: cachedBreed, source: 'cache' };
      }
    } catch (error) {
      console.error(`Lỗi trong fetchBreedDetail thunk cho ID ${id}:`, error);
      const errorMessage = error.response?.data?.errors?.[0]?.title || error.message || 'Lỗi tải chi tiết giống chó';
      return rejectWithValue(errorMessage);
    }
  }
);
