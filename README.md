# Giáo án bơi

Trang tạo giáo án bơi cho một người, HTML, CSS và JS thuần, không cần cài đặt hay build.

- `engine.js`: bộ tính giáo án, không đụng giao diện.
- `index.html`, `style.css`, `app.js`: giao diện. `water.js`: làm mặt nước trong ảnh gợn nhẹ (WebGL).
- Bốn ảnh `.webp` (bục xuất phát, lướt nước, bấm giờ, mặt nước) do AI tạo, không phải người thật.
- Chạy thử: `python3 -m http.server` rồi mở http://localhost:8000
- Kiểm thử bộ tính: `node --test`

Hồ sơ và nhật ký chỉ nằm trong `localStorage` của trình duyệt. Đừng đưa tệp sao lưu `.json` vào repo.
