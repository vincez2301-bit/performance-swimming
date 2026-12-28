# Giáo án bơi

Trang tạo giáo án bơi cho một người, HTML, CSS và JS thuần, không cần cài đặt hay build.

- `engine.js`: bộ tính giáo án, không đụng giao diện.
- `index.html`, `style.css`, `app.js`: giao diện. `water.js`: làm mặt nước trong ảnh gợn nhẹ (WebGL).
- `ve.js`: hồ bơi nhìn từ trên, người bơi vẽ bằng canvas theo kỹ thuật từng kiểu.
- Ảnh người, đồng hồ và mặt nước (`.webp`) do AI tạo, không phải người thật.
- Chạy thử: `python3 -m http.server` rồi mở http://localhost:8000
- Kiểm thử bộ tính: `node --test`

Hồ sơ và nhật ký chỉ nằm trong `localStorage` của trình duyệt. Đừng đưa tệp sao lưu `.json` vào repo.
