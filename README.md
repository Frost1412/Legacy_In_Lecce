# CODEX REGIA — Royal Studiolo

CODEX REGIA (*Learning Master*) là một thư phòng tự học trên máy tính cá nhân. Nơi đây, người học có thể soạn bài, cất giữ tài liệu, ghi lại điều còn nghi vấn và tự khảo bằng những câu hỏi có lời giải. Từ buổi đọc đầu tiên đến lần ôn sau cùng, mỗi bài giữ lại dấu vết của công phu đã bỏ ra.

Một học giả trở về thư phòng thường mang theo hai thứ: bản văn đã đọc và những câu hỏi bản văn ấy để lại. CODEX REGIA dành chỗ cho cả hai. Mỗi môn có danh mục riêng, mỗi bài có lề cho lời chú giải, và phần tự khảo cho thấy đoạn nào đã hiểu đủ để vận dụng, đoạn nào còn đáng đọc thêm.

![Trang bìa CODEX REGIA với tranh người vẽ bản đồ, menu Sổ học và nút tiếp tục học](docs/codex-redesign/after-desktop-cover.webp)

[Báo cáo nghiên cứu Metaphor: ReFantazio và ảnh trước–sau](docs/bao-cao-dai-tu-giao-dien.md)

## Trang bìa và bàn đọc

Trang bìa đưa nhan đề bài đang học lên trước tranh người vẽ bản đồ. Bấm **Tiếp tục bài học** để trở lại chỗ đã đánh dấu. Menu **Sổ học** chứa danh mục bài và kho tài liệu. **Bàn học hôm nay** hiển thị số bài chưa ôn, số phần chưa học và số phiên tập trung đã hoàn thành. Tranh Phục Hưng và danh ngôn có chú thích và liên kết nguồn ở bên dưới.

Bố cục bất đối xứng, mảng đỏ son, nền xanh mực và các đường cắt chéo lấy cảm hứng từ *Metaphor: ReFantazio*. Chúng hiện rõ ở trang bìa, dải điều hướng và những lựa chọn trong phần trắc nghiệm. Khi mở bài, nền đọc phẳng và chữ Literata dành nhiều khoảng thở hơn cho văn bản. Có chế độ sáng, tối và ba cỡ chữ trong menu **Công cụ**. Bạn cũng có thể thu gọn thanh bên để có thêm chỗ đọc.

## Biên soạn, đọc và ghi nhớ

1. **Lập danh mục.** Thêm lĩnh vực ở thanh bên rồi bấm **Tạo bài học mới**. Đặt nhan đề, viết nội dung và để phần ghi chú riêng cho những nhận xét của mình. Có thể tìm lại bài theo nhan đề, môn hoặc nội dung và ghim những bài thường dùng.
2. **Chú giải bản văn.** Trình đọc hỗ trợ Markdown, bảng, khối mã có nút sao chép và công thức LaTeX qua MathJax. Bài mở ở chế độ chỉ đọc. Bấm **Mở khóa sửa** khi muốn bổ sung hoặc hiệu đính.
3. **Ghi dấu chỗ đang học.** Thanh **Lộ trình · Folio** giúp định vị trong bài. Đánh dấu từng phần đã học và dùng trạng thái **Đã ôn** cho cả bài. Ứng dụng ghi nhớ bài đang mở và vị trí đọc để có thể trở lại sau khi tải lại trang.
4. **Tập trung và tự nhắc lại.** Đặt đồng hồ tập trung theo thời lượng mong muốn. Trong menu **Công cụ**, chọn **Ẩn ghi chú** khi muốn tự trình bày lại một định nghĩa hay chứng minh trước khi đối chiếu với lời chú của mình.

## Đọc tài liệu và lập đề tự khảo

### Học từ file

Bấm **Học từ file** để bắt đầu với PDF, ảnh, DOCX, XLSX, PPTX hoặc tệp văn bản được hỗ trợ. Trong bảng cấu hình, chọn từ **3 đến 20 câu**, đặt mức độ, rồi ghi phạm vi nếu chỉ muốn khảo một chương, một công thức hay một ngoại lệ. Có thể để ứng dụng tự nhận dạng hoặc yêu cầu bộ câu hỏi thiên về lý thuyết, bài tập vận dụng hay cả hai.

Gemini phân tích tài liệu để soạn phần ôn lý thuyết trước phần luyện tập. Bạn đọc phần giải thích, tự làm câu hỏi rồi xem đáp án sau khi nộp. Tệp đã tải có thể tìm lại trong **Kho tài liệu**, nơi có bộ lọc theo lĩnh vực, loại nội dung và thời gian tải lên.

### Ôn tập từ bài đã soạn

Ở bài học đang mở, bấm **Tạo câu hỏi ôn tập**. Chọn 5, 8, 12, 15 câu hoặc nhập số lượng từ **1 đến 50**. Có thể yêu cầu khảo toàn bài, đi sâu vào ngoại lệ hay đặt câu hỏi vận dụng. Có hai cách lấy đề:

