# CODEX REGIA — Royal Import Bridge (Extension)

Tiện ích trình duyệt Manifest V3 (hỗ trợ **Microsoft Edge** và **Google Chrome**) giúp nhập nhanh câu trả lời từ **Google Gemini** vào bài học mới trong **CODEX REGIA** (Quick Import 1-click & Collection Mode nhiều phản hồi), không cần Gemini API Key.

## Cài đặt (Load Unpacked)

- **Microsoft Edge:** Mở `edge://extensions` → bật **Developer mode** → bấm **Load unpacked** → chọn thư mục `gemini-codex-bridge`.
- **Google Chrome:** Mở `chrome://extensions` → bật **Developer mode** → bấm **Load unpacked** → chọn thư mục `gemini-codex-bridge`.

## Cập nhật bản cài hiện có

Trong trang quản lý tiện ích, tìm Royal Import Bridge và bấm **Reload / Tải lại** ngay trên tiện ích đã cài. Tải lại tab Gemini đang mở để cập nhật nút thao tác trên trang. Bản 1.3.0 giữ bộ sưu tập cho đến khi bài học thật sự được lưu trong Codex, và popup có nút **Mở lại** nếu tab duyệt chưa mở được. Các thiết lập ghép nối và bộ sưu tập đã lưu vẫn dùng tiếp.

## Ghép nối lần đầu

1. Khởi động **CODEX REGIA** (`start_learning_master.bat`).
2. Trên giao diện web CODEX REGIA, mở **Công cụ → Cài đặt Gemini** → bấm **Tạo mã ghép nối** → copy mã `XXXX-XXXX`.
3. Mở **Options** của extension → dán mã ghép nối → bấm **Ghép nối**.
