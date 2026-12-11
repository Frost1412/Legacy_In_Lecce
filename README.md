# ⚜️ CODEX REGIA — Royal Studiolo (Learning Master)

> **Biến bàn học cá nhân thành một cuốn Grimoire Phục Hưng sống động — nơi mỗi bài giảng, dòng code, công thức và thử thách trắc nghiệm đều dẫn lối bạn từ người *Học Việc* lên ngôi *Hoàng Đế Tri Thức*.**

Bước chân vào **CODEX REGIA — Royal Studiolo**, bạn không chỉ mở một ứng dụng ghi chú cục bộ, mà đang khai mở thư viện hoàng gia của riêng mình giữa lòng thành Florence. Được rèn bằng **Python (Flask)** và **HTML/CSS/JavaScript thuần**, ứng dụng lưu trữ toàn bộ kho tàng tri thức ngay trên máy tính qua JSON cục bộ — giúp bạn vừa đọc sâu, thực hành tương tác, đồng bộ với Gemini, vừa bảo vệ nguyên vẹn thành quả qua từng ngày chinh phục.

---

## 🗺️ Bản Đồ Hành Trình (Quest Overview & Key Features)

### 📜 Bản Vẽ I: Cuốn Grimoire Sống Động & Phòng Chống Bấm Nhầm
- **Trang Bìa Hoàng Gia (`Codex Cover`):** Khai màn bằng tranh danh họa Phục Hưng, danh ngôn song ngữ xoay vòng, bảng tổng hợp Phẩm chất & Cấp bậc (*Novice Scribe → Grand Magister*), chuỗi ngày học (`Streak`), và lối vào nhanh *"Tiếp tục từ trang đã đánh dấu"*.
- **Thanh Định Vị Trang (`Folio Breadcrumb`) & Lưu Trạng Thái F5:** Luôn hiển thị `← Trang bìa › Môn học › Bài học · Trạng thái ôn · Chỉ đọc/Đang sửa`; tự động giữ nguyên bài học và vị trí cuộn ngay cả khi bạn nhấn **F5** refresh trang.
- **Chế Độ Chỉ Đọc Mặc Định (`Read-Only Lock`):** Mọi bài học đều được khóa bảo vệ khi mở; chỉ chuyển sang chỉnh sửa khi bấm **Mở khóa sửa**, và xóa bài luôn qua **xác nhận 2 bước**.
- **Hiển Thị Chuẩn Học Thuật:** Hỗ trợ đầy đủ Markdown, bảng biểu nhiều dòng, khối code có nút **Copy code**, công thức toán **LaTeX / MathJax**, đồng hồ Pomodoro tùy chỉnh, **Space Black (Dark Mode) / Light Mode**, cỡ chữ `Nhỏ / Vừa / Lớn`, nút **Ẩn ghi chú** để tự ôn và đồng hồ **`HH:MM:SS`** thời gian thực trên topbar.

### ✦ Bản Vẽ II: Rèn Luyện Từ Tài Liệu (`✦ Học từ file`)
- Hỗ trợ tải lên trực tiếp **PDF, ảnh, DOCX, XLSX, PPTX và các file văn bản** (tối đa `25 MB` mỗi lượt), kèm trình xem trước ngay trên trang và **Kho tài liệu** lọc theo lĩnh vực, loại nội dung, ngày tải lên.
- Sau khi chọn file, hệ thống mở ngay bảng cấu hình để bạn chọn **Dạng nội dung** (*Tự nhận dạng / Lý thuyết / Bài tập / Kết hợp*), **Số câu (`3–20`)**, **Mức độ**, và **Phạm vi / Trọng tâm tùy chọn**.
- AI nhận diện chủ đề từ nội dung thật, soạn phần **Ôn tập lý thuyết** chi tiết trước rồi mới mở **Bài luyện tập** tương tác; đáp án được giữ riêng trong `data/file_study_sessions/` và chỉ chấm điểm sau khi nộp bài.

