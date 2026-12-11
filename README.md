# ⚜️ CODEX REGIA — Royal Studiolo
### *Khi Thư Viện Hoàng Gia Thời Phục Hưng Thức Tỉnh Thành Một Cuốn Grimoire Sống Động*

> **"Tri thức không phải những trang giấy ngủ yên — đó là ngọn lửa khai phóng giữa thành Florence, nơi mỗi bài giảng là một bản thảo cổ, mỗi bài kiểm tra là một nghi thức phong tước, và chính bạn là vị Quân Vương kiến tạo nên đế chế học thuật của riêng mình."**

**CODEX REGIA — Royal Studiolo** (*Learning Master*) là ứng dụng web học tập cá nhân chạy hoàn toàn cục bộ trên máy tính bằng **Python (Flask)** và **HTML/CSS/JavaScript thuần**. Lấy cảm hứng từ vẻ lộng lẫy của **Thời kỳ Phục Hưng Ý (thế kỷ XV–XVI)** giao thoa cùng đường nét hình học sắc sảo, huyền thuật của **Metaphor: ReFantazio**, ứng dụng biến từng buổi tự học thường ngày thành một hành trình chinh phục đầy khí thế — nhưng vẫn giữ trọn sự tối giản, độ tương phản cao và kỷ luật bảo vệ dữ liệu tuyệt đối.

---

## 📜 Lời Tựa: Thánh Đường Tri Thức Của Riêng Bạn (Prologue)

Trong thế giới của **CODEX REGIA**, mọi mảnh ghép tri thức — từ đoạn code Python OOP, công thức Thống kê LaTeX, cho tới bảng chia động từ Tiếng Ý hay tập tài liệu PDF/Word/Excel hàng chục trang — đều được quy tụ về một **Studiolo Hoàng Gia** duy nhất:

- **Bảo mật & Tự chủ tuyệt đối:** Toàn bộ bài học, ghi chú, tệp đính kèm và lịch sử ôn tập được lưu ngay trên máy dưới dạng JSON (`data/study_notes.json`) — dễ sao lưu, không phụ thuộc đám mây.
- **Kỷ luật thép chống mất dữ liệu:** Mọi bài học mặc định mở ở **Chế độ Chỉ Đọc (`Read-Only Lock`)**; muốn chỉnh sửa phải bấm **Mở khóa sửa**, và mọi thao tác xóa đều đi qua hộp thoại xác nhận đồng bộ giao diện hoàng gia (**`#codex-confirm-modal`** hoặc **xác nhận 2 bước** khi xóa bài học).

---

## 🗺️ Tứ Đại Bản Vẽ Hoàng Gia (Quest Overview & Key Features)

### 🏛️ Bản Vẽ I: Phòng Trưng Bày Phục Hưng & Cuốn Grimoire Sống Động
- **10 Tuyệt Tác Phục Hưng & 10 Danh Ngôn Bất Hủ:** Mỗi lần mở **Trang Bìa Hoàng Gia (`Codex Cover`)**, bạn được chào đón bởi một kiệt tác tranh ngang (của *Raffaello, Botticelli, Michelangelo, Leonardo da Vinci, Paolo Veronese, Tiziano, Hans Holbein, Pieter Bruegel, Giorgione*) cùng trích dẫn song ngữ đã xác thực nguồn từ *da Vinci, Machiavelli, Dante, Seneca, Cicero, Galileo Galilei, Erasmus, Montaigne, Francis Bacon, Petrarch* — tự động tải và cache ảnh chân dung/tranh cục bộ qua `/api/painting/<slug>` & `/api/portrait/<slug>`.
- **Hiệu Ứng Lật Trang & Thanh Định Vị (`Folio Breadcrumb`):** Chuyển cảnh mượt mà giữa Trang Bìa, Bài học và Chế độ Sửa; thanh định vị luôn hiển thị `← Trang bìa › Môn học › Bài học`, kèm **Huy hiệu Tước Hiệu Phục Hưng** đã đạt, trạng thái `Đã ôn / Chưa ôn`, `Chỉ đọc / Đang sửa`, và thanh **Lộ trình · Folio** bên lề trái.
- **Bền Bỉ Qua Mọi Lần Refresh (`F5 Persistence`):** Trạng thái bài học đang mở (`#lesson=...` / `#cover`) và vị trí cuộn được tự động ghi nhớ — nhấn **F5** không bao giờ bị văng về Trang Bìa.
- **Không Gian Đọc Tối Ưu:** Hỗ trợ **Space Black (Dark Mode) / Light Mode**, cỡ chữ `Nhỏ / Vừa / Lớn`, nút **Ẩn ghi chú** để tự nhẩm bài, đồng hồ Pomodoro cộng EXP (*Novice Scribe → Grand Magister*), chuỗi ngày học (`Streak`), đồng hồ thời gian thực **`HH:MM:SS`** trên topbar, và widget hiển thị nhạc nền đang phát qua **Windows Media Session**.

