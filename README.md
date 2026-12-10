# Learning Master

Ứng dụng web học tập cá nhân để lưu bài học, ghi chú, tài liệu và theo dõi tiến độ ôn tập. Giao diện tiếng Việt, chạy cục bộ trên máy tính bằng Flask.

## Tính năng

- Tạo và quản lý bài học, môn học, ghi chú; tìm kiếm, ghim và đánh dấu bài đã ôn.
- Tạo nội dung bài học và hỏi đáp với Gemini.
- Hiển thị công thức LaTeX trong bài học, ghi chú và đoạn chat bằng MathJax; cần kết nối Internet để tải bộ định dạng.
- Nhập toàn bộ đoạn chat đã sao chép từ Gemini.com để xem trong app; nhập lại để thay bản cũ, rồi dùng đoạn chat làm nguồn tạo/cập nhật bài học.
- Theo dõi từng phần học với trạng thái **Đã học / Chưa học**; có thể gỡ phần đã học khỏi nội dung mà vẫn giữ tiến độ, rồi khôi phục khi cần.
- Tạo bài học riêng từ file, xem PDF, ảnh, DOCX, XLSX, PPTX và các định dạng văn bản ngay trên trang; phân tích từng file, tạo bài học chỉ từ file được chọn, hoặc tạo bộ câu hỏi theo dạng lý thuyết/bài tập/kết hợp với số lượng và độ khó tùy chọn.
- Tạo lộ trình học trực tiếp từ file: AI nhận diện chủ đề/môn học từ nội dung thay vì tên file, soạn bài giảng có giải thích khái niệm, thuật ngữ, công thức, quy trình, ví dụ từng bước và lỗi thường gặp, rồi mới mở bài trắc nghiệm tương tác; người học nộp bài mới thấy điểm, đáp án và giải thích. Cần cấu hình Gemini API Key.
- Lộ trình học từ file mặc định tạo 5 câu hỏi để giảm nguy cơ chạm giới hạn phản hồi; trong cửa sổ tạo bộ câu hỏi có thể chỉnh từ 3 đến 20 câu.
- Khi có Gemini API Key, file đính kèm mới được AI nhận diện lĩnh vực và loại tài liệu ngay sau khi tải lên; file đã lưu có thể được nhận diện lại. AI chỉ ghép với lĩnh vực/môn học hiện có trong danh mục của bạn; khi thêm lĩnh vực mới, danh mục mới được dùng cho lần nhận diện tiếp theo.
- Thư viện tài liệu lọc theo lĩnh vực, loại nội dung và ngày/tháng tải lên, đồng thời cho mở, học hoặc xóa file.
- Dùng Gemini để soạn/cập nhật nội dung bài học từ các file đã lưu; câu trả lời chat có thể chèn thủ công vào nội dung hoặc ghi chú.
- Thanh công cụ hiển thị tên bài nhạc, nghệ sĩ, ứng dụng và trạng thái phát từ Windows Media Session; chỉ đọc metadata cục bộ, không điều khiển phát nhạc. Cần Windows 10 phiên bản 1809 trở lên. Python 3.11+ dùng PyWinRT; Python 3.10 dùng `winsdk`.
- Trang chào mừng trình bày tranh trước danh ngôn; ảnh tranh và chân dung được tải trực tiếp từ Wikimedia Commons, kèm liên kết nguồn trích dẫn và tác giả. Cần có internet để tải ảnh; khi ảnh lỗi, giao diện sẽ hiển thị phương án dự phòng.
- Đồng hồ tập trung, thống kê tiến độ, chế độ sáng/tối, cỡ chữ và sao lưu bài học.

Các file tải lên giới hạn tối đa 25 MB mỗi request. DOCX, XLSX và PPTX được trích xuất văn bản để xem và gửi cho Gemini. Tệp Office nén được kiểm tra giới hạn số thành phần và dung lượng sau giải nén. File `.doc`, `.xls`, `.ppt` đời cũ cần được lưu lại thành định dạng mới trước khi phân tích.

## Yêu cầu

- Windows
- Python 3.10 trở lên
- Gemini API key nếu muốn dùng tính năng tạo bài và hỏi đáp bằng AI

## Chạy ứng dụng

Cách đơn giản nhất là chạy:

```bat
start_learning_master.bat
```

