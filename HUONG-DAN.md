# Portfolio Nguyễn Hữu Nam Anh — bản thiết kế mới

Bản HTML/CSS/JavaScript tĩnh lấy cảm hứng từ typography, nhịp bố cục và chuyển động của Worldcraft Logistics. Nội dung được chuyển từ HTML portfolio bạn gửi.

## Các tệp trong gói

| Tệp | Công dụng |
| --- | --- |
| `index.html` | Toàn bộ nội dung, dự án, kinh nghiệm, liên hệ |
| `style.css` | Màu sắc, font, bố cục, responsive, hover và animation |
| `main.js` | Menu mobile, reveal khi cuộn, tab quy trình, điều khiển chuyển động và liên hệ nhanh |
| `assets/nam-anh-portrait.png` | Ảnh chân dung |
| `assets/cv-nguyen-huu-nam-anh.pdf` | CV cho nút tải xuống |
| `assets/favicon.svg` | Biểu tượng tab trình duyệt |
| `assets/fonts/` | Font Inter, subset tiếng Việt/Latin và giấy phép |
| `PHAN-TICH-THIET-KE.md` | Phân tích trang tham khảo và các quyết định thiết kế |

## Xem bản mới

1. Giải nén toàn bộ gói vào cùng một thư mục.
2. Mở `index.html` bằng Chrome, Edge hoặc Firefox. Giữ nguyên vị trí của `style.css`, `main.js` và thư mục `assets`.
3. Thử menu, các nhóm phạm vi công việc, tab quy trình, tải CV và nút liên hệ. Liên hệ nhanh mở ứng dụng email, không gửi tin nhắn qua một server riêng.
4. Có thể dùng nút **Tắt chuyển động** ở cuối trang. Nếu hệ điều hành đang bật giảm chuyển động, hiệu ứng tự động được tắt.

## Thay giao diện trên GitHub Pages

1. Sao lưu các tệp hiện tại trong repository `anhnamseo/anhnamseo.github.io` trước khi thay.
2. Đưa `index.html`, `style.css` và `main.js` của bản mới vào thư mục gốc repository. Tên phải đúng như trên, không giữ hậu tố `(1)`, `(2)` hoặc `(3)`.
3. Đưa thư mục `assets` vào cùng cấp với `index.html`. Nếu đã có `assets`, bổ sung/cập nhật các tệp trùng tên và thư mục `fonts`; không cần xóa các tài nguyên khác của bạn.
4. Commit thay đổi. Gói này không cần npm, Vite, backend hoặc cấu hình tên miền mới.
5. Sau khi lần triển khai GitHub Pages hoàn tất thành công, truy cập https://anhnamseo.github.io/ và tải lại trang. Nếu còn thấy CSS cũ, dùng Ctrl + F5 trên Windows.

Không upload riêng tệp ZIP và kỳ vọng GitHub tự giải nén. Cần đưa các tệp bên trong lên repository. Không đặt cả thư mục `portfolio-nam-anh-worldcraft` thành một thư mục con nếu muốn trang chủ chạy tại tên miền gốc.

Nếu Pages trước đây đã chạy từ nhánh `main` và thư mục gốc, có thể giữ cấu hình đang dùng. Nếu repository đang dùng workflow tùy chỉnh, giữ quy trình triển khai hiện có và đưa các tệp vào đúng nguồn mà workflow lấy.

Tài liệu cấu hình nguồn xuất bản: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Chỉnh sửa nội dung

- Thông tin cá nhân: tìm `hero-title`, `gioi-thieu` và `lien-he` trong HTML.
- Đầu việc: tìm `work-item`; mỗi nhóm là một cặp `details/summary`.
- Dự án: tìm `project-card`. Các chỉ số nằm trong `dl.metrics`; kết quả theo CV nằm trong `p.cv-result`.
- Kinh nghiệm: tìm `kinh-nghiem`. Kỹ năng: tìm `ky-nang`.
- Màu sắc và lề trang: sửa các biến ở khối `:root` đầu `style.css`.
- Tốc độ tự chuyển quy trình: sửa `const duration = 6500` trong `main.js`; đơn vị mili giây.
- Đổi CV hoặc ảnh: thay tệp tương ứng trong `assets`, giữ đúng tên hoặc cập nhật mọi đường dẫn trong HTML.

Không ghép CSS mới vào cuối CSS cũ hoặc dán JavaScript mới bên dưới toàn bộ JavaScript cũ. Ba tệp trong gói được thiết kế để sử dụng cùng nhau, nên thay nguyên các tệp tương ứng.

## Tình trạng kiểm tra

Đã kiểm tra cú pháp JavaScript, đường dẫn tài nguyên, liên kết neo/ARIA và đối chiếu nội dung với HTML bạn gửi. Chưa hoàn tất kiểm tra hiển thị trong trình duyệt do hạn mức công cụ duyệt thao tác.

Trước khi thay bản đang chạy, nên xem ở desktop và chiều rộng 320, 360, 390, 768 px; kiểm tra menu không tràn, email không đẩy trang ngang, các thẻ dự án đọc đủ nội dung và nút tải CV mở đúng tệp. Các kích thước này là danh sách cần kiểm tra, không phải kết quả đã kiểm chứng.

Bản này chưa được đẩy lên GitHub. Các tệp gốc bạn gửi vẫn được giữ nguyên.
