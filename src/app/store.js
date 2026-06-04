import { configureStore } from '@reduxjs/toolkit';
import breedReducer from '../features/breeds/breedSlice';

/**
 * Cấu hình Redux store chính cho ứng dụng.
 * Tự động bật Redux DevTools ở môi trường phát triển (development).
 */
export const store = configureStore({
  reducer: {
    breeds: breedReducer,
  },
  devTools: process.env.NODE_ENV !== 'production', // Kích hoạt Redux DevTools
});

export default store;
