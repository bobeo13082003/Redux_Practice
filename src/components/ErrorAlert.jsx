import React from 'react';

/**
 * Component hiển thị thông báo lỗi đẹp mắt với Bootstrap 5 Alerts.
 * @param {string} message - Nội dung thông báo lỗi
 * @param {function} onRetry - Hàm thực thi lại hành động tải dữ liệu
 */
const ErrorAlert = ({ message, onRetry }) => {
  return (
    <div className="card glass-effect border-danger-subtle my-4 p-4 text-center">
      <div className="card-body">
        <div className="text-danger mb-3">
          <i className="bi bi-exclamation-triangle-fill" style={{ fontSize: '3rem' }}></i>
        </div>
        <h4 className="fw-semibold text-danger mb-2">Đã xảy ra lỗi</h4>
        <p className="text-muted mb-4 fs-5 mx-auto" style={{ maxWidth: '500px' }}>
          {message || 'Không thể kết nối đến máy chủ hoặc tải dữ liệu.'}
        </p>
        {onRetry && (
          <button 
            onClick={onRetry} 
            className="btn btn-primary px-4 py-2 rounded-pill fw-semibold shadow-sm"
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Thử lại
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorAlert;