### ⚡ Bản Vẽ III: Nhập Tri Thức Gemini & Tạo Đề Siêu Tốc
- **Liên Kết & Nhập Chat Gemini:** Lưu link đoạn chat Gemini mặc định dùng chung cho nhiều bài kèm **Mốc tra cứu**, dán toàn bộ hội thoại từ `Gemini.com` (**Xem đoạn chat → Nhập / cập nhật chat**) hoặc hỏi đáp Gemini API ngay trong bài học và chèn thẳng vào nội dung/ghi chú.
- **Tạo Câu Hỏi Ôn Tập Từ Bài Học (`✦ Tạo câu hỏi ôn tập`):** Hoạt động theo quy trình **2 bước không cần chờ API**:
  1. Chọn số lượng câu (mốc `5/8/12/15` hoặc **tùy chỉnh từ `1–50` câu**), độ sâu và trọng tâm riêng để lấy **Prompt hoàn chỉnh** chỉ trong 1 cú click.
  2. Dán kết quả JSON mà Gemini trả về vào ô **Bước 2** để tạo ngay bộ đề trắc nghiệm tương tác kèm nhãn mục nguồn (`source_section`) và giải thích chi tiết (vẫn giữ tùy chọn `⚡ Hoặc tạo qua API` khi cần).

### 👑 Bản Vẽ IV: Nghi Thức Phong Tước Phục Hưng (6 Cấp Bậc)
Áp dụng thống nhất cho cả **bài luyện tập từ file** lẫn **câu hỏi từ nội dung bài học**. Sau khi bấm **Nộp bài & chấm điểm**, hệ thống tự cuộn lên Bảng Vàng Thành Tích và sắc phong tước hiệu theo tỷ lệ điểm:

| Tỷ lệ đúng | Tước hiệu Phục Hưng | Biểu tượng |
| :--- | :--- | :---: |
| Dưới 30% | **Học Việc** (*Apprendista*) | 📜 |
| 30% – 49% | **Thị Dân** (*Cittadino*) | 🏛️ |
| 50% – 69% | **Nghệ Nhân** (*Artigiano*) | 🎨 |
| 70% – 84% | **Học Giả** (*Umanista*) | ✒️ |
| 85% – 94% | **Bậc Thầy** (*Maestro*) | ⚜️ |
| 95% – 100% | **Hoàng Đế Phục Hưng** (*Imperatore del Rinascimento*) | 👑 |

Đi kèm thanh tiến trình 6 bậc, tính chính xác còn thiếu bao nhiêu câu để thăng hạng, và nút **Làm lại** cuộn thẳng về `CÂU 01`.

---

## 🎒 Chuẩn Bị Hành Trang (Installation & Setup)

### Yêu cầu hệ thống (Loadout)
- **Hệ điều hành:** Windows (tính năng hiển thị nhạc nền Windows Media Session cần Windows 10 phiên bản 1809 trở lên).
- **Python:** Phiên bản `3.10` trở lên.
- **Tùy chọn AI:** Gemini API Key (cấu hình trong nút **Cài đặt Gemini** trên web hoặc qua biến môi trường `GEMINI_API_KEY`). Cần kết nối Internet khi tải MathJax và ảnh tranh/chân dung từ Wikimedia Commons.

### Khởi hành nhanh (1-Click Launch)
Mở hoặc chạy trực tiếp file batch đi kèm tại thư mục gốc dự án:

```bat
start_learning_master.bat
```

Script sẽ tự động tìm Python 3.10+, khởi tạo môi trường ảo `.venv`, cài đặt các gói trong `requirements.txt` (`Flask`, `winsdk` cho Python `< 3.11` hoặc `winrt-Windows.Media.Control` cho Python `3.11+`), rồi khởi chạy server tại `http://127.0.0.1:5000`. Hãy giữ cửa sổ terminal mở trong suốt quá trình học.