### ✍️ Bản Vẽ II: Trình Biên Dịch Học Thuật Chuẩn Xác
- Hỗ trợ **Markdown chuyên sâu**, bảng biểu nhiều dòng nhập từ Gemini (tự gộp ô xuống dòng và xử lý thẻ `<br>`), in nghiêng lồng trong in đậm (`**... (*...*)**`), khối code kèm nút **Copy code**, và công thức toán **LaTeX / MathJax**.
- Tự động chuẩn hóa các ký hiệu mũi tên `$\rightarrow$`, `$\leftarrow$`, `$\leftrightarrow$`, `$\Rightarrow$` (kể cả khi Gemini đặt nhầm vào trong `` `code` ``) thành mũi tên sắc nét `→`, `←`, `↔`, `⇒`.
- Theo dõi **Tiến độ từng phần (`#study-sections`)**: đánh dấu từng mục *Đã học / Chưa học*, gỡ tạm phần đã thuộc khỏi nội dung chính mà vẫn bảo toàn tiến độ để khôi phục bất kỳ lúc nào.

### ✦ Bản Vẽ III: Lò Rèn Tài Liệu (`✦ Học từ file`) & Kho Lưu Trữ (`Archivio`)
- Gộp gọn thành **1 luồng duy nhất** mạnh mẽ: tải lên **PDF, ảnh, DOCX, XLSX, PPTX và file văn bản** (tối đa `25 MB`), xem trước trực tiếp ngay trên trang và quản lý tập trung trong **Kho tài liệu** (lọc theo lĩnh vực, loại nội dung, ngày tải lên).
- Ngay khi tải file lên, bảng cấu hình mở ra cho phép bạn chọn **Dạng nội dung** (*Tự nhận dạng / Lý thuyết / Bài tập / Kết hợp*), **Số câu (`3–20`)**, **Mức độ**, và **Phạm vi / Trọng tâm tùy chọn**.
- AI nhận diện chủ đề từ nội dung thật, giảng giải **Phần I (Lý thuyết)** trước khi mở **Phần II (Bài luyện tập)**. Hỗ trợ giới hạn đầu ra lớn (`24576` tokens, tự động thử lại `32768` nếu chạm ngưỡng `MAX_TOKENS`) và giữ đáp án tách biệt hoàn toàn trong `data/file_study_sessions/`.

### ⚡ Bản Vẽ IV: Đấu Trường Tri Thức & Nghi Thức Phong Tước 6 Bậc
- **Tạo Đề Ôn Siêu Tốc Từ Bài Học Gemini (`✦ Tạo câu hỏi ôn tập`):**
  1. **Bước 1 (0ms chờ):** Chọn số lượng (`5 / 8 / 12 / 15` hoặc **tùy chỉnh từ `1–50` câu**), độ sâu và trọng tâm riêng để nhận **Prompt hoàn chỉnh** chỉ với 1 nút bấm **Copy Prompt**.
  2. **Bước 2 (Tức thì):** Dán JSON trả về từ Gemini vào khung nhận đề (hoặc dùng tùy chọn phụ **⚡ Tạo qua API**). Hệ thống **tự động xáo trộn ngẫu nhiên 4 lựa chọn A/B/C/D** bằng thuật toán Fisher-Yates để loại bỏ hoàn toàn tình trạng đáp án luôn rơi vào câu A.
- **Nghi Thức Phong Tước Phục Hưng (áp dụng cho cả Bài từ File & Bài từ Gemini):**
  Ngay khi bấm **Chấm điểm**, trang tự động cuộn mượt lên **Bảng Vàng Phong Tước** và sắc phong tước hiệu theo tỷ lệ điểm:

| Tỷ lệ chính xác | Tước hiệu Hoàng Gia | Huy hiệu |
| :--- | :--- | :---: |
| Dưới 30% | **Học Việc** (*Apprendista*) | 📜 |
| 30% – 49% | **Thị Dân** (*Cittadino*) | 🏛️ |
| 50% – 69% | **Nghệ Nhân** (*Artigiano*) | 🎨 |
| 70% – 84% | **Học Giả** (*Umanista*) | ✒️ |
| 85% – 94% | **Bậc Thầy** (*Maestro*) | ⚜️ |
| 95% – 100% | **Hoàng Đế Phục Hưng** (*Imperatore del Rinascimento*) | 👑 |

- Kèm **Thanh Tiến Trình Thăng Cấp** tính chính xác còn thiếu bao nhiêu câu để lên bậc tiếp theo, nút **Làm lại** cuộn thẳng về `CÂU 01`, và nút **`✓ Đã hiểu — hoàn tất & học bài tiếp`** ở cuối bài để xác nhận hoàn thành và bước sang thử thách kế tiếp.

---

## 🎒 Chuẩn Bị Hành Trang (Installation & Setup)

### Yêu cầu hệ thống (Loadout)
- **Hệ điều hành:** Windows (tính năng Windows Media Session cần Windows 10 bản 1809 trở lên).
- **Python:** `3.10` trở lên.
- **Tùy chọn AI & Media:** Gemini API Key (nhập tại **Cài đặt Gemini** hoặc biến môi trường `GEMINI_API_KEY`). Cần Internet để tải MathJax và cache ảnh Wikimedia/Wikipedia lần đầu.

