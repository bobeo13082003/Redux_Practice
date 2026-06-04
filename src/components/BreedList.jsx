import React from 'react';
import { motion } from 'framer-motion';
import BreedCard from './BreedCard';
import SkeletonCard from './SkeletonCard';

// Cấu hình variants cho Stagger animation
const listContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04, // Khoảng thời gian trễ giữa mỗi phần tử con
    },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, y: 25 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15
    }
  },
};

/**
 * Component hiển thị danh sách các giống chó.
 * Hỗ trợ trạng thái Skeleton Loading và thiết kế lưới responsive Bootstrap.
 * 
 * @param {Array} breeds - Mảng danh sách giống chó trang hiện tại
 * @param {boolean} isLoading - Trạng thái đang tải dữ liệu
 * @param {function} onOpenModal - Callback khi click mở modal chi tiết giống chó
 */
const BreedList = ({ breeds, isLoading, onOpenModal }) => {
  // Trạng thái Skeleton Loading
  if (isLoading) {
    return (
      <div className="row g-4">
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index} className="col-12 col-md-6 col-lg-3">
            <SkeletonCard />
          </div>
        ))}
      </div>
    );
  }

  // Danh sách rỗng sau khi lọc
  if (breeds.length === 0) {
    return (
      <div className="card glass-effect my-4 p-5 text-center">
        <div className="text-muted mb-3">
          <i className="bi bi-search-heart fs-1"></i>
        </div>
        <h4 className="fw-semibold">Không tìm thấy kết quả</h4>
        <p className="text-muted mb-0">
          Không tìm thấy giống chó nào khớp với từ khóa tìm kiếm của bạn.
        </p>
      </div>
    );
  }

  return (
    <motion.div 
      className="row g-4"
      variants={listContainerVariants}
      initial="hidden"
      animate="show"
    >
      {breeds.map((breed) => (
        <motion.div 
          key={breed.id} 
          className="col-12 col-md-6 col-lg-3"
          variants={listItemVariants}
        >
          <BreedCard 
            breed={breed} 
            onOpenModal={onOpenModal} 
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default BreedList;
