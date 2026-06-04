# Dog Breeds Explorer 🐶

Ứng dụng React hoàn chỉnh, sẵn sàng cho production cho phép duyệt, tìm kiếm, sắp xếp và xem thông tin chi tiết của các giống chó sử dụng Dog API. Ứng dụng tích hợp đầy đủ các công nghệ frontend hiện đại, hỗ trợ lưu trữ bộ nhớ đệm ngoại tuyến (Offline cache) và tối ưu giao diện Responsive và Dark Mode.

## 🚀 Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) + [Redux Thunk](https://redux.js.org/usage/writing-logic-thunks)
- **Routing**: [React Router DOM v6](https://reactrouter.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **UI Framework**: [Bootstrap 5](https://getbootstrap.com/)
- **Icons**: [Bootstrap Icons](https://icons.getbootstrap.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

---

## ⚙️ Các Chức Năng Chính

1. **Hiển thị danh sách & chi tiết giống chó**:
   - Tuổi thọ, tình trạng kích ứng (Hypoallergenic), chỉ số cân nặng đực/cái.
2. **Tìm kiếm & Sắp xếp**:
   - Tìm kiếm thời gian thực theo tên giống chó hoặc mô tả.
   - Sắp xếp tên từ A-Z hoặc Z-A.
3. **Phân trang (Client-side Pagination)**:
   - Hiển thị 12 giống chó trên mỗi trang với thanh điều hướng trang chuyên nghiệp.
4. **Hỗ trợ Chế độ Ngoại tuyến (Offline Support)**:
   - Tự động phát hiện trạng thái mạng qua hook `useOnlineStatus`.
   - Lưu cache danh sách giống chó và timestamp vào LocalStorage.
   - Khi mất mạng: Đọc dữ liệu từ cache và hiển thị banner thông báo. Nếu không có cache, thông báo yêu cầu kết nối mạng.
5. **Giao diện Responsive cao cấp**:
   - Mobile: 1 cột | Tablet: 2 cột | Desktop: 4 cột sử dụng Bootstrap Grid.
   - Thiết kế Glassmorphism mịn màng cùng chuyển đổi Dark Mode thời thượng.
6. **Hiệu ứng Chuyển động (Animations)**:
   - Staggered animation khi danh sách hiện lên.
   - Hover scale chuyển động mượt trên mỗi card.
   - Cửa sổ Modal chi tiết đóng/mở dạng Fade + Slide.
7. **Thông báo Toast**:
   - Hiển thị phản hồi khi cập nhật API thành công, tải từ cache offline, hoặc lỗi kết nối.

---

## 📂 Cấu Trúc Thư Mục Dự Án

```
src/
├── app/
│   └── store.js             # Cấu hình Redux Toolkit Store
├── components/
│   ├── Navbar.jsx           # Logo, Badge Online/Offline, Dark Mode Switch
│   ├── SearchBar.jsx        # Thanh tìm kiếm & dropdown Sắp xếp
│   ├── BreedCard.jsx        # Thẻ thông tin rút gọn của giống chó
│   ├── BreedList.jsx        # Lưới render danh sách giống chó / skeleton
│   ├── BreedDetailsModal.jsx # Cửa sổ modal hiển thị đầy đủ thông số
│   ├── LoadingSpinner.jsx   # Vòng quay loading Bootstrap
│   ├── ErrorAlert.jsx       # Alert Bootstrap báo lỗi kèm nút retry
│   ├── OfflineBanner.jsx    # Banner thông báo khi mất kết nối
│   ├── Pagination.jsx       # Hệ thống phân trang (12 items/page)
│   └── SkeletonCard.jsx     # Thẻ giả lập shimmer loading
├── features/
│   └── breeds/
│       ├── breedSlice.js    # Quản lý Redux state & reducers
│       ├── breedThunk.js    # Redux Thunks gọi API hoặc nạp cache offline
│       └── breedSelectors.js# Các Selectors tối ưu hóa việc lấy dữ liệu
├── hooks/
│   └── useOnlineStatus.js   # Hook lắng nghe trạng thái kết nối mạng
├── pages/
│   ├── Home.jsx             # Trang chủ chứa bộ lọc & danh sách
│   └── BreedDetails.jsx     # Trang chi tiết cún (phục vụ URL Deep link)
├── services/
│   └── dogApi.js            # Axios Instance gọi API
├── styles/
│   └── custom.css           # CSS tùy chỉnh giao diện & Dark/Light variables
├── App.jsx                  # Cấu hình Router, Toast container & Theme Sync
└── main.jsx                 # Điểm khởi chạy chính ứng dụng
```

---

## 🛠️ Hướng Dẫn Chạy Dự Án

Lần lượt thực hiện các bước sau tại terminal ở thư mục dự án:

### 1. Cài đặt các gói phụ thuộc (Dependencies)
```bash
npm install
```

### 2. Chạy ứng dụng ở môi trường phát triển (Development)
```bash
npm run dev
```
Sau đó mở trình duyệt theo đường dẫn mặc định hiển thị trên terminal (thường là `http://localhost:5173`).

### 3. Build dự án để phân phối (Production Build)
Để đóng gói sản phẩm và kiểm tra lỗi trước khi đưa lên máy chủ production:
```bash
npm run build
```
Để xem trước bản build:
```bash
npm run preview
```
