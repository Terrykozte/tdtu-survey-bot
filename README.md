# 🤖 TDTU Survey Assistant (Auto-Bot)

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/Terrykozte/tdtu-survey-bot)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Platform](https://img.shields.io/badge/platform-Chrome%20|%20Edge%20|%20Brave-lightgrey.svg)](#)

**TDTU Survey Assistant** là một Chrome Extension mạnh mẽ được thiết kế để tối ưu hóa và đẩy nhanh quá trình đánh giá khảo sát giảng viên dành cho sinh viên Đại học Tôn Đức Thắng. Công cụ giúp loại bỏ các thao tác lặp đi lặp lại một cách thông minh, giúp bạn hoàn thành khảo sát trong vài giây thay vì vài phút.

---

## 📢 Lưu ý quan trọng (Disclaimer)

Đây là công cụ **hỗ trợ thao tác (Semi-Automated)**, không phải là bot tự động nộp bài hoàn toàn.
- **Chỉ tự động Tick:** Công cụ chỉ giúp bạn chọn nhanh các mức đánh giá (radio buttons) dựa trên cấu hình của bạn.
- **Không tự điền ý kiến:** Hai mục góp ý/ý kiến mở rộng bạn vẫn cần tự điền để đảm bảo tính cá nhân hóa.
- **Review & Submit:** Sau khi bot điền xong, bạn cần **kiểm tra lại** và tự tay nhấn nút **"Tiếp tục"** hoặc **"Gửi"**. Điều này giúp bạn kiểm soát được nội dung đánh giá và tránh các sai sót không đáng có.

---

## ✨ Tính năng nổi bật

- 🔍 **Quét thông minh:** Tự động nhận diện danh sách các môn học còn đang ở trạng thái "Chưa đánh giá".
- ⚡ **Đánh giá hàng loạt:** Thiết lập mức đánh giá chung (1-6) cho toàn bộ danh sách môn học chỉ với 1 click.
- ⚙️ **Tùy chỉnh linh hoạt:** Cho phép chấm điểm chi tiết từng môn hoặc từng hạng mục câu hỏi (16 câu/5 mục).
- 🌐 **Hỗ trợ song ngữ:** Giao diện Tiếng Việt và English hoàn chỉnh.
- 🌓 **Chế độ tối (Dark Mode):** Giao diện hiện đại, thân thiện với người dùng.
- 📱 **Responsive Design:** Tự động thay đổi kích thước popup theo nội dung.

---

## 🚀 Hướng dẫn cài đặt

Vì đây là công cụ hỗ trợ cá nhân, bạn nên cài đặt theo dạng Developer Mode:

1. **Tải mã nguồn:**
   - [Download ZIP](https://github.com/Terrykozte/tdtu-survey-bot/archive/refs/heads/main.zip) và giải nén.
   - Hoặc clone repository: `git clone https://github.com/Terrykozte/tdtu-survey-bot.git`
2. **Mở trình quản lý Extension:** Truy cập `chrome://extensions/` trên trình duyệt.
3. **Bật chế độ nhà phát triển:** Gạt công tắc **Developer mode** ở góc trên bên phải.
4. **Cài đặt:** Nhấn nút **Load unpacked** và chọn thư mục `tdtu-survey-bot` đã giải nén.

---

## 📝 Hướng dẫn sử dụng

1. **Truy cập trang khảo sát:** Đăng nhập vào [Hệ thống khảo sát TDTU](https://teaching-quality-survey.tdtu.edu.vn).
2. **Quét dữ liệu:** Mở extension và nhấn **QUÉT DỮ LIỆU**. Danh sách các môn chưa đánh giá sẽ hiện ra.
3. **Thiết lập mức đánh giá:**
   - Chọn mức điểm chung ở bảng dưới cùng để áp dụng cho tất cả.
   - Hoặc click vào từng môn để tùy chỉnh chi tiết hơn.
4. **Thực hiện:** Nhấn **ĐÁNH GIÁ**.
5. **Kiểm tra và Nộp:** Bot sẽ tự động mở từng form và chọn các mức điểm. Bạn chỉ cần:
   - Điền ý kiến đóng góp (nếu có).
   - Nhấn **Tiếp tục/Gửi** để hoàn tất môn đó.
   - Bot sẽ tự động chuyển sang môn tiếp theo trong danh sách cho đến khi hết.

---

## 🛠️ Cấu trúc dự án

```text
tdtu-survey-bot/
├── manifest.json   # Cấu hình Extension (v3)
├── popup.html      # Giao diện điều khiển (HTML/CSS)
├── popup.js        # Logic điều phối, i18n và quản lý trạng thái
├── content.js      # Script tương tác trực tiếp với trang web TDTU
├── icon.png        # Biểu tượng ứng dụng
└── README.md       # Tài liệu hướng dẫn
```

---

## 🤝 Đóng góp (Contribution)

Mọi đóng góp về code, báo lỗi (Issues) hoặc đề xuất tính năng mới luôn được chào đón.
1. Fork dự án.
2. Tạo nhánh tính năng (`git checkout -b feature/AmazingFeature`).
3. Commit thay đổi (`git commit -m 'Add some AmazingFeature'`).
4. Push lên nhánh (`git push origin feature/AmazingFeature`).
5. Mở một Pull Request.

---

## 📄 License

Dự án này được phân phối dưới giấy phép MIT. Xem file `LICENSE` để biết thêm chi tiết.

**Phát triển bởi [Terrykote](https://github.com/Terrykozte)**
