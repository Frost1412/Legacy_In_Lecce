# ⚜️ CODEX REGIA — Royal Studiolo
### *The Living Renaissance Grimoire for Sovereign Scholars & Lifelong Mastery*

> **"Tri thức chân chính không bao giờ khuất phục trước sự lãng quên. Giữa thánh đường của những trang bản thảo cổ và ánh hào quang hình học của thời đại mới, *CODEX REGIA* biến từng giờ tự học đơn độc thành một cuộc viễn chinh vương giả — nơi mọi môn học đều có thể được rèn giũa, thử thách và đăng quang."**

**CODEX REGIA — Royal Studiolo** (*Learning Master*) là một không gian học tập độc lập, chạy hoàn toàn cục bộ trên máy tính bằng **Python (Flask)** và **HTML/CSS/JavaScript thuần**. Lấy cảm hứng từ vẻ lộng lẫy uy nghiêm của **Thời kỳ Phục Hưng Ý (thế kỷ XV–XVI)** hòa quyện cùng mỹ học hình học sắc sảo, huyền thuật của **Metaphor: ReFantazio**, dự án mang đến một **cuốn Grimoire sống động** dành cho bất kỳ ai theo đuổi tri thức chuyên sâu — từ khoa học, ngoại ngữ, nhân văn cho đến kỹ thuật và nghiên cứu học thuật.

---

## 👑 Khai Mở Thánh Đường Tri Thức (Prologue)

Khác với những ứng dụng ghi chú rời rạc hay các nền tảng đám mây khép kín, **CODEX REGIA** đặt toàn bộ quyền làm chủ vào tay người học:

- **Chủ quyền dữ liệu tuyệt đối:** Mọi bài giảng, ghi chú, tệp tài liệu và lịch sử rèn luyện đều được lưu cục bộ bằng JSON (`data/study_notes.json`) — minh bạch, dễ sao lưu, bền vững theo thời gian.
- **Kỷ luật thép bảo vệ bản thảo (`Read-Only Lock`):** Mọi bài học mặc định mở ở **Chế độ Chỉ Đọc**, ngăn chặn hoàn toàn mọi thao tác gõ nhầm hay xóa nhầm. Chỉ khi bấm **Mở khóa sửa**, biểu mẫu chỉnh sửa mới mở ra; và mọi hành động xóa bỏ đều đi qua hộp thoại xác nhận đồng bộ giao diện hoàng gia (**`#codex-confirm-modal`** hoặc **xác nhận 2 bước**).

---

## 🗺️ Tứ Đại Tuyệt Kỹ Hoàng Gia (Quest Overview & Key Features)

### 🏛️ Chương I: Phòng Trưng Bày Phục Hưng & Cuốn Grimoire Sống Động
- **10 Tuyệt Tác Hội Họa & 10 Danh Ngôn Bất Hủ:** Mỗi lần mở **Trang Bìa Hoàng Gia (`Codex Cover`)**, không gian chào đón bạn bằng một kiệt tác tranh ngang kinh điển (của *Raffaello, Botticelli, Michelangelo, Leonardo da Vinci, Paolo Veronese, Tiziano, Hans Holbein, Pieter Bruegel, Giorgione*) song hành cùng trích dẫn đã xác thực nguồn từ *da Vinci, Machiavelli, Dante, Seneca, Cicero, Galileo Galilei, Erasmus, Montaigne, Francis Bacon, Petrarch* — tự động tải và lưu cache cục bộ qua `/api/painting/<slug>` & `/api/portrait/<slug>`.
- **Chuyển Cảnh Lật Trang & Thanh Định Vị (`Folio Breadcrumb`):** Hiệu ứng chuyển trang mượt mà giữa Trang Bìa, Nội dung bài học và Chế độ Chỉnh sửa; thanh định vị luôn hiển thị `← Trang bìa › Lĩnh vực › Bài học`, tích hợp **Huy hiệu Tước Hiệu Phục Hưng**, trạng thái `Đã ôn / Chưa ôn`, `Chỉ đọc / Đang sửa`, và thanh **Lộ trình · Folio** bên lề trái.
- **Bền Bỉ Qua Mọi Lần Tải Lại (`F5 Persistence`):** Tự động ghi nhớ bài học đang mở (`#lesson=...` / `#cover`) và vị trí đọc dở — nhấn **F5** vẫn giữ nguyên đúng trang sách đang nghiên cứu.
- **Môi Trường Đọc Tối Thượng:** Chuyển đổi tức thì giữa **Space Black (Dark Mode)** và **Light Mode**, 3 cỡ chữ (`Nhỏ / Vừa / Lớn`), chế độ **Ẩn ghi chú** để tự khảo bài, đồng hồ Pomodoro cộng EXP (*Novice Scribe → Grand Magister*), chuỗi ngày học (`Streak`), đồng hồ thời gian thực **`HH:MM:SS`** trên topbar, và widget hiển thị nhạc nền đang phát qua **Windows Media Session**.

