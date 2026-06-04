import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm, setSortType } from '../features/breeds/breedSlice';
import { selectSearchTerm, selectSortType, selectFilteredBreeds } from '../features/breeds/breedSelectors';

/**
 * Component SearchBar cho phép người dùng tìm kiếm và sắp xếp các giống chó.
 */
const SearchBar = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector(selectSearchTerm);
  const sortType = useSelector(selectSortType);
  const filteredBreeds = useSelector(selectFilteredBreeds);

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const handleSortChange = (e) => {
    dispatch(setSortType(e.target.value));
  };

  const handleClearSearch = () => {
    dispatch(setSearchTerm(''));
  };

  return (
    <div className="search-container glass-effect shadow-sm">
      <div className="row g-3 align-items-center">
        {/* Ô Tìm Kiếm */}
        <div className="col-12 col-md-7 col-lg-8 position-relative">
          <span className="position-absolute start-3 top-50 translate-middle-y ms-3 text-muted">
            <i className="bi bi-search"></i>
          </span>
          <input
            type="text"
            className="form-control form-control-custom w-100 ps-5 pe-5"
            placeholder="Tìm kiếm giống chó theo tên hoặc đặc điểm..."
            value={searchTerm}
            onChange={handleSearchChange}
            aria-label="Search breeds"
          />
          {searchTerm && (
            <button
              onClick={handleClearSearch}
              className="btn btn-link position-absolute end-0 top-50 translate-middle-y me-2 text-muted text-decoration-none"
              style={{ padding: '0.25rem 0.5rem' }}
              title="Xóa tìm kiếm"
            >
              <i className="bi bi-x-circle-fill"></i>
            </button>
          )}
        </div>

        {/* Bộ Sắp Xếp */}
        <div className="col-12 col-md-5 col-lg-4">
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted text-nowrap d-none d-sm-inline font-semibold">Sắp xếp:</span>
            <div className="position-relative w-100">
              <span className="position-absolute start-3 top-50 translate-middle-y ms-3 text-muted">
                <i className="bi bi-sort-alpha-down"></i>
              </span>
              <select
                className="form-select form-select-custom w-100 ps-5"
                value={sortType}
                onChange={handleSortChange}
                aria-label="Sort breeds"
              >
                <option value="A-Z">Tên: A-Z</option>
                <option value="Z-A">Tên: Z-A</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Hiển thị số lượng kết quả */}
      <div className="mt-3 text-muted small d-flex justify-content-between align-items-center">
        <div>
          Tìm thấy <span className="fw-semibold text-primary">{filteredBreeds.length}</span> giống chó
        </div>
        {searchTerm && (
          <div>
            Đang lọc theo từ khóa: <span className="fst-italic text-secondary">"{searchTerm}"</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
