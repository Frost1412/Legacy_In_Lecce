# CODEX REGIA — Royal Studiolo

**CODEX REGIA** (*Learning Master*) là ứng dụng tự học chạy trên máy cá nhân. Bạn có thể gom bài học, ghi chú và tài liệu theo môn, theo dõi phần đã học rồi tự kiểm tra bằng câu hỏi trắc nghiệm. Ứng dụng dùng Python, Flask và JavaScript thuần.

Giao diện kết hợp tranh Phục Hưng với mảng màu và đường cắt chéo lấy cảm hứng từ *Metaphor: ReFantazio*. Trang bìa và phần trắc nghiệm dùng màu đậm. Bài đọc dùng chữ Literata, dòng thoáng và có chế độ sáng, tối.

![Trang bìa CODEX REGIA với tranh Phục Hưng, danh sách bài học và nút tiếp tục học](docs/codex-regia.png)

## Khởi chạy trên Windows

Cần **Python 3.10 trở lên**. Tải mã nguồn hoặc clone repo, rồi mở thư mục dự án:

~~~powershell
git clone https://github.com/Frost1412/Legacy_In_Lecce.git
cd Legacy_In_Lecce
.\start_learning_master.bat
~~~

Script tạo môi trường ảo `.venv`, cài thư viện và mở ứng dụng tại [127.0.0.1:5000](http://127.0.0.1:5000). Giữ cửa sổ terminal mở trong lúc học.

<details>
<summary>Khởi chạy thủ công</summary>

~~~powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
~~~

Sau đó mở [127.0.0.1:5000](http://127.0.0.1:5000) trong trình duyệt.

</details>

## Học và ôn tập

1. **Tạo bài học mới.** Chọn lĩnh vực, viết nội dung và ghi chú bằng Markdown. Bài học mở ở chế độ chỉ đọc. Bấm **Mở khóa sửa** khi cần chỉnh nội dung.
2. **Đọc và đánh dấu tiến độ.** Dùng **Ẩn ghi chú** để tự nhớ lại, đặt đồng hồ tập trung hoặc trở về trang bìa để tiếp tục từ bài đang học. Menu **Công cụ** có ba cỡ chữ. Bài đọc hỗ trợ bảng, khối mã và công thức LaTeX qua MathJax.
3. **Tự kiểm tra.** Bấm **Tạo câu hỏi ôn tập**, chọn số câu và trọng tâm. Bạn có thể sao chép prompt sang Gemini rồi dán kết quả JSON, hoặc tạo câu hỏi qua API. Sau khi chấm điểm, ứng dụng hiển thị đáp án, giải thích và tước hiệu.
4. **Học từ tài liệu.** Dùng **Học từ file** để nhờ Gemini soạn lý thuyết, bài tập hoặc cả hai từ PDF, ảnh, DOCX, XLSX, PPTX hoặc tệp văn bản. Xem và quản lý các tệp đã tải trong **Kho tài liệu**.

## Gemini và tiện ích trình duyệt

Các chức năng đọc, soạn bài và quản lý tài liệu dùng được mà không cần khóa API. Để dùng **Học từ file** hoặc tạo nội dung qua API, mở **Công cụ → Cài đặt Gemini** và nhập khóa, hoặc đặt biến môi trường `GEMINI_API_KEY` trước khi khởi chạy. Khi dùng API, ứng dụng gửi nội dung cần phân tích tới Gemini. Kết nối mạng cũng dùng để tải phông chữ, MathJax và ảnh chưa có sẵn.

Nếu bạn học trực tiếp trên Gemini, [Royal Import Bridge](gemini-codex-bridge/README.md) có thể nhập câu trả lời vào CODEX REGIA từ Chrome hoặc Edge mà không cần khóa API.

## Dữ liệu và sao lưu

- **Công cụ → Sao lưu** tải xuống `study_notes_backup.json`, gồm bài học, ghi chú và tiến độ được lưu trong `data/study_notes.json`.
- Để chuyển máy hoặc sao lưu cả tệp đính kèm và các phiên học từ file, dừng ứng dụng rồi sao chép thư mục `data/`. Sao chép thêm `config.json` nếu muốn giữ thiết lập và dấu trang. Tệp cấu hình có thể chứa khóa Gemini.
- `data/` và `config.json` được loại trừ khỏi Git.

## Phát triển và kiểm thử

| Đường dẫn | Vai trò |
| --- | --- |
| [app.py](app.py) | Máy chủ Flask, lưu dữ liệu và tích hợp Gemini |
| [templates/index.html](templates/index.html) | Giao diện và các màn hình chính |
| [static/style.css](static/style.css), [static/app.js](static/app.js) | Theme, trình đọc và tương tác học tập |
| [gemini-codex-bridge/](gemini-codex-bridge/) | Tiện ích nhập nội dung từ Gemini |
| [tests/](tests/) | Bộ kiểm thử Python |

Chạy [`test_learning_master.bat`](test_learning_master.bat) hoặc dùng môi trường ảo đã tạo:

~~~powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
~~~