### ✍️ Chương II: Trình Biên Dịch Học Thuật Đa Năng
- Hỗ trợ **Markdown toàn diện**, bảng biểu nhiều dòng phức tạp (tự động hợp nhất ô xuống dòng và xử lý thẻ `<br>`), định dạng lồng ghép in nghiêng trong in đậm (`**... (*...*)**`), khối mã nguồn kèm nút **Copy code**, và công thức khoa học/toán học **LaTeX / MathJax**.
- Tự động chuẩn hóa các ký hiệu mũi tên LaTeX đơn lẻ (`$\rightarrow$`, `$\leftarrow$`, `$\leftrightarrow$`, `$\Rightarrow$`, kể cả khi nằm trong inline code) thành mũi tên Unicode sắc nét (`→`, `←`, `↔`, `⇒`).
- Theo dõi **Tiến độ từng phần (`#study-sections`)**: đánh dấu *Đã học / Chưa học* cho từng chương mục, cho phép gỡ tạm phần đã thành thạo khỏi giao diện đọc mà vẫn bảo toàn tiến độ để khôi phục bất cứ lúc nào.

### ✦ Chương III: Lò Rèn Tài Liệu (`✦ Học từ file`) & Kho Lưu Trữ (`Archivio`)
- Một luồng thống nhất mạnh mẽ cho mọi loại tài liệu (**PDF, ảnh, DOCX, XLSX, PPTX và tệp văn bản**, tối đa `25 MB`), hỗ trợ xem trực tiếp ngay trong ứng dụng và quản lý tập trung qua **Kho tài liệu** (lọc theo lĩnh vực, loại nội dung, thời gian tải lên).
- Ngay khi chọn tệp, bảng cấu hình cho phép bạn chủ động thiết lập **Dạng nội dung** (*Tự nhận dạng / Lý thuyết / Bài tập / Kết hợp*), **Số câu (`3–20`)**, **Mức độ**, và **Phạm vi / Trọng tâm tùy chọn**.
- AI phân tích từ nội dung thực tế của tài liệu, trình bày **Phần I (Lý thuyết hệ thống)** trước khi mở **Phần II (Bài luyện tập)**. Hỗ trợ giới hạn đầu ra mở rộng (`24576` tokens, tự động thử lại `32768` nếu chạm ngưỡng `MAX_TOKENS`) và lưu đáp án tách biệt hoàn toàn trong `data/file_study_sessions/`.

