import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Component Modal hiển thị thông tin đầy đủ, chi tiết của một giống chó.
 * Sử dụng Framer Motion để tạo hiệu ứng chuyển cảnh mượt mà khi đóng/mở.
 * 
 * @param {Object} breed - Giống chó được chọn
 * @param {boolean} isOpen - Trạng thái đóng/mở
 * @param {function} onClose - Callback đóng modal
 */
const BreedDetailsModal = ({ breed, isOpen, onClose }) => {
  // Chặn scroll body khi modal đang mở
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !breed) return null;

  const { name, description, life, hypoallergenic, male_weight, female_weight } = breed.attributes || {};

  return (
    <AnimatePresence>
      <div className="custom-modal-overlay" onClick={onClose}>
        {/* Lớp phủ chuyển mờ (Overlay Fade In) */}
        <motion.div
          className="position-absolute w-100 h-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.45)' }}
        />

        {/* Khung nội dung trượt lên (Modal Content Slide Up + Fade In) */}
        <motion.div
          className="custom-modal-content glass-effect border-light bg-dark-subtle text-start position-relative"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          onClick={(e) => e.stopPropagation()} // Tránh đóng modal khi bấm vào nội dung
        >
          {/* Nút Đóng */}
          <button 
            className="modal-close-btn" 
            onClick={onClose}
            aria-label="Close modal"
          >
            <i className="bi bi-x-lg"></i>
          </button>

          {/* Header hình ảnh minh họa giả lập (Premium CSS header) */}
          <div 
            className="py-5 px-4 d-flex align-items-end"
            style={{ 
              background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--accent-color) 100%)',
              minHeight: '160px',
              position: 'relative'
            }}
          >
            <div className="position-absolute top-0 start-0 w-100 h-100 bg-black opacity-25"></div>
            <div className="position-relative z-3 text-white">
              <span className="badge bg-white text-primary mb-2 fw-bold text-uppercase rounded-pill px-3 py-2" style={{ fontSize: '0.75rem' }}>
                Dog Breed
              </span>
              <h2 className="m-0 fw-bold display-6">{name}</h2>
            </div>
          </div>

          {/* Nội dung chi tiết */}
          <div className="p-4" style={{ backgroundColor: 'var(--card-bg)' }}>
            <div className="mb-4">
              <h5 className="fw-semibold text-primary mb-2">
                <i className="bi bi-file-text me-2"></i>Mô tả giống chó
              </h5>
              <p className="text-muted leading-relaxed" style={{ fontSize: '1rem', whiteSpace: 'pre-line' }}>
                {description || 'Không có mô tả chi tiết cho giống chó này.'}
              </p>
            </div>

            <hr className="my-3 border-light opacity-10" />

            <h5 className="fw-semibold text-primary mb-3">
              <i className="bi bi-info-circle me-2"></i>Thông số kỹ thuật
            </h5>

            <div className="row g-3">
              {/* Tuổi thọ */}
              <div className="col-6">
                <div className="p-3 rounded-4 bg-light bg-opacity-10 border border-light border-opacity-10 h-100">
                  <div className="text-muted small mb-1">Tuổi thọ trung bình</div>
                  <div className="fw-bold fs-5 text-color">
                    <i className="bi bi-heart-pulse-fill text-danger me-2"></i>
                    {life ? `${life.min} - ${life.max} năm` : 'N/A'}
                  </div>
                </div>
              </div>

              {/* Hypoallergenic */}
              <div className="col-6">
                <div className="p-3 rounded-4 bg-light bg-opacity-10 border border-light border-opacity-10 h-100">
                  <div className="text-muted small mb-1">Không gây dị ứng (Hypoallergenic)</div>
                  <div>
                    <span className={`badge-hypo ${hypoallergenic ? 'badge-hypo-yes' : 'badge-hypo-no'} fs-6 py-2 px-3`}>
                      {hypoallergenic ? 'Có, rất thân thiện' : 'Không'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Cân nặng Con đực */}
              <div className="col-6">
                <div className="p-3 rounded-4 bg-light bg-opacity-10 border border-light border-opacity-10 h-100">
                  <div className="text-muted small mb-1">Cân nặng đực (kg)</div>
                  <div className="fw-bold fs-5 text-color">
                    <i className="bi bi-gender-male text-info me-2"></i>
                    {male_weight ? `${male_weight.min} - ${male_weight.max} kg` : 'Đang cập nhật'}
                  </div>
                </div>
              </div>

              {/* Cân nặng Con cái */}
              <div className="col-6">
                <div className="p-3 rounded-4 bg-light bg-opacity-10 border border-light border-opacity-10 h-100">
                  <div className="text-muted small mb-1">Cân nặng cái (kg)</div>
                  <div className="fw-bold fs-5 text-color">
                    <i className="bi bi-gender-female text-warning me-2"></i>
                    {female_weight ? `${female_weight.min} - ${female_weight.max} kg` : 'Đang cập nhật'}
                  </div>
                </div>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top border-light border-opacity-10">
              <button 
                onClick={onClose} 
                className="btn btn-outline-secondary px-4 rounded-pill fw-medium"
              >
                Đóng lại
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BreedDetailsModal;
