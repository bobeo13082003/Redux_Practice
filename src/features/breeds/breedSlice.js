import { createSlice } from '@reduxjs/toolkit';
import { fetchBreeds, fetchBreedDetail } from './breedThunk';

// Helper tìm và khởi tạo giao diện tối/sáng (Dark Mode) từ LocalStorage
const getInitialTheme = () => {
  try {
    const savedTheme = localStorage.getItem('themeMode');
    if (savedTheme) return savedTheme;
    // Kiểm tra cài đặt hệ thống người dùng
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

const initialState = {
  breeds: [],
  filteredBreeds: [],
  selectedBreed: null,
  loading: false,
  error: null,
  isOffline: !navigator.onLine,
  lastUpdated: null,
  searchTerm: '',
  sortType: 'A-Z',
  currentPage: 1,
  
  // Trạng thái bổ sung cho giao diện sản phẩm thực tế
  themeMode: getInitialTheme(),
  toastMessage: null,
};

// Hàm tiện ích thực hiện lọc và sắp xếp danh sách giống chó
const applyFilterAndSort = (state) => {
  let result = [...state.breeds];

  // 1. Lọc theo từ khóa tìm kiếm (Tên hoặc mô tả giống chó)
  if (state.searchTerm.trim() !== '') {
    const query = state.searchTerm.toLowerCase();
    result = result.filter(breed => {
      const name = breed.attributes?.name?.toLowerCase() || '';
      const desc = breed.attributes?.description?.toLowerCase() || '';
      return name.includes(query) || desc.includes(query);
    });
  }

  // 2. Sắp xếp
  if (state.sortType === 'A-Z') {
    result.sort((a, b) => {
      const nameA = a.attributes?.name || '';
      const nameB = b.attributes?.name || '';
      return nameA.localeCompare(nameB);
    });
  } else if (state.sortType === 'Z-A') {
    result.sort((a, b) => {
      const nameA = a.attributes?.name || '';
      const nameB = b.attributes?.name || '';
      return nameB.localeCompare(nameA);
    });
  }

  state.filteredBreeds = result;
};

export const breedSlice = createSlice({
  name: 'breeds',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.currentPage = 1; // Reset về trang 1 khi lọc mới
      applyFilterAndSort(state);
    },
    setSortType: (state, action) => {
      state.sortType = action.payload;
      state.currentPage = 1;
      applyFilterAndSort(state);
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setSelectedBreed: (state, action) => {
      state.selectedBreed = action.payload;
    },
    setOnlineStatus: (state, action) => {
      state.isOffline = !action.payload;
    },
    toggleThemeMode: (state) => {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('themeMode', state.themeMode);
      } catch (err) {
        console.error('Không thể lưu tùy chọn theme vào localStorage', err);
      }
    },
    showToast: (state, action) => {
      state.toastMessage = action.payload;
    },
    clearToast: (state) => {
      state.toastMessage = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Xử lý fetchBreeds
      .addCase(fetchBreeds.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBreeds.fulfilled, (state, action) => {
        state.loading = false;
        state.breeds = action.payload.breeds;
        state.isOffline = action.payload.isOffline;
        state.lastUpdated = action.payload.lastUpdated;
        state.error = null;
        applyFilterAndSort(state);

        if (action.payload.fallbackWarning) {
          state.toastMessage = {
            type: 'warning',
            text: action.payload.fallbackWarning,
          };
        } else if (action.payload.isOffline) {
          state.toastMessage = {
            type: 'info',
            text: 'Đang hiển thị dữ liệu được lưu trong bộ nhớ cache do không có kết nối Internet.',
          };
        } else {
          state.toastMessage = {
            type: 'success',
            text: 'Dữ liệu được cập nhật thành công từ máy chủ!',
          };
        }
      })
      .addCase(fetchBreeds.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Đã có lỗi xảy ra';
        state.breeds = [];
        state.filteredBreeds = [];
        state.toastMessage = {
          type: 'danger',
          text: action.payload || 'Lỗi kết nối API và không có dữ liệu cache.',
        };
      })
      
      // Xử lý fetchBreedDetail
      .addCase(fetchBreedDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBreedDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedBreed = action.payload.breed;
        state.error = null;
      })
      .addCase(fetchBreedDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Đã xảy ra lỗi khi lấy thông tin chi tiết';
        state.toastMessage = {
          type: 'danger',
          text: action.payload || 'Không thể tải chi tiết giống chó này.',
        };
      });
  },
});

export const {
  setSearchTerm,
  setSortType,
  setCurrentPage,
  setSelectedBreed,
  setOnlineStatus,
  toggleThemeMode,
  showToast,
  clearToast,
  clearError
} = breedSlice.actions;

export default breedSlice.reducer;
