# Phân tích Worldcraft Logistics và phương án portfolio Nam Anh

Ngày khảo sát: 01/12/2026. Trang tham khảo: https://worldcraftlogistics.com/.

## 1. Điều tạo nên phong cách của trang

Worldcraft tạo cảm giác mạnh bằng tỷ lệ: tiêu đề rất lớn, khoảng trống rộng, các phần gần đầy chiều cao màn hình và chuyển cảnh gắn với thao tác cuộn. Màu sắc khá tiết chế. Hình ảnh logistics và cách các lớp nội dung thay nhau xuất hiện tạo phần lớn ấn tượng thị giác.

Ở khu vực đầu trang, ảnh được xử lý thành nhiều lớp: một dải ngang rõ hơn nằm trong tổng thể có phần nền mờ. Chữ lớn đặt chồng lên dải này. Khi cuộn, người xem đi qua các cảnh giới thiệu trước khi đến dịch vụ, thông tin doanh nghiệp và những phần chứng minh năng lực.

Phong cách này phù hợp với portfolio nếu mỗi đoạn cuộn dẫn tới một thông tin có ích: bạn là ai, làm gì, đã đạt kết quả nào và liên hệ thế nào. Phần chữ, nhịp bố cục và chuyển động có thể áp dụng; ảnh container, bản đồ vận tải, lời chứng thực và biểu mẫu đặt dịch vụ không phải nội dung cần đưa vào hồ sơ cá nhân.

## 2. Bố cục trang mẫu và cách chuyển sang portfolio

| Thành phần quan sát trên Worldcraft | Vai trò trong thiết kế | Áp dụng vào portfolio |
| --- | --- | --- |
| Header sáng, điều hướng và nút bo tròn | Giữ lối đi rõ ràng giữa các phần | Logo `na.`, menu các mục hồ sơ, nút Liên hệ |
| Các cảnh hero với chữ lớn và ảnh toàn chiều rộng | Tạo ấn tượng đầu tiên, nhấn thông điệp chính | Tên Nguyễn Hữu Nam Anh, dải xanh đậm và thông điệp SEO |
| Danh sách dịch vụ trên nền xám sáng | Trình bày nhiều năng lực theo hệ thống | Sáu nhóm phạm vi công việc dạng mở rộng |
| Giới thiệu doanh nghiệp và các con số lớn | Cho người đọc điểm tựa về quy mô | Giới thiệu, ảnh chân dung, 8 dự án, 2+ năm, 3 website |
| Những đoạn hình/chữ chuyển lớp khi cuộn | Tạo nhịp và dẫn hướng chú ý | Dải chữ chuyển động nhẹ và bốn thẻ dự án ghim trên desktop |
| Khu vực ngành nghề, khách hàng, phản hồi | Cung cấp bằng chứng và bối cảnh | Kinh nghiệm, kết quả dự án và kỹ năng thực tế |
| Form yêu cầu dịch vụ và footer | Kết thúc bằng hành động liên hệ | Email, điện thoại, tải CV, GitHub |

Thứ tự bản mới: **Hero → Giới thiệu → Phạm vi công việc → Dự án → Quy trình → Kinh nghiệm → Kỹ năng → Cách làm việc → Liên hệ.**

## 3. HTML và tổ chức giao diện của Worldcraft

HTML công khai chứa sẵn nhiều nội dung, liên kết, hình ảnh và biểu mẫu. Các khối sử dụng hệ thống class khá rõ, ví dụ `.intro__inner`, `.dealers__item` và các class có tiền tố `js-` để JavaScript tìm phần tử. Cấu trúc này tách tương đối rõ phần tạo hình và phần điều khiển hành vi.

Trang tải nhiều tệp CSS/JavaScript. Có Bootstrap, jQuery và Owl Carousel trong danh sách tài nguyên; mã liên quan cuộn được đóng gói riêng trong `app.js`, `vendor.js` và `script.js`. Những dấu hiệu này cho biết thành phần phía trình duyệt, không đủ để kết luận toàn bộ backend hoặc CMS của website.

Đối với portfolio, bản mới giữ HTML tĩnh, một `h1` chính, các `section` có tên truy cập được, `dl` cho số liệu và `ol` cho kinh nghiệm. Nội dung dự án và các đầu việc nằm trong HTML, không phải chờ JavaScript gọi API mới xuất hiện.

## 4. Hệ thống CSS

### Màu sắc

Trong các stylesheet của Worldcraft có những nhóm màu như:

| Nhóm | Mã màu tiêu biểu | Cách sử dụng |
| --- | --- | --- |
| Trắng và xám rất nhạt | `#FCFCFD`, `#E4E7EC` | Nền chính, nền từng phần |
| Xám trung tính | `#D0D5DD`, `#667085` | Viền, chữ phụ, nhãn |
| Xám đậm | `#475467`, `#344054`, `#101828` | Nội dung, tiêu đề, vùng tối |
| Xanh thương hiệu | `#006994`, `#0074A3` | Điểm nhấn và nút |

Các màu này tạo nền cho ảnh và typography. Bản portfolio dùng một bảng màu riêng cùng hướng: trắng `#FCFCFD`, xám sáng `#EEF1F4`, chữ `#101828`, xanh `#006994`, xanh đậm `#102432` và xanh nhạt `#90DCE7`.

### Typography và khoảng cách

Font hiển thị chính quan sát được là **Inter**. Tiêu đề lớn, độ dày vừa, khoảng cách chữ hơi âm. Nhiều cỡ chữ và khoảng cách dùng công thức theo viewport. Ví dụ các khối giới thiệu có tiêu đề lớn hơn đáng kể so với nội dung mô tả, giúp người đọc nhận ra thứ bậc ngay khi cuộn tới.

Bản mới dùng `clamp()` để giới hạn cỡ chữ ở cả hai đầu. Font Inter được đặt trong thư mục `assets/fonts`, kèm giấy phép, có subset tiếng Việt. Không cần tải font từ bên thứ ba mỗi lần truy cập.

### Khung trang và nút

Trang mẫu kết hợp vùng toàn chiều rộng với nội dung có lề lớn. Nhiều khu vực sử dụng flex, tỷ lệ cột và chiều cao gần `100vh`; mã cũng có xử lý chiều cao viewport cho thiết bị cảm ứng. Các nút thường dạng viên thuốc, chuyển màu và dịch chuyển nhẹ khi hover.

Bản portfolio dùng Grid cho bố cục chính, khung nội dung tối đa 1.280 px, lề co giãn, nút bo tròn và đường phân cách mảnh. Các đoạn dài được đặt trong cột có chiều rộng vừa đọc, không kéo toàn màn hình.

## 5. Chuyển động thực sự được tạo bằng gì?

Phần chuyển cảnh phức tạp của Worldcraft không chỉ là CSS hover. Mã công khai cho thấy các thành phần sau:

| Thành phần | Dấu hiệu trong mã | Vai trò |
| --- | --- | --- |
| GSAP / ScrollTrigger | `pin`, `scrub`, các timeline và phép biến đổi | Ghim phần nội dung, nối tiến độ animation với vị trí cuộn |
| smooth-scrollbar | Scroll wrapper và `scrollerProxy` | Tạo cuộn có quán tính và đồng bộ ScrollTrigger với vùng cuộn tùy biến |
| CSS transforms | Dịch chuyển, thay đổi tỷ lệ, lớp hiển thị | Thực hiện chuyển động của chữ và hình |
| Owl Carousel | Khởi tạo carousel trong script | Điều khiển một số dải nội dung dạng trượt |
| SplitText | Có trong gói thư viện | Khả năng tách chữ; việc được đóng gói không chứng minh mọi tiêu đề đều dùng hiệu ứng này |

`pin` làm một phần đứng yên trong một đoạn cuộn. `scrub` gắn tiến độ chuyển động với vị trí cuộn; cuộn ngược có thể đưa animation về trạng thái trước đó. Một số timeline có khoảng cuộn dài, nên người xem cảm thấy đang đi qua các cảnh thay vì đọc các khối nối tiếp thông thường.

Trong lần khảo sát trình duyệt, nội dung thay đổi vị trí trong khi `window.scrollY` vẫn bằng 0. Điều này phù hợp với phần scroll wrapper tìm thấy trong mã. Cách này đòi hỏi xử lý thêm cho liên kết neo, ghim khối và thay đổi kích thước màn hình.

## 6. Những hiệu ứng đã triển khai cho Nam Anh

| Hiệu ứng | Cách triển khai trong bản mới | Hành vi |
| --- | --- | --- |
| Chữ hero xuất hiện | CSS animation | Dịch lên nhẹ và tăng độ rõ khi tải |
| Chi tiết hero và dải chữ | JavaScript + `requestAnimationFrame` | Biến đổi nhẹ theo cuộn, chỉ bật trên màn hình đủ rộng |
| Nội dung hiện khi cuộn tới | `IntersectionObserver` | Xuất hiện một lần; phần đã đọc vẫn hiện |
| Dự án xếp lớp | CSS `position: sticky` | Bật khi màn hình từ 1.000 px, cao từ 720 px và cho phép chuyển động |
| Nhóm đầu việc mở rộng | HTML `details/summary` | Mở nội dung chi tiết, dùng được bằng bàn phím |
| Quy trình bốn bước | JavaScript điều khiển tab | Tự chuyển khi đang trong vùng nhìn; dừng khi đọc bằng chuột/bàn phím, khi tab trình duyệt bị ẩn hoặc khi tắt chuyển động |
| Hover nút và liên kết | CSS transition | Đổi màu, hiện gạch chân hoặc dịch nhẹ; chỉ áp dụng cho thiết bị có hover |
| Giảm chuyển động | `prefers-reduced-motion` và nút ở footer | Tắt animation, tự chuyển và cách xếp lớp dự án |