### Khởi hành một chạm (1-Click Launch)
Chạy trực tiếp file batch tại thư mục gốc dự án:

```bat
start_learning_master.bat
```

Script tự động tìm Python 3.10+, dựng `.venv`, đồng bộ gói trong `requirements.txt` (`Flask`, `winsdk` cho Python `< 3.11` hoặc `winrt-Windows.Media.Control` cho Python `3.11+`), rồi mở server tại `http://127.0.0.1:5000`. Hãy giữ cửa sổ terminal chạy nền trong lúc học.

### Hoặc khởi chạy thủ công bằng Python
```bat
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

*(Flask chạy ở chế độ production mặc định; đặt `LEARNING_MASTER_DEBUG=1` chỉ khi cần bật debug/reloader lúc phát triển.)*

---

## ⚔️ Vòng Lặp Chinh Phục (Usage / Gameplay Loop)

1. **Dựng Thành Bang:** Tạo các **Lĩnh vực / Môn học** ở thanh bên trái và lưu link chat Gemini mặc định trong **Cài đặt Gemini**.
2. **Nạp Bản Thảo:** Bấm **`+ Tạo bài học mới`** để import bài giảng/chat từ Gemini, hoặc bấm **`✦ Học từ file`** để tải tài liệu và cấu hình số câu/phạm vi ôn tập.
3. **Tu Luyện Tập Trung:** Bật đồng hồ Pomodoro trên topbar, đánh dấu hoàn thành từng mục kiến thức, hoặc bật **Ẩn ghi chú** để tự kiểm tra trí nhớ.
4. **Thí Luyện & Đăng Quang:** Tạo bộ câu hỏi ôn tập, nộp bài để nhận **Tước hiệu Phục Hưng**, rà soát giải thích chi tiết hoặc bấm **Làm lại** để leo thẳng lên **Hoàng Đế Phục Hưng**, rồi bấm **`✓ Đã hiểu — hoàn tất & học bài tiếp`**.
5. **Kiểm Thử Xưởng Chế Tác (Unit Tests):**
   ```bat
   test_learning_master.bat
   ```
   Hoặc chạy trực tiếp:
   ```bat
   ".venv\Scripts\python.exe" -m unittest discover -s tests -v
   ```

---

## 🏛️ Cấu Trúc Xưởng Chế Tác (Project Structure)

```text
e:\Learning Master\
├── app.py                        # Máy chủ Flask, API bài học, file-study, Gemini, Wikipedia cache & media
├── requirements.txt              # Danh sách thư viện Python (Flask, winsdk / winrt)
├── start_learning_master.bat     # Script khởi chạy nhanh một chạm trên Windows
├── test_learning_master.bat      # Script chạy bộ kiểm thử đơn vị (unittest)
├── config.json                   # Cấu hình cục bộ (API key, model, link Gemini, bookmark - không commit)
├── CHANGELOG.md                  # Nhật ký kiểm thử & nâng cấp 4 pha
├── templates/
│   └── index.html                # Giao diện CODEX REGIA — Royal Studiolo
├── static/
│   ├── style.css                 # Hệ thống thiết kế Phục Hưng × Metaphor, Space Black & Light Mode
│   └── app.js                    # Logic Grimoire, Markdown/LaTeX parser, Quiz Shuffle, Rank & Pomodoro
├── data/
│   ├── study_notes.json          # Kho bài học, ghi chú, quiz & tiến độ cục bộ
│   ├── uploads/                  # Tài liệu & ảnh đính kèm theo từng bài học
│   ├── paintings/                # Cache cục bộ tranh Phục Hưng & chân dung danh nhân
│   └── file_study_sessions/      # Đáp án riêng của các phiên luyện tập từ file
└── tests/                        # Bộ kiểm thử đơn vị (unittest)
```

> **Cam kết bảo mật:** `config.json` và thư mục `data/` đã được đưa vào `.gitignore` để bảo vệ API key và dữ liệu học tập cá nhân của bạn.

---

## 🤝 Lời Hiệu Triệu (Contributing & Closing)

Mỗi kiệt tác đều cần những người thợ mài giũa không ngừng. Nếu bạn muốn bổ sung thêm tính năng, tinh chỉnh giao diện hay tối ưu thuật toán phân tích:
- Hãy chạy `test_learning_master.bat` trước khi gửi thay đổi để đảm bảo mọi mạch logic cốt lõi vẫn vận hành hoàn hảo.
- Gửi mô tả chi tiết luồng tái hiện khi báo lỗi để giữ cho cuốn Grimoire luôn sắc bén và không lỗi vặt.

**Chúc ngọn lửa tri thức trong *Royal Studiolo* của bạn luôn rực sáng — hãy tiến bước và khắc tên mình lên ngai vàng *Imperatore del Rinascimento*!** 👑⚜️
