# Learning Master

Ứng dụng web học tập cá nhân để lưu bài học, ghi chú, tài liệu và theo dõi tiến độ ôn tập. Giao diện tiếng Việt, chạy cục bộ trên máy tính bằng Flask.

## Tính năng

- Tạo và quản lý bài học, môn học, ghi chú; tìm kiếm, ghim và đánh dấu bài đã ôn.
- Tạo nội dung bài học và hỏi đáp với Gemini.
- Theo dõi từng phần học với trạng thái **Đã học / Chưa học**; có thể gỡ phần đã học khỏi nội dung mà vẫn giữ tiến độ, rồi khôi phục khi cần.
- Tạo bài học riêng từ file, xem trước PDF, ảnh, DOCX, XLSX, PPTX và các định dạng văn bản phổ biến.
- Gửi tài liệu hoặc ảnh cho Gemini để phân tích và hỏi câu hỏi tiếp theo.
- Đồng hồ tập trung, thống kê tiến độ, chế độ sáng/tối, cỡ chữ và sao lưu bài học.

Các file tải lên giới hạn tối đa 25 MB mỗi request. DOCX, XLSX và PPTX được trích xuất văn bản để xem và gửi cho Gemini. File `.doc`, `.xls`, `.ppt` đời cũ cần được lưu lại thành định dạng mới trước khi phân tích.

## Yêu cầu

- Windows
- Python 3
- Gemini API key nếu muốn dùng tính năng tạo bài và hỏi đáp bằng AI

## Chạy ứng dụng

Cách đơn giản nhất là chạy:

```bat
start_learning_master.bat
```

Batch file sẽ tìm Python, tạo môi trường ảo `.venv` nếu cần, cài các thư viện trong `requirements.txt`, rồi chạy ứng dụng. Mở [http://127.0.0.1:5000](http://127.0.0.1:5000) nếu trình duyệt không tự mở. Giữ cửa sổ server đang chạy trong khi sử dụng ứng dụng.

Có thể chạy thủ công bằng Python:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

## Cấu hình Gemini

Trong ứng dụng, chọn **Cài đặt Gemini**, nhập API key và chọn model. Key được lưu trong `config.json` trên máy hiện tại; ứng dụng cũng đọc biến môi trường `GEMINI_API_KEY` khi chưa có key trong file cấu hình.

Không commit hoặc chia sẻ `config.json`, API key hay dữ liệu học cá nhân. Các file cấu hình và dữ liệu cục bộ đã được thêm vào `.gitignore`.

## Vị trí dữ liệu

- `data/study_notes.json`: bài học, ghi chú và tiến độ.
- `data/uploads/`: file đính kèm và tài liệu tải lên.
- `config.json`: cài đặt cục bộ, bao gồm Gemini API key.

Dữ liệu cũ ở thư mục gốc `study_notes.json` và `uploads/` sẽ được chuyển vào `data/` khi ứng dụng khởi động nếu vị trí mới chưa có dữ liệu.

## Kiểm thử

Chạy các kiểm thử bằng:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```
