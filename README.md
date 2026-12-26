# CODEX REGIA — Royal Studiolo

CODEX REGIA (*Learning Master*) là một thư phòng tự học trên máy tính cá nhân. Nơi đây, người học có thể soạn bài, cất giữ tài liệu, ghi lại điều còn nghi vấn và tự khảo bằng những câu hỏi có lời giải. Từ buổi đọc đầu tiên đến lần ôn sau cùng, mỗi bài giữ lại dấu vết của công phu đã bỏ ra.

Một học giả trở về thư phòng thường mang theo hai thứ: bản văn đã đọc và những câu hỏi bản văn ấy để lại. CODEX REGIA dành chỗ cho cả hai. Mỗi môn có danh mục riêng, mỗi bài có lề cho lời chú giải, và phần tự khảo cho thấy đoạn nào đã hiểu đủ để vận dụng, đoạn nào còn đáng đọc thêm.

![Trang bìa Codex Regia với thực đơn chữ lớn xòe ra từ nhân vật, lệnh đang chọn nằm trên vệt sơn đỏ](docs/codex-redesign/v2-cover.webp)

[Báo cáo nghiên cứu Metaphor: ReFantazio và ảnh trước–sau](docs/bao-cao-dai-tu-giao-dien.md)

## Trang bìa và bàn đọc

Trang bìa đưa nhan đề bài đang học lên trước tranh người vẽ bản đồ. Thực đơn chính xòe ra bên dưới nhan đề: **Tiếp tục bài học** (trở lại chỗ đã đánh dấu), **Lịch ôn tập**, **Tạo bài học mới**, **Học từ file**, **Kho tài liệu** và **Ôn bài còn lại**. Dùng chuột, hoặc phím ↑ ↓ rồi Enter. Dòng chữ dưới tranh giải thích lệnh đang chọn. Menu **Sổ học** chứa danh mục bài và kho tài liệu. **Bàn học hôm nay** hiển thị số bài chưa ôn, số phần chưa học và số phiên tập trung đã hoàn thành. Tranh Phục Hưng và danh ngôn có chú thích và liên kết nguồn ở bên dưới.

Giao diện lấy cảm hứng từ *Metaphor: ReFantazio*: chữ gothic lớn, nét dựng hình mảnh và một quy tắc chung cho toàn ứng dụng là **mục đang chọn luôn nằm trên một vệt sơn**. Mỗi phòng có màu sơn riêng: đỏ son cho menu và khảo hạch, vàng đất cho kho tài liệu và đồng hồ, lam thép cho Gemini, lục đồng cho bàn soạn bài. Khi mở bài, phần đọc trở lại nền phẳng với chữ Literata. Có chế độ sáng, tối và ba cỡ chữ trong menu **Công cụ**. Bạn cũng có thể thu gọn thanh bên để có thêm chỗ đọc.

## Biên soạn, đọc và ghi nhớ

1. **Lập danh mục.** Thêm lĩnh vực ở thanh bên rồi bấm **Tạo bài học mới**. Đặt nhan đề, viết nội dung và để phần ghi chú riêng cho những nhận xét của mình. Có thể tìm lại bài theo nhan đề, môn hoặc nội dung, gõ có dấu hay không dấu đều được, và ghim những bài thường dùng.
2. **Chú giải bản văn.** Trình đọc hỗ trợ Markdown với danh sách nhiều tầng, bảng, khối mã có nút sao chép và công thức LaTeX qua MathJax. Thanh tiến độ ghi tên từng phần của bài, bấm vào tên để tới phần đó. Bài mở ở chế độ chỉ đọc. Bấm **Mở khóa sửa** khi muốn bổ sung hoặc hiệu đính.
3. **Ghi dấu chỗ đang học.** Thanh lộ trình đánh số La Mã ở mép trên giúp định vị và nhảy tới từng phần trong bài. Đánh dấu từng phần đã học và dùng trạng thái **Đã ôn** cho cả bài. Ứng dụng ghi nhớ bài đang mở và vị trí đọc để có thể trở lại sau khi tải lại trang.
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

## Lịch ôn tập

Khi đánh dấu **Đã ôn**, bài sẽ quay lại vào ngày hôm sau, rồi thưa dần: **1, 3, 7, 14, 30, 60, 120 ngày**. Đến hạn, bài hiện trên Trang bìa, trong Sổ học và trong **Lịch ôn tập**. Bài quá hạn được dồn về hôm nay.

![Lịch ôn tập với ngày đã qua bị gạch mực, ngày đến hạn nằm trên vệt sơn đỏ](docs/codex-redesign/v4-calendar.webp)

