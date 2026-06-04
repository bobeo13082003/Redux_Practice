import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

/**
 * Component hiển thị thẻ thông tin ngắn gọn của giống chó.
 * Có tương tác click mở Modal hoặc xem trang chi tiết và hiệu ứng hover scale.
 * 
 * @param {Object} breed - Đối tượng chứa thông tin giống chó
 * @param {function} onOpenModal - Callback mở modal chi tiết giống chó
 */
const BreedCard = ({ breed, onOpenModal }) => {
  const navigate = useNavigate();
  const { name, description, life, hypoallergenic } = breed.attributes || {};

  const handleNavigateDetail = (e) => {
    e.stopPropagation(); // Ngăn sự kiện click lan truyền lên card
    navigate(`/breed/${breed.id}`);
  };

  return (
    <motion.div
      className="h-100"
      whileHover={{ 
        scale: 1.03,
        y: -5,
        boxShadow: "0 12px 30px rgba(99, 102, 241, 0.15)"
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      layout // Giúp danh sách hoạt động động mượt mà khi sắp xếp
    >
      <div 
        className="card breed-card glass-effect h-100 cursor-pointer"
        onClick={() => onOpenModal(breed)}
        style={{ cursor: 'pointer' }}
      >
        {/* Tiêu đề giống chó */}
        <div className="breed-card-header">
          <h3 className="breed-card-title text-truncate" title={name}>
            {name || 'Không rõ tên'}
          </h3>
          <span className="text-muted small">
            <i className="bi bi-tag-fill me-1 text-primary"></i>
            Giống chó
          </span>
        </div>

        {/* Thân card - Mô tả */}
        <div className="breed-card-body">
          <p className="breed-description">
            {description || 'Không có mô tả cho giống chó này.'}
          </p>

          {/* Dữ liệu số liệu thống kê */}
          <div className="mt-auto pt-3 border-top border-light border-opacity-10">
            <div className="breed-meta-item">
              <i className="bi bi-heart-pulse-fill text-danger"></i>
              <span className="breed-meta-label">Tuổi thọ:</span>
              <span className="fw-semibold">
                {life ? `${life.min} - ${life.max} năm` : 'N/A'}
              </span>
            </div>

            <div className="breed-meta-item mb-3">
              <i className="bi bi-shield-check text-success"></i>
              <span className="breed-meta-label">Hypoallergenic:</span>
              <span className={`badge-hypo ${hypoallergenic ? 'badge-hypo-yes' : 'badge-hypo-no'}`}>
                {hypoallergenic ? 'Có' : 'Không'}
              </span>
            </div>

            {/* Các nút hành động */}
            <div className="d-flex gap-2 mt-3 pt-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal(breed);
                }}
                className="btn btn-outline-primary btn-sm flex-fill rounded-pill fw-medium"
              >
                <i className="bi bi-eye me-1"></i>
                Xem nhanh
              </button>
              <button
                onClick={handleNavigateDetail}
                className="btn btn-primary btn-sm flex-fill rounded-pill fw-medium"
              >
                Chi tiết
                <i className="bi bi-arrow-right-short ms-1"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BreedCard;