- **Dùng Gemini trên trình duyệt.** Sao chép prompt do CODEX REGIA soạn, gửi trong Gemini, rồi dán kết quả JSON trở lại hộp thoại để nhập đề. Cách này không cần cài khóa API trong CODEX REGIA.
- **Tạo qua API.** Sau khi cấu hình khóa Gemini, yêu cầu ứng dụng tạo đề ngay trong bài.

Các lựa chọn được xáo trộn khi lập đề. Sau khi chấm, **Bảng vàng phong tước** hiển thị điểm và tước hiệu, từ *Apprendista* (Học Việc) đến *Imperatore del Rinascimento* (Hoàng Đế Phục Hưng). Bấm **Xem lời giải** để đến phần đối chiếu, nơi đáp án đúng và lựa chọn sai của bạn được ghi rõ. Bạn có thể làm lại đề hoặc đánh dấu đã hiểu và sang bài kế.

## Khởi chạy trên Windows

Cần **Python 3.10 trở lên**. Nếu đã tải mã nguồn, mở thư mục dự án và chạy [`start_learning_master.bat`](start_learning_master.bat). Nếu dùng Git, chạy:

~~~powershell
git clone https://github.com/Frost1412/Legacy_In_Lecce.git
cd Legacy_In_Lecce
.\start_learning_master.bat
~~~

Script tạo môi trường ảo `.venv`, cài các thư viện trong [`requirements.txt`](requirements.txt) và mở ứng dụng tại [127.0.0.1:5000](http://127.0.0.1:5000). Giữ cửa sổ terminal mở trong lúc học.

<details>
<summary>Khởi chạy thủ công</summary>

~~~powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
~~~

Sau đó mở [127.0.0.1:5000](http://127.0.0.1:5000) trong trình duyệt.

</details>

## Gemini và tiện ích nhập bài

Có thể tự soạn bài, đọc, đính kèm tài liệu và ghi tiến độ mà không cần khóa API. Để dùng **Học từ file** hoặc tạo nội dung qua API, mở **Công cụ → Cài đặt Gemini** và nhập khóa, hoặc đặt biến môi trường `GEMINI_API_KEY` trước khi khởi chạy. Khi gọi API, ứng dụng gửi nội dung cần phân tích đến Gemini. Phông chữ và MathJax dùng nguồn tải qua mạng. Tranh và chân dung đã lưu sẵn có thể dùng từ máy.

[Royal Import Bridge](gemini-codex-bridge/README.md) dành cho người đã có câu trả lời trong phiên Gemini trên Chrome hoặc Edge. Sau khi cài và ghép nối qua **Công cụ → Cài đặt Gemini**, có thể nhập nhanh một phản hồi hoặc gom nhiều phản hồi để tạo bài học. Tiện ích không cần khóa API.

## Dữ liệu và sao lưu

Các bản thảo thuộc về người giữ thư phòng. Dữ liệu được lưu ngay trong thư mục dự án, với từng phần có vị trí riêng:

| Nơi lưu | Nội dung |
| --- | --- |
| `data/study_notes.json` | Bài học, ghi chú, trạng thái ôn tập và dữ liệu trắc nghiệm của bài |
| `data/uploads/` | Tệp đính kèm |
| `data/file_study_sessions/` | Dữ liệu chấm điểm cho các phiên học từ file |
| `config.json` | Cài đặt Gemini, dấu trang và các tùy chọn cục bộ |

**Công cụ → Sao lưu** tải về bản JSON của sổ bài học. Để chuyển cả tài liệu đính kèm và các phiên học từ file, dừng ứng dụng rồi sao chép toàn bộ `data/`. Sao chép thêm `config.json` nếu muốn giữ thiết lập và dấu trang. Tệp này có thể chứa khóa Gemini. Cả hai đường dẫn đều được loại khỏi Git.

## Phát triển và kiểm thử

Máy chủ **Python và Flask** phục vụ giao diện tại địa chỉ cục bộ và lưu dữ liệu học tập dưới dạng JSON. Trình duyệt dùng **HTML, CSS và JavaScript thuần** để hiển thị bài học, điều hướng và nhận thao tác ôn tập.

| Đường dẫn | Vai trò |
| --- | --- |
| [app.py](app.py) | Máy chủ Flask, lưu bài học, quản lý tài liệu và gọi Gemini |
| [templates/index.html](templates/index.html) | Khung giao diện và các màn hình chính |
| [static/style.css](static/style.css), [static/app.js](static/app.js) | Theme, trình đọc, trạng thái bài học và tương tác trắc nghiệm |
| [import_bridge.py](import_bridge.py), [gemini-codex-bridge/](gemini-codex-bridge/) | Ghép nối trình duyệt và nhập bài từ Gemini |
| [tests/](tests/) | Bộ kiểm thử Python |

Chạy [`test_learning_master.bat`](test_learning_master.bat) hoặc dùng môi trường ảo đã tạo:

~~~powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
~~~