### Hoặc khởi chạy thủ công bằng Python
```bat
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

*(Mặc định Flask chạy ở chế độ production không bật debug; chỉ đặt `LEARNING_MASTER_DEBUG=1` khi phát triển.)*

---

## ⚔️ Cách Vào Cuộc (Usage / Gameplay Loop)

1. **Thiết lập Thành Bang:** Tạo danh sách **Lĩnh vực / Môn học** ở thanh bên trái và dán link Gemini mặc định trong **Cài đặt Gemini**.
2. **Nạp Tri Thức:**
   - Bấm **`+ Tạo bài học mới`** để soạn thủ công hoặc import bài giảng/chat từ Gemini.
   - Hoặc bấm **`✦ Học từ file`** để tải PDF, Word, Excel, PowerPoint, ảnh lên và cấu hình phạm vi + số câu ngay trước khi AI phân tích.
3. **Đọc Sâu & Giữ Nhịp:** Bật đồng hồ Pomodoro trên topbar, theo dõi từng mục bằng nút **Đã học / Chưa học** (có thể gỡ tạm phần đã thuộc mà vẫn giữ tiến độ), hoặc bật **Ẩn ghi chú** để tự nhẩm lại kiến thức.
4. **Thử Thách & Thăng Tước:** Tạo bộ câu hỏi ôn tập, hoàn thành toàn bộ câu hỏi và bấm **Chấm điểm** để nhận tước hiệu Phục Hưng; nếu chưa hài lòng, bấm **Làm lại** để hệ thống đưa thẳng về câu đầu tiên và leo bậc tiếp theo.
5. **Kiểm Thử Hệ Thống (Unit Tests):**
   ```bat
   test_learning_master.bat
   ```
   Hoặc chạy trực tiếp bằng unittest:
   ```bat
   ".venv\Scripts\python.exe" -m unittest discover -s tests -v
   ```

---

## 🏛️ Cấu Trúc Xưởng Chế Tác (Project Structure)

```text
e:\Learning Master\
├── app.py                        # Máy chủ Flask, API bài học, file-study, Gemini & media session
├── requirements.txt              # Danh sách thư viện Python (Flask, winsdk / winrt)
├── start_learning_master.bat     # Script khởi chạy nhanh một chạm trên Windows
├── test_learning_master.bat      # Script chạy bộ unit test tự động
├── config.json                   # Cấu hình cục bộ (API key, model, bookmark đọc dở - không commit)
├── templates/
│   └── index.html                # Khung giao diện CODEX REGIA — Royal Studiolo
├── static/
│   ├── style.css                 # Hệ thống giao diện Phục Hưng × Metaphor, Space Black & Light Mode
│   └── app.js                    # Logic Grimoire, Markdown/LaTeX parser, Pomodoro, Quiz & Rank
├── data/
│   ├── study_notes.json          # Cơ sở dữ liệu bài học, ghi chú, quiz & tiến độ cục bộ
│   ├── uploads/                  # Tài liệu & ảnh đính kèm theo từng bài học
│   └── file_study_sessions/      # Kho đáp án riêng cho các phiên luyện tập từ file
└── tests/                        # Bộ kiểm thử đơn vị (unittest)
```

> **Bảo mật dữ liệu:** `config.json` và toàn bộ thư mục `data/` đều được giữ cục bộ trên máy và nằm trong `.gitignore` — không bao giờ chia sẻ hay commit API key cá nhân lên kho lưu trữ công khai.

---

## 🤝 Lời Hiệu Triệu & Đóng Góp (Contributing & Closing)

Ngọn lửa Phục Hưng chỉ thực sự bùng sáng khi có những người bạn đồng hành cùng mài giũa từng chi tiết. Nếu bạn phát hiện lỗi hiển thị, muốn đề xuất thêm loại tài liệu mới, hay muốn tinh chỉnh trải nghiệm của cuốn Grimoire này:
- Mở issue hoặc gửi Pull Request mô tả rõ bước tái hiện và thay đổi đề xuất.
- Chạy `test_learning_master.bat` trước khi gửi thay đổi để đảm bảo mọi mạch logic cũ vẫn vận hành trơn tru.

**Chúc bạn giữ vững nhịp học mỗi ngày và sớm đăng quang ngôi vị *Imperatore del Rinascimento* trong khu vườn tri thức của chính mình!** 👑