Có hai cách báo lại mình nhớ đến đâu. Nộp bộ câu hỏi thì lịch tự tính theo điểm, còn không thì tự chọn ngay đầu bài:

| Tự đánh giá | Điểm trắc nghiệm | Lần ôn sau |
| --- | --- | --- |
| Nhớ rõ | Từ 80% | Giãn thêm một nấc |
| Nhớ một phần | 50–79% | Giữ nguyên khoảng cách |
| Quên nhiều | Dưới 50% | Trở về ngày mai |

Ôn trước hạn không đẩy lịch ra xa hơn, nên làm lại một đề nhiều lần trong một tối vẫn chỉ tính là một lần ôn. Điểm và ngày của từng lần được giữ ở mục **Các lần ôn** cuối bài, kể cả khi đã đổi hoặc xóa bộ câu hỏi. Trong lịch có thể dùng phím mũi tên, `PageUp`, `PageDown` và dời một bài sang ngày sau.

## Dữ liệu và sao lưu

Các bản thảo thuộc về người giữ thư phòng. Dữ liệu được lưu ngay trong thư mục dự án, với từng phần có vị trí riêng:

| Nơi lưu | Nội dung |
| --- | --- |
| `data/study_notes.json` | Bài học, ghi chú, trạng thái ôn tập và dữ liệu trắc nghiệm của bài |
| `data/uploads/` | Tệp đính kèm |
| `data/file_study_sessions/` | Dữ liệu chấm điểm cho các phiên học từ file |
| `data/romantic-photo.jpg` | Ảnh kỷ niệm, chỉ nằm trên máy này |
| `data/backups/` | Bản tự cất trước mỗi lần khôi phục |
| `config.json` | Cài đặt Gemini, dấu trang và các tùy chọn cục bộ |

**Công cụ → Sao lưu & khôi phục** tạo một gói `.zip` gồm bài học, ghi chú, tệp đính kèm, ảnh đã nhập, phiên Học từ file, ảnh bìa, môn học và dấu trang. Khóa Gemini và mã ghép nối không nằm trong gói, nên máy mới cần nhập và ghép nối lại. Vẫn có thể xuất riêng bài học dạng `.json`.

Khi khôi phục, Codex cho xem trước nội dung gói. Sau khi xác nhận, nó cất dữ liệu hiện tại vào `data/backups/` rồi mới thay. Nếu có lỗi giữa chừng, dữ liệu cũ được đưa trở lại. Muốn quay về, khôi phục từ gói vừa cất.

**Phần đang viết dở** được giữ trong trình duyệt của máy này, kể cả khi tải lại trang hoặc đóng tab. Mở lại bằng lệnh **Viết tiếp bản nháp** trên Trang bìa. Câu trả lời trắc nghiệm chưa nộp và đồng hồ đang chạy cũng được giữ. Khi hai tab cùng sửa một bài, các phần khác nhau được gộp tự động. Nếu cùng sửa một phần, Codex cho đối chiếu hai bản trước khi lưu.

`data/` và `config.json` đều được loại khỏi Git.

## Phát triển và kiểm thử

Máy chủ **Python và Flask** phục vụ giao diện tại địa chỉ cục bộ và lưu dữ liệu học tập dưới dạng JSON. Trình duyệt dùng **HTML, CSS và JavaScript thuần** để hiển thị bài học, điều hướng và nhận thao tác ôn tập.

| Đường dẫn | Vai trò |
| --- | --- |
| [app.py](app.py) | Máy chủ Flask, lưu bài học, quản lý tài liệu và gọi Gemini |
| [templates/index.html](templates/index.html) | Khung giao diện và các màn hình chính |
| [static/codex.css](static/codex.css), [static/ink/](static/ink/) | Lớp giao diện chính và các nét cọ, lưới dựng hình tự vẽ |
| [static/style.css](static/style.css) | Khung bố cục nền, nằm trong một cascade layer bên dưới `codex.css` |
| [static/app.js](static/app.js) | Trình đọc, trạng thái bài học và tương tác trắc nghiệm |
| [review_schedule.py](review_schedule.py) | Quy tắc xếp lịch ôn và lịch sử các lần ôn |
| [backup.py](backup.py) | Tạo, kiểm tra và khôi phục gói sao lưu |
| [import_bridge.py](import_bridge.py), [gemini-codex-bridge/](gemini-codex-bridge/) | Ghép nối trình duyệt và nhập bài từ Gemini |
| [tests/](tests/) | Bộ kiểm thử Python |

Chạy [`test_learning_master.bat`](test_learning_master.bat) hoặc dùng môi trường ảo đã tạo:

~~~powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
~~~
