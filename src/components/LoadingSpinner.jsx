import React from 'react';

/**
 * Component LoadingSpinner hiển thị vòng quay tải dữ liệu
 * @param {string} message - Thông báo tải dữ liệu tùy chọn
 */
const LoadingSpinner = ({ message = 'Đang tải dữ liệu...' }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 my-5">
      <div 
        className="spinner-border text-primary" 
        role="status" 
        style={{ width: '3rem', height: '3rem', borderWidth: '0.25em' }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>
      {message && (
        <p className="mt-3 text-muted fw-medium fs-5 text-center animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
