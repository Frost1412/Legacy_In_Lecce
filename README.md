# CODEX REGIA — Royal Studiolo

> Tri thức là một hành trình.

Đèn thư phòng còn sáng. Trên bàn có một cuốn sổ đang mở, một chiếc đồng hồ chờ lên dây và vài câu hỏi lần trước bạn chưa trả lời được. **CODEX REGIA** (*Learning Master*) giữ nguyên chỗ ấy chờ bạn trở lại.

Đây là thư phòng tự học chạy ngay trên máy tính của bạn. Bạn chép bài vào sổ, ghi lời chú bên lề, trao tài liệu cho Gemini đọc cùng, rồi tự mình bước vào phòng khảo hạch. Tấm lịch trên tường nhớ hộ ngày nào phải gặp lại bài nào. Mỗi lần ôn để lại một dòng trong sổ: hôm ấy là ngày nào, bạn còn nhớ được bao nhiêu.

![Trang bìa Codex Regia với thực đơn chữ lớn xòe ra từ nhân vật, lệnh đang chọn nằm trên vệt sơn đỏ](docs/codex-redesign/v5-cover.webp)

| Chương | Nơi bạn sẽ đến |
| --- | --- |
| [I. Thắp đèn](#i-thắp-đèn-khởi-chạy-trên-windows) | Khởi chạy trên Windows |
| [II. Trang bìa](#ii-trang-bìa-nơi-mọi-chuyến-đi-bắt-đầu) | Thực đơn chính và màu sơn của từng phòng |
| [III. Bàn đọc](#iii-bàn-đọc-soạn-bài-và-ghi-nhớ) | Soạn bài, chú giải, đánh dấu chỗ học |
| [IV. Phòng khảo hạch](#iv-phòng-khảo-hạch-đề-thi-và-tước-hiệu) | Lập đề từ tài liệu hoặc từ bài, nhận tước hiệu |
| [V. Tấm lịch trên tường](#v-tấm-lịch-trên-tường-ôn-tập-giãn-cách) | Ôn tập giãn cách |
| [VI. Cây cầu sang Gemini](#vi-cây-cầu-sang-gemini-khóa-api-và-tiện-ích) | Khóa API và tiện ích trình duyệt |
| [VII. Hầm lưu trữ](#vii-hầm-lưu-trữ-dữ-liệu-và-sao-lưu) | Dữ liệu, sao lưu, bản nháp |
| [VIII. Xưởng đóng sách](#viii-xưởng-đóng-sách-phát-triển-và-kiểm-thử) | Mã nguồn và kiểm thử |

## I. Thắp đèn: khởi chạy trên Windows

Bạn cần **Python 3.10 trở lên**. Nếu mã nguồn đã nằm trên máy, mở thư mục dự án và chạy [`start_learning_master.bat`](start_learning_master.bat). Nếu đi từ Git:

~~~powershell
git clone https://github.com/Frost1412/Legacy_In_Lecce.git
cd Legacy_In_Lecce
.\start_learning_master.bat
~~~

Script tạo môi trường ảo `.venv`, cài các thư viện trong [`requirements.txt`](requirements.txt) rồi mở cửa thư phòng tại [127.0.0.1:5000](http://127.0.0.1:5000). Cửa sổ terminal là ngọn đèn: cứ để nó mở trong suốt buổi học.

<details>
<summary>Tự tay thắp đèn (khởi chạy thủ công)</summary>

~~~powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
~~~

Sau đó mở [127.0.0.1:5000](http://127.0.0.1:5000) trong trình duyệt.

</details>

## II. Trang bìa: nơi mọi chuyến đi bắt đầu

Dưới mặt trời đỏ, người vẽ bản đồ đặt tay lên trang sách còn trống. Nhan đề bài bạn đang học đứng ngay trước bức tranh ấy, và thực đơn xòe ra bên dưới:

| Lệnh | Đưa bạn tới |
| --- | --- |
| **Tiếp tục bài học** | Đúng chỗ đã đánh dấu lần trước |
| **Lịch ôn tập** | Các bài đến hạn và những lần đã ôn |
| **Tạo bài học mới** | Một trang trắng để soạn bài |
| **Học từ file** | Buổi đọc tài liệu cùng Gemini |
| **Kho tài liệu** | Mọi tệp đã tải lên |
| **Ôn bài còn lại** | Những bài chưa đánh dấu đã ôn |

Chọn bằng chuột, hoặc bằng phím `↑` `↓` rồi `Enter`. Dòng chữ dưới tranh cho biết lệnh đang chọn dẫn đi đâu.

Bên trái là **Sổ học**, giữ danh mục bài và kho tài liệu. Xuống dưới có **Bàn học hôm nay**, đếm số bài đến hạn, số bài chưa ôn, số phần chưa học và số phiên tập trung đã hoàn thành. Tranh Phục Hưng và danh ngôn đều có chú thích, kèm liên kết về nguồn.

**Hành trình tri thức** ghi lại công phu của bạn. Mỗi bài đã ôn cho 40 EXP, mỗi phiên tập trung cho 25 EXP, và danh xưng đổi dần từ *Novice Scribe* qua *Scholar*, *Archivist* tới *Grand Magister*.

### Luật của vệt sơn

Cả thư phòng theo một luật: **mục đang chọn luôn nằm trên một vệt sơn**. Màu sơn cho biết bạn đang đứng ở phòng nào.

| Màu sơn | Phòng |
| --- | --- |
| Đỏ son | Thực đơn và khảo hạch |
| Vàng đất | Kho tài liệu và đồng hồ |
| Lam thép | Gemini |
| Lục đồng | Bàn soạn bài |

Khi bài học mở ra, sơn lùi lại để nhường chỗ cho chữ. Trong **Công cụ** có nền sáng, nền tối và ba cỡ chữ. Thanh bên cũng thu gọn được khi bạn cần thêm chỗ đọc.

## III. Bàn đọc: soạn bài và ghi nhớ

![Bài học dài trên nền tối, thanh lộ trình bên cạnh ghi tên từng phần](docs/codex-redesign/v5-reading-dark.webp)

1. **Mở một trang mới.** Thêm lĩnh vực ở thanh bên rồi bấm **Tạo bài học mới**. Đặt nhan đề, viết nội dung, và để phần ghi chú riêng cho những nhận xét của bạn. Muốn tìm lại bài cũ, gõ nhan đề, tên môn hoặc một mẩu nội dung, có dấu hay không dấu đều được. Bài hay dùng thì ghim lại, rồi gọi ra bằng bộ lọc **Đã ghim**.
2. **Chú giải bản văn.** Trang sách nhận Markdown với danh sách nhiều tầng, bảng, khối mã có nút sao chép và công thức LaTeX qua MathJax. Bài mở ở chế độ chỉ đọc, nên tay lỡ chạm cũng không làm nhòe mực. Khi cần hiệu đính, bấm **Mở khóa sửa**.
3. **Đi theo lộ trình.** Thanh lộ trình đánh số La Mã cho từng phần, trên màn rộng thì ghi sẵn cả tên. Vệt đỏ dài ra theo chỗ bạn đang đọc, bấm vào một mốc để tới thẳng phần đó. Đánh dấu từng phần đã học, rồi chọn **Đã ôn** khi xong cả bài. Tải lại trang, Codex vẫn mở đúng bài và đúng chỗ bạn dừng.
4. **Che lời chú, tự nhắc lại.** Lên dây đồng hồ tập trung theo số phút bạn muốn. Chọn **Công cụ → Ẩn ghi chú**, tự trình bày lại một định nghĩa hay một chứng minh, rồi mới mở lời chú ra đối chiếu.

## IV. Phòng khảo hạch: đề thi và tước hiệu

Có hai cánh cửa vào phòng này.

### Cửa thứ nhất: từ một tài liệu

Bấm **Học từ file** và đặt lên bàn một tệp PDF, ảnh, DOCX, XLSX, PPTX hoặc tệp văn bản được hỗ trợ. Chọn từ **3 đến 20 câu**, đặt mức độ, và ghi phạm vi nếu bạn chỉ muốn khảo một chương, một công thức hay một ngoại lệ. Đề có thể thiên về lý thuyết, về bài tập vận dụng, gồm cả hai, hoặc để Codex tự nhận dạng.

Gemini đọc tài liệu trước và soạn phần ôn lý thuyết. Bạn đọc lời giảng, tự làm bài, rồi nộp. Đáp án chỉ lộ ra sau khi nộp. Tệp đã tải nằm lại trong **Kho tài liệu**, lọc được theo lĩnh vực, loại nội dung và thời gian tải lên.

### Cửa thứ hai: từ một bài đã soạn

Trong bài đang mở, bấm **Tạo câu hỏi ôn tập**. Chọn 5, 8, 12, 15 câu, hoặc tự nhập từ **1 đến 50**. Bạn có thể khảo toàn bài, đào sâu vào ngoại lệ, hoặc đòi câu hỏi vận dụng. Đề đến theo một trong hai đường:

- **Qua Gemini trên trình duyệt.** Sao chép prompt Codex đã soạn, gửi trong Gemini, rồi dán kết quả JSON trở lại hộp thoại. Đường này không cần khóa API.
- **Qua API.** Khi đã cấu hình khóa Gemini, ra lệnh tạo đề ngay trong bài.

Các lựa chọn được xáo trộn khi lập đề, nên đừng mong đáp án đúng cứ nằm mãi ở một chữ cái.

### Bảng vàng phong tước

![Bảng vàng phong tước với tước hiệu Hoàng Đế Phục Hưng và điểm 100% trên vệt sơn đỏ](docs/codex-redesign/v2-result.webp)

Chấm bài xong, thư phòng xướng tên tước hiệu bạn vừa giành được:

| Bậc | Tước hiệu | Điểm |
| --- | --- | --- |
| I | *Apprendista*, Học Việc | Dưới 30% |
| II | *Cittadino*, Thị Dân | 30–49% |
| III | *Artigiano*, Nghệ Nhân | 50–69% |
| IV | *Umanista*, Học Giả | 70–84% |
| V | *Maestro*, Bậc Thầy | 85–94% |
| VI | *Imperatore del Rinascimento*, Hoàng Đế Phục Hưng | Từ 95% |

Bấm **Xem lời giải** để đối chiếu từng câu, nơi đáp án đúng và lựa chọn sai của bạn được ghi rõ. Từ đó, bạn làm lại đề hoặc đánh dấu đã hiểu rồi sang bài kế.

## V. Tấm lịch trên tường: ôn tập giãn cách

Trí nhớ phai theo ngày, và tấm lịch này đếm thay bạn. Khi bạn đánh dấu **Đã ôn**, bài sẽ trở lại vào ngày hôm sau, rồi thưa dần qua bảy nấc: **1, 3, 7, 14, 30, 60, 120 ngày**. Đến hạn, bài hiện trên Trang bìa, trong Sổ học và trong **Lịch ôn tập**. Bài quá hạn được dồn về hôm nay.

![Lịch ôn tập với ngày đã qua bị gạch mực, ngày đến hạn nằm trên vệt sơn đỏ](docs/codex-redesign/v4-calendar.webp)

Hãy thành thật với tấm lịch. Nộp bộ câu hỏi thì điểm số trả lời thay bạn, còn không thì tự chọn ngay đầu bài:

| Tự đánh giá | Điểm trắc nghiệm | Lần ôn sau |
| --- | --- | --- |
| Nhớ rõ | Từ 80% | Giãn thêm một nấc |
| Nhớ một phần | 50–79% | Giữ nguyên khoảng cách |
| Quên nhiều | Dưới 50% | Trở về ngày mai |

Ôn trước hạn không đẩy lịch ra xa hơn. Làm lại một đề mười lần trong một tối vẫn chỉ tính là một lần ôn.

Điểm và ngày của từng lần nằm ở mục **Các lần ôn** cuối bài, và vẫn còn đó khi bạn đổi hoặc xóa bộ câu hỏi. Trong lịch, đi lại bằng phím mũi tên, `PageUp`, `PageDown`. Hôm nào không kịp thì dời bài sang ngày sau.

## VI. Cây cầu sang Gemini: khóa API và tiện ích

Thư phòng tự đứng vững một mình. Soạn bài, đọc, đính kèm tài liệu và ghi tiến độ đều không cần khóa API.

Để dùng **Học từ file** hoặc tạo nội dung qua API, mở **Công cụ → Cài đặt Gemini** và nhập khóa, hoặc đặt biến môi trường `GEMINI_API_KEY` trước khi khởi chạy. Mỗi lần gọi API, phần nội dung cần phân tích rời máy bạn và được gửi đến Gemini. Phông chữ và MathJax cũng tải qua mạng. Tranh và chân dung đã lưu sẵn thì dùng ngay từ máy.

[Royal Import Bridge](gemini-codex-bridge/README.md) là cây cầu cho những câu trả lời đã có sẵn bên Gemini, trên Chrome hoặc Edge. Cài tiện ích, ghép nối qua **Công cụ → Cài đặt Gemini**, rồi đưa một phản hồi về ngay hoặc gom nhiều phản hồi thành một bài học. Qua cầu không cần khóa API.

## VII. Hầm lưu trữ: dữ liệu và sao lưu

Bản thảo thuộc về người giữ thư phòng. Tất cả nằm ngay trong thư mục dự án, mỗi thứ một ngăn:

| Ngăn | Cất giữ |
| --- | --- |
| `data/study_notes.json` | Bài học, ghi chú, trạng thái ôn tập và dữ liệu trắc nghiệm của bài |
| `data/uploads/` | Tệp đính kèm |
| `data/file_study_sessions/` | Dữ liệu chấm điểm cho các phiên học từ file |
| `data/romantic-photo.jpg` | Ảnh kỷ niệm, chỉ nằm trên máy này |
| `data/backups/` | Bản tự cất trước mỗi lần khôi phục |
| `config.json` | Cài đặt Gemini, dấu trang và các tùy chọn cục bộ |

`data/` và `config.json` đều được loại khỏi Git.

### Niêm phong và mở lại

**Công cụ → Sao lưu & khôi phục** gói thư phòng vào một tệp `.zip`: bài học, ghi chú, tệp đính kèm, ảnh đã nhập, phiên Học từ file, ảnh bìa, môn học và dấu trang. Khóa Gemini và mã ghép nối không nằm trong gói, nên sang máy mới bạn cần nhập và ghép nối lại. Nếu chỉ cần bài học, có thể xuất riêng bản `.json`.

Khi khôi phục, Codex cho bạn xem trước nội dung gói. Bạn xác nhận xong, nó cất dữ liệu hiện tại vào `data/backups/` rồi mới thay. Có lỗi giữa chừng thì dữ liệu cũ được đưa trở lại. Muốn quay về, khôi phục từ gói vừa cất.

### Mực chưa khô

Phần đang viết dở được giữ trong trình duyệt của máy này, kể cả khi bạn tải lại trang hoặc đóng tab. Lệnh **Viết tiếp bản nháp** trên Trang bìa đưa bạn về đúng trang ấy. Câu trả lời trắc nghiệm chưa nộp và đồng hồ đang chạy cũng được giữ.

Khi hai tab cùng sửa một bài, các phần khác nhau được gộp tự động. Nếu cả hai sửa cùng một phần, Codex đặt hai bản cạnh nhau để bạn đối chiếu trước khi lưu.

## VIII. Xưởng đóng sách: phát triển và kiểm thử

Máy chủ **Python và Flask** phục vụ giao diện tại địa chỉ cục bộ và lưu dữ liệu học tập dưới dạng JSON. Trình duyệt dùng **HTML, CSS và JavaScript thuần**, không có bước build.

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

Trước khi đóng gáy một bản mới, chạy [`test_learning_master.bat`](test_learning_master.bat) hoặc dùng môi trường ảo đã tạo:

~~~powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
~~~

## Lời ghi cuối sách

Giao diện lấy cảm hứng từ *Metaphor: ReFantazio*: chữ gothic lớn, nét dựng hình mảnh, vệt sơn dưới mỗi lựa chọn. Nét cọ và lưới dựng hình được vẽ bằng mã cho riêng dự án này, không lấy từ game. Chuyện dựng lại thư phòng, kèm ảnh trước và sau, nằm trong [báo cáo thiết kế](docs/bao-cao-dai-tu-giao-dien.md).
