import React from 'react';

/**
 * Component phân trang cho danh sách giống chó
 * @param {number} currentPage - Trang hiện tại
 * @param {number} totalPages - Tổng số trang
 * @param {function} onPageChange - Callback đổi trang
 */
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  // Tạo mảng số trang hiển thị
  const pageNumbers = [];
  
  // Xác định khoảng trang hiển thị (tối đa 5 trang xung quanh trang hiện tại)
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, currentPage + 2);

  if (currentPage <= 3) {
    endPage = Math.min(totalPages, 5);
  }
  if (currentPage > totalPages - 3) {
    startPage = Math.max(1, totalPages - 4);
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav className="d-flex justify-content-center mt-5 mb-4" aria-label="Breed navigation">
      <div className="d-flex align-items-center gap-2">
        {/* Nút lùi về trang đầu */}
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="custom-pagination-btn"
          aria-label="First page"
          title="Trang đầu"
        >
          <i className="bi bi-chevron-double-left"></i>
        </button>

        {/* Nút lùi 1 trang */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="custom-pagination-btn px-3"
          aria-label="Previous page"
          title="Trang trước"
        >
          <i className="bi bi-chevron-left me-1"></i>
          <span className="d-none d-md-inline">Trước</span>
        </button>

        {/* Hiển thị số trang */}
        {startPage > 1 && (
          <>
            <button onClick={() => onPageChange(1)} className="custom-pagination-btn">1</button>
            {startPage > 2 && <span className="text-muted px-1">...</span>}
          </>
        )}

        {pageNumbers.map((number) => (
          <button
            key={number}
            onClick={() => onPageChange(number)}
            className={`custom-pagination-btn ${currentPage === number ? 'pagination-active' : ''}`}
            style={{ width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
          >
            {number}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="text-muted px-1">...</span>}
            <button onClick={() => onPageChange(totalPages)} className="custom-pagination-btn">{totalPages}</button>
          </>
        )}

        {/* Nút tiến 1 trang */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="custom-pagination-btn px-3"
          aria-label="Next page"
          title="Trang sau"
        >
          <span className="d-none d-md-inline me-1">Sau</span>
          <i className="bi bi-chevron-right"></i>
        </button>

        {/* Nút tiến tới trang cuối */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="custom-pagination-btn"
          aria-label="Last page"
          title="Trang cuối"
        >
          <i className="bi bi-chevron-double-right"></i>
        </button>
      </div>
    </nav>
  );
};

export default Pagination;
