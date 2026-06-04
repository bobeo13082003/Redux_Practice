import React from 'react';

/**
 * Banner cảnh báo khi ứng dụng hoạt động ở chế độ offline và tải dữ liệu từ cache.
 * @param {string} lastUpdatedTime - Thời gian cập nhật cuối cùng (được định dạng chuỗi)
 */
const OfflineBanner = ({ lastUpdatedTime }) => {
  return (
    <div className="offline-banner-container glass-effect p-3 mb-4 d-flex align-items-center justify-content-between alert-warning">
      <div className="d-flex align-items-center gap-3">
        <div className="text-warning-emphasis">
          <i className="bi bi-cloud-slash-fill fs-3"></i>
        </div>
        <div>
          <h6 className="mb-0 fw-semibold text-warning-emphasis">Không có kết nối Internet</h6>
          <small className="text-muted">
            Đang hiển thị dữ liệu được lưu trong bộ nhớ cache do không có kết nối Internet.
            {lastUpdatedTime && ` (Bản cập nhật cuối: ${lastUpdatedTime})`}
          </small>
        </div>
      </div>
      <div className="d-none d-md-block">
        <span className="badge bg-warning text-dark rounded-pill fw-semibold">
          Offline Mode
        </span>
      </div>
    </div>
  );
};

export default OfflineBanner;
