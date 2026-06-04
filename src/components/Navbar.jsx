import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toggleThemeMode } from '../features/breeds/breedSlice';
import { selectThemeMode, selectIsOffline } from '../features/breeds/breedSelectors';

/**
 * Component thanh điều hướng chính của ứng dụng
 */
const Navbar = () => {
  const dispatch = useDispatch();
  const themeMode = useSelector(selectThemeMode);
  const isOffline = useSelector(selectIsOffline);

  const handleToggleTheme = () => {
    dispatch(toggleThemeMode());
  };

  return (
    <nav className="navbar custom-navbar mb-4 py-3 shadow-sm">
      <div className="container d-flex align-items-center justify-content-between">
        
        {/* Logo và Tên Ứng dụng */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2 m-0 text-decoration-none">
          <i className="bi bi-dog-fill text-primary" style={{ fontSize: '2rem' }}></i>
          <span className="brand-text fs-4 text-gradient">Dog Breeds Explorer</span>
        </Link>

        {/* Cụm chức năng phải: Status Badge + Theme Toggle */}
        <div className="d-flex align-items-center gap-3">
          
          {/* Badge Online/Offline */}
          <div>
            {!isOffline ? (
              <span className="badge bg-success bg-opacity-10 text-success border border-success-subtle rounded-pill py-2 px-3 fw-semibold d-flex align-items-center gap-1.5">
                <span className="spinner-grow spinner-grow-sm text-success me-1" style={{ width: '8px', height: '8px' }} role="status"></span>
                <i className="bi bi-wifi me-1"></i>
                Trực tuyến
              </span>
            ) : (
              <span className="badge bg-danger bg-opacity-10 text-danger border border-danger-subtle rounded-pill py-2 px-3 fw-semibold d-flex align-items-center gap-1.5 animate-pulse">
                <i className="bi bi-wifi-off me-1"></i>
                Ngoại tuyến
              </span>
            )}
          </div>

          {/* Nút Toggle Light/Dark Mode */}
          <button
            onClick={handleToggleTheme}
            className="theme-toggle-btn"
            title={themeMode === 'light' ? 'Chuyển sang chế độ Tối' : 'Chuyển sang chế độ Sáng'}
            aria-label="Toggle Dark Mode"
          >
            {themeMode === 'light' ? (
              <i className="bi bi-moon-stars-fill fs-5 text-primary"></i>
            ) : (
              <i className="bi bi-sun-fill fs-5 text-warning"></i>
            )}
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
