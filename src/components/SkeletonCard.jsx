import React from 'react';

/**
 * Component hiển thị bộ xương tải (Skeleton Loader) cho thẻ giống chó
 */
const SkeletonCard = () => {
  return (
    <div className="skeleton-card glass-effect d-flex flex-column h-100">
      <div className="shimmer"></div>
      
      {/* Header Skeleton */}
      <div className="breed-card-header">
        <div className="skeleton-text" style={{ width: '70%', height: '1.5rem', marginBottom: '0.5rem' }}></div>
        <div className="skeleton-text" style={{ width: '40%', height: '0.9rem' }}></div>
      </div>
      
      {/* Body Skeleton */}
      <div className="breed-card-body d-flex flex-column justify-content-between">
        <div>
          <div className="skeleton-text" style={{ width: '100%' }}></div>
          <div className="skeleton-text" style={{ width: '90%' }}></div>
          <div className="skeleton-text" style={{ width: '80%' }}></div>
        </div>
        
        {/* Meta details Skeleton */}
        <div className="mt-4 pt-3 border-top border-light border-opacity-10">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div className="skeleton-text" style={{ width: '50%', height: '0.8rem', margin: 0 }}></div>
            <div className="skeleton-text" style={{ width: '25%', height: '0.8rem', margin: 0 }}></div>
          </div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="skeleton-text" style={{ width: '45%', height: '0.8rem', margin: 0 }}></div>
            <div className="skeleton-text" style={{ width: '30%', height: '0.8rem', margin: 0 }}></div>
          </div>
          
          {/* Badge Skeleton */}
          <div className="skeleton-text" style={{ width: '35%', height: '1.8rem', borderRadius: '20px', margin: 0 }}></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