### ⚡ Chương IV: Đấu Trường Tri Thức & Nghi Thức Phong Tước 6 Bậc
- **Tạo Đề Ôn Tập Siêu Tốc Từ Bài Học (`✦ Tạo câu hỏi ôn tập`):**
  1. **Bước 1 (Tức thì, không chờ API):** Chọn số lượng (`5 / 8 / 12 / 15` hoặc **tùy chỉnh từ `1–50` câu**), độ sâu và trọng tâm riêng để nhận **Prompt hoàn chỉnh** chỉ với một cú bấm **Copy Prompt**.
  2. **Bước 2 (Chuyển hóa thành bài thi):** Dán kết quả JSON từ Gemini vào khung nhận đề (hoặc dùng tùy chọn phụ **⚡ Tạo qua API**). Hệ thống tự động **xáo trộn ngẫu nhiên 4 lựa chọn A/B/C/D** (Fisher-Yates) để đảm bảo tính thử thách công bằng, loại bỏ hoàn toàn hiện tượng dồn đáp án về một phương án cố định.
- **Nghi Thức Phong Tước Phục Hưng (áp dụng thống nhất cho cả Bài từ File & Bài từ Gemini):**
  Ngay khi bấm **Chấm điểm**, giao diện tự động cuộn mượt lên **Bảng Vàng Phong Tước** và sắc phong danh hiệu tương xứng với bản lĩnh của bạn:

| Tỷ lệ chính xác | Tước hiệu Hoàng Gia | Huy hiệu |
| :--- | :--- | :---: |
| Dưới 30% | **Học Việc** (*Apprendista*) | 📜 |
| 30% – 49% | **Thị Dân** (*Cittadino*) | 🏛️ |
| 50% – 69% | **Nghệ Nhân** (*Artigiano*) | 🎨 |
| 70% – 84% | **Học Giả** (*Umanista*) | ✒️ |
| 85% – 94% | **Bậc Thầy** (*Maestro*) | ⚜️ |
| 95% – 100% | **Hoàng Đế Phục Hưng** (*Imperatore del Rinascimento*) | 👑 |

- Đi kèm **Thanh Tiến Trình Thăng Cấp** tính chính xác còn thiếu bao nhiêu câu để chạm tước hiệu kế tiếp, nút **Làm lại** đưa thẳng về `CÂU 01`, và nút **`✓ Đã hiểu — hoàn tất & học bài tiếp`** ở cuối bài để xác nhận chinh phục trọn vẹn và tiến bước sang bài học tiếp theo.

---

## 🎒 Chuẩn Bị Hành Trang (Installation & Setup)

### Yêu cầu hệ thống (Loadout)
- **Hệ điều hành:** Windows (tính năng Windows Media Session yêu cầu Windows 10 phiên bản 1809 trở lên).
- **Python:** Phiên bản `3.10` trở lên.
- **Tùy chọn AI & Tài nguyên mạng:** Gemini API Key (cấu hình tại **Cài đặt Gemini** trên giao diện hoặc qua biến môi trường `GEMINI_API_KEY`). Cần Internet để tải MathJax và cache ảnh Wikimedia/Wikipedia ở lần đầu.

### Khởi hành một chạm (1-Click Launch)
Chạy trực tiếp tệp khởi động tại thư mục gốc của dự án:

```bat
start_learning_master.bat
```

Script tự động tìm Python 3.10+, khởi tạo môi trường ảo `.venv`, cài đặt các gói từ `requirements.txt` (`Flask`, `winsdk` cho Python `< 3.11` hoặc `winrt-Windows.Media.Control` cho Python `3.11+`), và mở ứng dụng tại `http://127.0.0.1:5000`. Giữ cửa sổ terminal chạy nền trong suốt phiên học.