Batch file sẽ tìm Python 3.10 trở lên, tạo môi trường ảo `.venv` nếu cần, đồng bộ dependencies từ `requirements.txt`, rồi chạy ứng dụng. Mở [http://127.0.0.1:5000](http://127.0.0.1:5000) nếu trình duyệt không tự mở. Giữ cửa sổ server đang chạy trong khi sử dụng ứng dụng.

Nếu chạy `app.py` trực tiếp từ IDE và widget media báo thiếu thư viện, hãy đồng bộ dependencies bằng `start_learning_master.bat`, sau đó khởi động lại server.

Flask chạy ở chế độ không debug theo mặc định. Chỉ bật debug khi phát triển bằng cách đặt `LEARNING_MASTER_DEBUG=1` trước khi khởi chạy.

Có thể chạy trực tiếp bằng Python:

```bat
python app.py
```

Nếu Flask chưa được cài trong Python đang dùng, `app.py` sẽ tự tạo `.venv`, cài các gói từ `requirements.txt` rồi chạy lại bằng môi trường đó. Nếu muốn tự cài đặt trước, dùng `py -3 -m venv .venv`, `.\.venv\Scripts\python.exe -m pip install -r requirements.txt`, sau đó `.\.venv\Scripts\python.exe app.py`.

## Cấu hình Gemini

Trong ứng dụng, chọn **Cài đặt Gemini**, nhập API key và chọn model. Key được lưu trong `config.json` trên máy hiện tại; ứng dụng cũng đọc biến môi trường `GEMINI_API_KEY` khi chưa có key trong file cấu hình.

Không commit hoặc chia sẻ `config.json`, API key hay dữ liệu học cá nhân. Các file cấu hình và dữ liệu cục bộ đã được thêm vào `.gitignore`.

Đoạn chat trên Gemini.com không tự đồng bộ vào ứng dụng. Để xem/cập nhật bản lưu, sao chép toàn bộ hội thoại từ Gemini.com, chọn **Xem đoạn chat** → **Nhập / cập nhật chat**, rồi dán vào ứng dụng. Bản nhập mới thay thế bản nhập cũ; cuộc chat Gemini API được thực hiện trực tiếp trong ứng dụng vẫn được lưu riêng.

Để tạo bài học mới từ cuộc chat, tạo một bài học trống với tiêu đề và môn học trước, nhập hội thoại vào bài đó, rồi chọn **Tạo / cập nhật bài học từ chat**. Với bài học đã có nội dung, ứng dụng dùng hội thoại làm nguồn bổ sung và vẫn giữ tiến độ các phần đã học.

Với file đã đính kèm vào bài học, dùng **Phân tích** để Gemini đọc riêng file hoặc **Tạo bài học** để soạn/cập nhật từ file được chọn. **Tạo bộ câu hỏi** và các nút tải file tạo bài học/bài tập đều mở cùng một lộ trình: AI nhận diện nội dung, trình bày phần ôn lý thuyết trước, rồi mới mở câu hỏi trắc nghiệm tương tác. Đáp án chỉ được trả về sau khi người học trả lời hết và nộp bài. Nút **Soạn / cập nhật bằng Gemini** vẫn dùng các file đính kèm làm nguồn chung cho bài học.

## Vị trí dữ liệu

- `data/study_notes.json`: bài học, ghi chú và tiến độ.
- `data/uploads/`: file đính kèm và tài liệu tải lên.
- `data/file_study_sessions/`: đáp án riêng của các phiên luyện tập từ file; không đưa đáp án vào phần câu hỏi công khai.
- `config.json`: cài đặt cục bộ, bao gồm Gemini API key.
- `config.json` cũng lưu vị trí đọc riêng cho từng bài học để tiếp tục từ nơi đã dừng.

Dữ liệu cũ ở thư mục gốc `study_notes.json` và `uploads/` sẽ được chuyển vào `data/` khi ứng dụng khởi động nếu vị trí mới chưa có dữ liệu.

## Kiểm thử

Trên Windows, chạy toàn bộ unit tests bằng cách mở Command Prompt tại thư mục dự án và chạy:

```bat
test_learning_master.bat
```

Batch file dùng `.venv`, hoặc tìm Python 3.10 trở lên để tạo môi trường đó, đồng bộ dependencies rồi chạy tests. Mã thoát khác 0 nghĩa là thiết lập hoặc một/một số test thất bại.

Cũng có thể chạy lệnh unittest trực tiếp sau khi đã cài dependencies:

```bat
".venv\Scripts\python.exe" -m unittest discover -s tests -v
```