Bản mới sử dụng cuộn gốc của trình duyệt. Không cần GSAP, jQuery hoặc hệ thống build. Đây là cách tái tạo các đặc điểm phù hợp của trang mẫu trong một portfolio HTML/CSS/JS nhỏ; chuyển cảnh không được cam kết giống từng pixel hoặc từng timeline của Worldcraft.

## 7. Thiết kế cho mobile và khả năng truy cập

- Menu thu gọn ở màn hình từ 900 px trở xuống. Có trạng thái `aria-expanded`, đóng khi chọn liên kết hoặc nhấn Escape.
- Màn hình nhỏ chuyển các vùng chính về một cột; dự án không chồng lên nhau.
- Ở mobile, số liệu dự án hiển thị hai cột, công cụ tự xuống dòng và email được phép ngắt khi thiếu chiều rộng.
- Font, khoảng cách và cỡ nút có quy tắc riêng tại 1.100, 900, 600 và 360 px.
- Nội dung giữ thứ tự đọc trong HTML. Các nút có trạng thái focus, ảnh chân dung có alt và có liên kết bỏ qua điều hướng.
- Có phương án khi tắt JavaScript: menu hiện như liên kết thường, các bước quy trình hiện đầy đủ, nội dung không bị hiệu ứng reveal che đi.
- Chuyển động có thể tắt bằng nút ở footer; lựa chọn được nhớ trên trình duyệt. Thiết lập giảm chuyển động của hệ điều hành được ưu tiên.

Các quy tắc responsive đã được viết trong CSS. Việc có media query không thay thế việc kiểm tra hình ảnh và thao tác trên thiết bị thật.

## 8. Nội dung và số liệu được giữ lại

Đã đối chiếu với `index(3).html`: sáu nhóm phạm vi công việc, sáu nhóm kỹ năng, hai công việc trong timeline, bốn bảng số liệu dự án và các kết quả theo hồ sơ đều được giữ lại. Dự án không có ảnh và timeline không có học vấn, theo yêu cầu trước đó.

Traffic Semrush được ghi là **ước tính**. Không tự đổi lượt nhấp GSC thành số phiên GA4. Không thêm nhãn “ba tháng mới nhất” vào số liệu khi chưa có ngày bắt đầu/kết thúc rõ ràng trong HTML mới nhất. Việc đối chiếu ở đây xác nhận nội dung được chuyển chính xác từ file bạn gửi, không phải xác minh độc lập tài khoản GSC hoặc Semrush.

## 9. Phạm vi đã kiểm tra

Đã kiểm tra cú pháp JavaScript; ID, liên kết neo và tham chiếu ARIA; các đường dẫn CSS/JS/ảnh/font/CV; số lượng nhóm nội dung và tính nguyên vẹn của số liệu so với file nguồn.

Trang Worldcraft đã được khảo sát trực tiếp và đọc các tài nguyên frontend công khai. Bản portfolio mới **chưa hoàn tất kiểm tra hiển thị và thao tác trong trình duyệt**, do bước duyệt thao tác trình duyệt bị chặn bởi hạn mức hệ thống. Chưa có kết quả Lighthouse hay kiểm thử trên điện thoại thật. Chưa cập nhật repository hoặc website đang hoạt động.

## 10. Nguồn khảo sát

- Trang và nội dung công khai: https://worldcraftlogistics.com/
- CSS chính: https://worldcraftlogistics.com/css/style.css
- CSS bổ sung: https://worldcraftlogistics.com/css/style-2.css
- CSS điều hướng: https://worldcraftlogistics.com/css/header-style.css
- Điều khiển chuyển động: https://worldcraftlogistics.com/js/gsapjs/script.js
- Ứng dụng cuộn: https://worldcraftlogistics.com/js/gsapjs/app.js
- Gói thư viện: https://worldcraftlogistics.com/js/gsapjs/vendor.js
- Tài liệu nội dung của bạn: `index(3).html`, `style(2).css`, `main(1).js` và bản HTML Worldcraft đính kèm.

Các tài nguyên của Worldcraft chỉ dùng để phân tích. Gói bàn giao không chứa mã thư viện, ảnh logistics hoặc nội dung thương hiệu sao chép từ trang đó.