### Hoặc khởi chạy thủ công bằng Python
```bat
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

*(Mặc định Flask chạy ở chế độ production; chỉ đặt `LEARNING_MASTER_DEBUG=1` khi cần debug trong quá trình phát triển.)*

---

## ⚔️ Vòng Lặp Chinh Phục (Usage / Gameplay Loop)

1. **Thiết Lập Lãnh Địa:** Tạo các **Lĩnh vực / Môn học** ở thanh bên trái và lưu liên kết phiên chat mặc định (nếu có) trong **Cài đặt Gemini**.
2. **Nạp Bản Thảo:** Bấm **`+ Tạo bài học mới`** để biên soạn hoặc nhập nội dung/hội thoại, hoặc bấm **`✦ Học từ file`** để tải tài liệu lên và cấu hình số câu, mức độ, phạm vi trước khi phân tích.
3. **Nghiền Ngẫm & Rèn Giũa:** Kích hoạt đồng hồ Pomodoro trên thanh công cụ, đánh dấu tiến độ từng phần, hoặc bật **Ẩn ghi chú** để tự kiểm tra khả năng ghi nhớ.
4. **Thử Thách & Đăng Quang:** Tạo bộ câu hỏi ôn tập, hoàn thành toàn bộ câu hỏi và bấm **Chấm điểm** để nhận **Tước hiệu Phục Hưng**; bấm **Làm lại** để bứt phá lên **Hoàng Đế Phục Hưng**, rồi bấm **`✓ Đã hiểu — hoàn tất & học bài tiếp`**.
5. **Kiểm Thử Xưởng Chế Tác (Unit Tests):**
   ```bat
   test_learning_master.bat
   ```
   Hoặc chạy trực tiếp bằng `unittest`:
   ```bat
   ".venv\Scripts\python.exe" -m unittest discover -s tests -v
   ```

---

## 🏛️ Kiến Trúc Xưởng Chế Tác (Project Structure)

```text
e:\Learning Master\
├── app.py                        # Máy chủ Flask, REST API, File-Study, Gemini, Wikipedia cache & Media Session
├── requirements.txt              # Danh sách thư viện Python (Flask, winsdk / winrt)
├── start_learning_master.bat     # Script khởi chạy nhanh một chạm trên Windows
├── test_learning_master.bat      # Script chạy bộ kiểm thử đơn vị (unittest)
├── config.json                   # Cấu hình cục bộ (API key, model, link mặc định, bookmark - không commit)
├── CHANGELOG.md                  # Nhật ký kiểm thử & nâng cấp 4 pha
├── templates/
│   └── index.html                # Giao diện CODEX REGIA — Royal Studiolo
├── static/
│   ├── style.css                 # Hệ thống giao diện Phục Hưng × Metaphor, Space Black & Light Mode
│   └── app.js                    # Logic Grimoire, Markdown/LaTeX parser, Quiz Shuffle, Rank & Pomodoro
├── data/
│   ├── study_notes.json          # Cơ sở dữ liệu bài học, ghi chú, câu hỏi & tiến độ cục bộ
│   ├── uploads/                  # Tài liệu & ảnh đính kèm theo từng bài học
│   ├── paintings/                # Cache cục bộ tranh Phục Hưng & chân dung danh nhân
│   └── file_study_sessions/      # Kho đáp án tách biệt cho các phiên luyện tập từ file
└── tests/                        # Bộ kiểm thử đơn vị tự động (unittest)
```

> **Cam kết bảo mật:** `config.json` và toàn bộ thư mục `data/` được loại trừ qua `.gitignore` để bảo vệ tuyệt đối khóa API và dữ liệu học tập cá nhân của người dùng.

---

## 🤝 Lời Hiệu Triệu (Contributing & Closing)

Mọi công trình vĩ đại đều được hoàn thiện bởi những tâm hồn đồng điệu cùng mài giũa từng chi tiết:
- Nếu bạn phát hiện lỗi hiển thị hoặc có ý tưởng nâng cấp trải nghiệm đọc — học — thi, hãy mở Issue hoặc gửi Pull Request kèm mô tả rõ ràng.
- Luôn chạy `test_learning_master.bat` trước khi đóng góp mã nguồn để đảm bảo toàn bộ mạch logic vận hành chuẩn xác.

**Hãy mở trang đầu tiên của cuốn Grimoire, thắp sáng ngọn lửa *Royal Studiolo*, và tự tay khắc tên mình lên ngai vàng *Imperatore del Rinascimento*!** 👑⚜️
