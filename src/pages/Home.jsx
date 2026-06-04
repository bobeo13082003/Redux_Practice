import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { fetchBreeds } from '../features/breeds/breedThunk';
import {
  setOnlineStatus,
  setSelectedBreed,
  setCurrentPage
} from '../features/breeds/breedSlice';
import {
  selectLoading,
  selectError,
  selectIsOffline,
  selectLastUpdated,
  selectPaginatedBreeds,
  selectTotalPages,
  selectCurrentPage,
  selectSelectedBreed
} from '../features/breeds/breedSelectors';

// Components
import SearchBar from '../components/SearchBar';
import BreedList from '../components/BreedList';
import BreedDetailsModal from '../components/BreedDetailsModal';
import OfflineBanner from '../components/OfflineBanner';
import Pagination from '../components/Pagination';
import ErrorAlert from '../components/ErrorAlert';

/**
 * Trang chủ chính của ứng dụng Dog Breeds Explorer.
 */
const Home = () => {
  const dispatch = useDispatch();
  const isOnline = useOnlineStatus();

  // Đọc dữ liệu từ selectors
  const isLoading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const isOffline = useSelector(selectIsOffline);
  const lastUpdated = useSelector(selectLastUpdated);
  const paginatedBreeds = useSelector(selectPaginatedBreeds);
  const totalPages = useSelector(selectTotalPages);
  const currentPage = useSelector(selectCurrentPage);
  const selectedBreed = useSelector(selectSelectedBreed);

  // Lắng nghe và đồng bộ trạng thái mạng trực tuyến / ngoại tuyến vào Redux
  useEffect(() => {
    dispatch(setOnlineStatus(isOnline));
    dispatch(fetchBreeds(isOnline));
  }, [isOnline, dispatch]);

  const handlePageChange = (page) => {
    dispatch(setCurrentPage(page));
    // Tự động cuộn lên đầu danh sách sau khi đổi trang
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModal = (breed) => {
    dispatch(setSelectedBreed(breed));
  };

  const handleCloseModal = () => {
    dispatch(setSelectedBreed(null));
  };

  const handleRetry = () => {
    dispatch(fetchBreeds(isOnline));
  };

  // Định dạng thời gian cập nhật cuối cùng để hiển thị trên banner offline
  const formattedLastUpdated = lastUpdated
    ? new Date(lastUpdated).toLocaleString('vi-VN')
    : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="container pb-5"
    >
      {/* 1. Offline Banner */}
      {isOffline && (
        <OfflineBanner lastUpdatedTime={formattedLastUpdated} />
      )}

      {/* 2. Tiêu đề chính trang web */}
      <div className="text-center my-4 py-3">
        <h1 className="display-4 fw-bold mb-2 brand-text">Khám Phá Các Giống Chó</h1>
        <p className="text-muted fs-5">
          Tìm kiếm, phân loại và khám phá thông tin chi tiết về hàng trăm giống chó đáng yêu trên khắp thế giới.
        </p>
      </div>

      {/* 3. Khung Tìm Kiếm & Lọc */}
      <SearchBar />

      {/* 4. Xử lý Trạng thái Lỗi / Tải dữ liệu */}
      {error && paginatedBreeds.length === 0 ? (
        <ErrorAlert message={error} onRetry={handleRetry} />
      ) : (
        <>
          {/* 5. Render danh sách giống chó */}
          <BreedList
            breeds={paginatedBreeds}
            isLoading={isLoading && paginatedBreeds.length === 0}
            onOpenModal={handleOpenModal}
          />

          {/* 6. Phân trang */}
          {!isLoading && paginatedBreeds.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}

      {/* 7. Modal hiển thị chi tiết khi click */}
      <BreedDetailsModal
        breed={selectedBreed}
        isOpen={selectedBreed !== null}
        onClose={handleCloseModal}
      />
    </motion.div>
  );
};

export default Home;
