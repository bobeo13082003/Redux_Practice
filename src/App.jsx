import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';

// Selectors & Actions
import { selectThemeMode, selectToastMessage } from './features/breeds/breedSelectors';
import { clearToast } from './features/breeds/breedSlice';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import BreedDetails from './pages/BreedDetails';

// Import CSS
import './styles/custom.css';

/**
 * Component gốc của ứng dụng Dog Breeds Explorer.
 * Quản lý định tuyến chính, chế độ Dark Mode và Toast Notifications.
 */
function App() {
  const dispatch = useDispatch();
  const themeMode = useSelector(selectThemeMode);
  const toastMessage = useSelector(selectToastMessage);

  // Đồng bộ themeMode (light/dark) lên phần tử root HTML
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  // Tự động tắt Toast thông báo sau 5 giây
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        dispatch(clearToast());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage, dispatch]);

  // Icon tương ứng với loại Toast
  const getToastIcon = (type) => {
    switch (type) {
      case 'success':
        return <i className="bi bi-check-circle-fill fs-5"></i>;
      case 'warning':
        return <i className="bi bi-exclamation-triangle-fill fs-5"></i>;
      case 'danger':
        return <i className="bi bi-x-circle-fill fs-5"></i>;
      case 'info':
      default:
        return <i className="bi bi-info-circle-fill fs-5"></i>;
    }
  };

  return (
    <div className="app-container d-flex flex-column min-vh-100">
      
      {/* 1. Header Navigation */}
      <Navbar />

      {/* 2. Main Content Routing Area */}
      <main className="flex-grow-1 container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/breed/:id" element={<BreedDetails />} />
          {/* Fallback điều hướng về trang chủ */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* 3. Toast Notifications (Floating alert) */}
      <AnimatePresence>
        {toastMessage && (
          <div className="toast-container-custom">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className={`toast-custom glass-effect bg-${
                toastMessage.type === 'warning'
                  ? 'warning text-dark'
                  : toastMessage.type === 'danger'
                  ? 'danger'
                  : toastMessage.type
              }`}
              style={{
                color: toastMessage.type === 'warning' ? '#0f172a' : 'white',
                borderLeft: `5px solid ${
                  toastMessage.type === 'success'
                    ? '#10b981'
                    : toastMessage.type === 'warning'
                    ? '#d97706'
                    : toastMessage.type === 'danger'
                    ? '#ef4444'
                    : '#06b6d4'
                }`
              }}
            >
              <div className="d-flex align-items-center gap-2">
                {getToastIcon(toastMessage.type)}
                <span className="fw-medium small">{toastMessage.text}</span>
              </div>
              <button
                type="button"
                onClick={() => dispatch(clearToast())}
                className={`btn-close ${toastMessage.type === 'warning' ? '' : 'btn-close-white'}`}
                aria-label="Close"
                style={{ padding: '0.25rem' }}
              ></button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Footer */}
      <footer className="py-4 text-center mt-auto border-top border-light border-opacity-10 glass-effect">
        <div className="container">
          <p className="text-muted mb-0 small">
            &copy; {new Date().getFullYear()} Dog Breeds Explorer. Được phát triển bởi Senior Frontend Engineer.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
