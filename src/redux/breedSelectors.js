import { createSelector } from '@reduxjs/toolkit';

// Số lượng giống chó tối đa hiển thị trên mỗi trang
export const ITEMS_PER_PAGE = 12;

// Root Selector
export const selectBreedsState = (state) => state.breeds;

export const selectBreeds = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.breeds
);

export const selectFilteredBreeds = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.filteredBreeds
);

export const selectSelectedBreed = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.selectedBreed
);

export const selectLoading = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.loading
);

export const selectError = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.error
);

export const selectIsOffline = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.isOffline
);

export const selectLastUpdated = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.lastUpdated
);

export const selectSearchTerm = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.searchTerm
);

export const selectSortType = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.sortType
);

export const selectCurrentPage = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.currentPage
);

export const selectThemeMode = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.themeMode
);

export const selectToastMessage = createSelector(
  [selectBreedsState],
  (breedsState) => breedsState.toastMessage
);

// Selector tính toán danh sách giống chó sau khi phân trang
export const selectPaginatedBreeds = createSelector(
  [selectFilteredBreeds, selectCurrentPage],
  (filteredBreeds, currentPage) => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredBreeds.slice(startIndex, endIndex);
  }
);

// Selector tính toán tổng số trang
export const selectTotalPages = createSelector(
  [selectFilteredBreeds],
  (filteredBreeds) => {
    return Math.ceil(filteredBreeds.length / ITEMS_PER_PAGE) || 1;
  }
);
