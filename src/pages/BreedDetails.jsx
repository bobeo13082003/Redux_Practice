import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { fetchBreedDetail } from '../features/breeds/breedThunk';
import { setSelectedBreed } from '../features/breeds/breedSlice';
import {
  selectSelectedBreed,
  selectLoading,
  selectError,
  selectIsOffline
} from '../features/breeds/breedSelectors';

// Components
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

/**
 * Trang chi tiết toàn màn hình cho một giống chó dựa trên tham số URL `:id`.
 * Hỗ trợ tải dữ liệu trực tiếp khi truy cập bằng liên kết (deep link).
 */
const BreedDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isOnline = useOnlineStatus();

  // Đọc từ selectors
  const breed = useSelector(selectSelectedBreed);
  const isLoading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const isOffline = useSelector(selectIsOffline);

  // Gọi thunk fetchBreedDetail để lấy thông tin chi tiết
  useEffect(() => {
    dispatch(fetchBreedDetail({ id, isOnline }));

    // Reset selectedBreed khi unmount trang để tránh hiển thị đè dữ liệu cũ lần sau
    return () => {
      dispatch(setSelectedBreed(null));
    };
  }, [id, isOnline, dispatch]);

  const handleBack = () => {
    navigate(-1); // Quay lại trang trước đó
  };

  const handleRetry = () => {
    dispatch(fetchBreedDetail({ id, isOnline }));
  };

  // Trạng thái đang tải
  if (isLoading && !breed) {
    return (
      <div className="container py-5">
        <LoadingSpinner message="Đang tải thông tin chi tiết giống chó..." />
      </div>
    );
  }

  // Trạng thái lỗi không tải được
  if (error && !breed) {
    return (
      <div className="container py-5">
        <div className="mb-4">
          <button onClick={() => navigate('/')} className="btn btn-outline-secondary rounded-pill">
            <i className="bi bi-arrow-left me-2"></i>Quay lại Trang chủ
          </button>
        </div>
        <ErrorAlert message={error} onRetry={handleRetry} />
      </div>
    );
  }

  // Trạng thái không tìm thấy dữ liệu giống chó
  if (!breed) {
    return (
      <div className="container py-5 text-center">
        <h4 className="text-muted">Không tìm thấy thông tin giống chó</h4>
        <button onClick={() => navigate('/')} className="btn btn-primary rounded-pill mt-3">
          Về Trang chủ
        </button>
      </div>
    );
  }

  const { name, description, life, hypoallergenic, male_weight, female_weight } = breed.attributes || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      className="container pb-5"
    >
      {/* Nút Quay lại */}
      <div className="mb-4 d-flex align-items-center justify-content-between">
        <button 
          onClick={handleBack} 
          className="btn btn-outline-primary rounded-pill px-4 py-2 fw-medium shadow-sm d-flex align-items-center gap-2"
        >
          <i className="bi bi-arrow-left-short fs-5"></i>
          Quay lại
        </button>
        {isOffline && (
          <span className="badge bg-warning text-dark rounded-pill px-3 py-2 fw-medium">
            <i className="bi bi-cloud-slash-fill me-1"></i>Offline Mode
          </span>
        )}
      </div>

      {/* Grid thông tin chi tiết */}
      <div className="row g-4">
        
        {/* Cột trái: Card Thiết kế Premium */}
        <div className="col-12 col-lg-5">
          <div 
            className="card glass-effect border-light shadow-lg h-100 overflow-hidden"
            style={{ borderRadius: '24px' }}
          >
            {/* Header background gradient với icon lớn */}
            <div 
              className="py-5 text-center d-flex flex-column align-items-center justify-content-center text-white position-relative"
              style={{ 
                background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--accent-color) 100%)',
                minHeight: '260px'
              }}
            >
              <div className="position-absolute top-0 start-0 w-100 h-100 bg-black opacity-20"></div>
              <div className="position-relative z-2">
                <i className="bi bi-dog display-1 animate-pulse"></i>
                <h1 className="fw-bold mt-3 mb-0 px-3">{name}</h1>
                <span className="badge bg-white text-primary mt-2 rounded-pill px-3 py-1.5 fw-semibold uppercase" style={{ fontSize: '0.8rem' }}>
                  Giống Chó Thuần Chủng
                </span>
              </div>
            </div>

            {/* Các thông số tóm tắt */}
            <div className="card-body p-4" style={{ backgroundColor: 'var(--card-bg)' }}>
              <h4 className="fw-bold mb-4 text-primary border-bottom pb-2">
                Thông tin chung
              </h4>
              
              <div className="d-flex flex-column gap-3">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-muted"><i className="bi bi-heart-pulse-fill text-danger me-2"></i>Tuổi thọ:</span>
                  <span className="fw-bold fs-5">{life ? `${life.min} - ${life.max} năm` : 'N/A'}</span>
                </div>
                
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-muted"><i className="bi bi-shield-check text-success me-2"></i>Hypoallergenic:</span>
                  <span className={`badge-hypo ${hypoallergenic ? 'badge-hypo-yes' : 'badge-hypo-no'} fs-6 px-3 py-1.5`}>
                    {hypoallergenic ? 'Không gây dị ứng' : 'Có thể gây dị ứng'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cột phải: Mô tả & Các thông số chi tiết khác */}
        <div className="col-12 col-lg-7">
          <div 
            className="card glass-effect border-light p-4 h-100"
            style={{ borderRadius: '24px', backgroundColor: 'var(--card-bg)' }}
          >
            {/* Mục mô tả */}
            <div className="mb-4">
              <h3 className="fw-bold text-primary mb-3">
                <i className="bi bi-file-earmark-text-fill me-2"></i>
                Mô tả chi tiết
              </h3>
              <p className="text-muted leading-relaxed fs-5" style={{ whiteSpace: 'pre-line', lineHeight: '1.8' }}>
                {description || 'Không có mô tả chi tiết cho giống chó này.'}
              </p>
            </div>

            <hr className="my-4 border-light opacity-10" />

            {/* Cân nặng chi tiết */}
            <div>
              <h3 className="fw-bold text-primary mb-4">
                <i className="bi bi-info-circle-fill me-2"></i>
                Chỉ số thể hình & cân nặng
              </h3>
              
              <div className="row g-3">
                {/* Đực */}
                <div className="col-12 col-sm-6">
                  <div className="p-3 rounded-4 bg-light bg-opacity-10 border border-light border-opacity-10">
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-info bg-opacity-25 text-info rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                        <i className="bi bi-gender-male fs-4"></i>
                      </div>
                      <div>
                        <div className="text-muted small">Cân nặng con đực</div>
                        <div className="fw-bold fs-4 text-color">
                          {male_weight ? `${male_weight.min} - ${male_weight.max} kg` : 'N/A'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cái */}
                <div className="col-12 col-sm-6">
                  <div className="p-3 rounded-4 bg-light bg-opacity-10 border border-light border-opacity-10">
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-warning bg-opacity-25 text-warning rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                        <i className="bi bi-gender-female fs-4"></i>
                      </div>
                      <div>
                        <div className="text-muted small">Cân nặng con cái</div>
                        <div className="fw-bold fs-4 text-color">
                          {female_weight ? `${female_weight.min} - ${female_weight.max} kg` : 'N/A'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Khuyến cáo sức khỏe / mẹo chăm sóc giả định cho thêm phần thực tế */}
            <div className="mt-5 p-3 rounded-4 bg-primary bg-opacity-10 border border-primary border-opacity-10">
              <h5 className="fw-semibold text-primary mb-2">
                <i className="bi bi-lightbulb-fill me-2"></i>Lưu ý về giống chó
              </h5>
              <p className="text-muted mb-0 small">
                Thông số trên chỉ mang tính chất tham khảo chung của giống loài. Chế độ ăn uống, môi trường sống và hoạt động thể chất hàng ngày sẽ ảnh hưởng trực tiếp đến tuổi thọ cũng như trọng lượng thực tế của mỗi bé cún.
              </p>
            </div>

          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default BreedDetails;
