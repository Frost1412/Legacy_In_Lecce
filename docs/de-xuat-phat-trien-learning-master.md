# Đánh giá hệ thống và đề xuất phát triển Learning Master

> **Cập nhật 25/12/2026:** các mục 1–6 (P0 và P1), tìm không dấu và giữ đồng hồ khi tải lại đã làm xong. **Lịch ôn và lịch sử theo bài** cũng đã có. Xem [Đợt 3 và Đợt 4 trong báo cáo giao diện](bao-cao-dai-tu-giao-dien.md). Phần dưới giữ nguyên hiện trạng tại thời điểm đánh giá.

Learning Master đã đủ cho **một quy trình tự học cá nhân trọn vẹn**. Có thể lưu bài và tài liệu, viết ghi chú, đọc tiếp đúng chỗ, tạo câu hỏi, tự chấm và nhập nội dung từ Gemini. Bản sắc Codex Regia hiện rõ ở trang bìa, Sổ học và màn kết quả. Giai đoạn tiếp theo nên tập trung bảo toàn công sức người học, giúp họ quay lại đúng việc cần làm, rồi bổ sung lịch ôn.

Ba việc có giá trị cao nhất là **lưu bản nháp và chống ghi đè**, **giữ bộ sưu tập Gemini đến khi lưu bài thành công**, và **sao lưu lẫn khôi phục cả thư phòng**. Sau đó, lịch ôn và lịch sử làm bài là nhóm tính năng mới đáng ưu tiên nhất.

## Phạm vi và kết quả kiểm thử

Đánh giá trên commit `f6615bb`. Tôi xem mã hiện tại, chạy **41/41 bài kiểm thử Python**, thao tác trên Edge ở **320, 390, 768, 861 và 1440 px**, kiểm tra Flask với dữ liệu mẫu và chạy service worker thật của Royal Import Bridge với các API trình duyệt giả lập. Hồ sơ kiểm thử tách riêng dữ liệu và cấu hình cá nhân.

| Khu vực | Kết quả kiểm thử |
| --- | --- |
| Trang bìa và Sổ học | Các độ rộng đã thử vừa khung trang. Danh mục lĩnh vực hiện đúng, menu hẹp tự đóng khi chọn bài. Tìm có dấu hoạt động. Lối tắt bài chưa ôn cập nhật bộ lọc nhưng có thể để danh sách ở trạng thái thu gọn. |
| Trình đọc và soạn bài | Dấu đọc khôi phục đúng vị trí 850 px trong bài mẫu. Lưu ghi chú rồi tải lại giữ được bản đã lưu. Có thể ẩn ghi chú để tự nhớ lại. Tải lại khi đang sửa làm mất thay đổi chưa lưu. Hai tab có thể ghi đè nhau, và hai lần bấm Lưu trong lúc chờ có thể tạo hai bài. |
| Kho tài liệu và sao lưu | Tìm theo tên và xem trước tệp văn bản được. Tải được `study_notes_backup.json`. Tệp JSON giữ thông tin tham chiếu tệp đính kèm và nội dung bài, còn tệp đính kèm nằm riêng trên đĩa. |
| Ôn từ bài đã soạn | Chọn đáp án, chấm và tải lại đều giữ kết quả đã nộp. Các lựa chọn đang làm dở trở về trạng thái trống sau khi tải lại. |
| Học từ file | Chọn tệp TXT, đặt 3 câu, nhận lý thuyết, làm bài và chấm 100% trong một lượt thử với Gemini giả lập. Bộ kiểm thử hiện có cũng kiểm tra đọc dữ liệu DOCX/XLSX, lỗi quá thời gian và dọn đáp án của phiên cũ khi tạo lại đề. |
| Royal Import Bridge | Kiểm thử Python xác nhận ghép nối, thứ tự phản hồi, lưu ảnh và xử lý phiên hết hạn. Khi mô phỏng trình duyệt từ chối mở tab, máy chủ đã tạo phiên nhập nhưng bộ sưu tập trong extension đã chuyển từ 2 mục về 0. |
| Chế độ cục bộ | Chặn yêu cầu ra ngoài máy, vẫn mở và đọc được Markdown. Trình dựng công thức MathJax chưa có khi CDN bị chặn. |
| Cỡ chữ, màu nền và Pomodoro | Đổi được cỡ lớn và giao diện tối. Ở 320, 390 và 1440 px, thanh công cụ vẫn trong khung ngang. Đồng hồ chạy đến 24:59, sau khi tải lại bắt đầu ở 25:00. |

Gemini API live, cấu trúc trang Gemini đang triển khai và Windows Media trên phiên thật nằm ngoài lần kiểm thử này. Chất lượng giáo án do mô hình tạo trên tài liệu thực cần được đánh giá bằng một bộ tài liệu đại diện riêng. Các kết quả trên tập trung vào hành vi ứng dụng và khả năng bảo toàn dữ liệu.

## Phát hiện cần xử lý

### P0 · Bảo vệ dữ liệu đang làm

1. **Bản nháp thường chưa được giữ.** Tôi sửa ghi chú, tải lại trang và thấy bản đã lưu vẫn còn, phần vừa gõ biến mất. Trắc nghiệm đang làm dở cũng mất lựa chọn sau khi tải lại, trong khi kết quả đã nộp được giữ. Luồng nhập Bridge có bản nháp riêng theo phiên. Đề xuất mở rộng tự lưu bản nháp sang soạn bài thường và bài đang làm, có nhãn thời điểm lưu và tùy chọn khôi phục. Đáp án nháp cần gắn với phiên hoặc phiên bản bộ đề để tránh áp vào bộ đề mới. [Luồng bản nháp và biểu mẫu](../static/app.js)
2. **Lưu ở hai tab có thể làm mất thay đổi.** Tôi mở cùng một bài ở hai tab, sửa nội dung trong tab A rồi chỉ sửa ghi chú trong tab B. Sau khi tab B lưu, nội dung mới của tab A biến mất. Một thử nghiệm khác gửi hai thao tác bấm Lưu khi phản hồi đang chậm và tạo hai bài giống nhau. Đề xuất gửi phiên bản bài mà người dùng bắt đầu sửa, phát hiện xung đột và cho xem hai bản. Vô hiệu hóa nút khi đang lưu và dùng mã yêu cầu cho thao tác tạo bài để một lần thử lại vẫn cho ra một bài. [Luồng Lưu](../static/app.js) · [API tạo và cập nhật bài](../app.py)
3. **Bridge xóa bộ sưu tập quá sớm.** Phiên nhập trên máy chủ được tạo trước khi bài học được lưu. Service worker dọn bộ sưu tập trước khi mở tab duyệt. Trong phép thử mở tab thất bại, hai phản hồi biến mất khỏi popup còn nội dung đang nằm trong một phiên chờ có thời hạn. Đề xuất giữ bản chụp bộ sưu tập có thể mở lại hoặc thử lại. Chỉ dọn các mục thuộc bản chụp sau khi ứng dụng xác nhận đã lưu. Các mục được thêm sau lúc bấm nhập tiếp tục ở bộ sưu tập. [Service worker](../gemini-codex-bridge/background/service-worker.js) · [Vòng đời phiên nhập](../import_bridge.py)

### P1 · Khôi phục dữ liệu và làm rõ cách điều hướng

4. **Tách “Xuất bài học JSON” khỏi “Sao lưu thư phòng”.** Nút hiện tại giúp lấy nhanh dữ liệu bài học. Tình huống mất thư mục dự án cần một bản gồm bài, ghi chú, tệp đính kèm, ảnh đã nhập và đáp án Học từ file. Đề xuất gói sao lưu có phiên bản, màn xem trước khi khôi phục, và xác nhận trước khi thay dữ liệu hiện có. Đưa khóa Gemini và thông tin ghép nối vào lựa chọn riêng. Tiêu chí nghiệm thu là khôi phục từ gói vào một bản cài trống, mở lại được tài liệu và chấm lại được bài mẫu. [API xuất hiện tại](../app.py) · [Hướng dẫn sao lưu hiện tại](../README.md#vii-hầm-lưu-trữ-dữ-liệu-và-sao-lưu)
5. **Lối tắt phải đưa người dùng đến kết quả.** Bấm vào số bài chưa ôn trên trang bìa lúc Sổ học thu gọn cho ra thông báo đã lọc, nhưng danh sách vẫn ẩn và ở trạng thái `inert`. Đề xuất mở Sổ học, hiện bộ lọc đang dùng và đưa focus đến dòng đầu tiên hoặc trạng thái rỗng. Áp dụng cùng quy tắc cho lối tắt Đang ghim và giá trị tiến độ theo môn. [Điều hướng trên trang bìa](../static/app.js)
6. **Hoàn thiện thao tác bàn phím trong hộp thoại.** Kho tài liệu đặt focus đúng vào ô tìm và trả focus về nút mở khi bấm Escape. Tôi cũng tái hiện được việc bấm Tab vòng ra nút thanh bên trong lúc hộp thoại còn mở. Đề xuất dùng chung cơ chế quản lý focus, giữ Tab trong hộp thoại đang mở và trả focus đúng chỗ khi đóng. Các nút lọc trạng thái bài nên công bố trạng thái đang chọn theo vai trò tương ứng. [Kho tài liệu và nhóm bộ lọc](../templates/index.html)

### P2 · Cải thiện trải nghiệm hằng ngày

- **Tìm tiếng Việt có và không dấu.** Với bài “Phối cảnh và ánh sáng”, `Phối cảnh` cho 1 kết quả, `phoi canh` cho 0. Nên chuẩn hóa cả dấu và chữ `đ`, xếp tên khớp chính xác trước nội dung khớp gần đúng, rồi dùng cùng cách tìm trong danh sách bài và kho tài liệu. [Bộ lọc bài](../static/app.js)
- **Dùng từ chính xác cho Gemini.** Chấm trạng thái “Đã kết nối Gemini API” hiện dựa vào việc có khóa đã cấu hình. Nên hiện “Đã cấu hình” và cho kiểm tra kết nối riêng khi cần. Với thao tác soạn kéo dài, hiển thị rõ file/bài đang xử lý và đường quay về kết quả. [Trạng thái trên giao diện](../static/app.js) · [API cài đặt](../app.py)
- **Tăng độ ổn định khi học không có mạng.** Markdown và dữ liệu ở máy đã dùng được trong lượt chặn mạng. Nếu công thức là nội dung thường dùng, nên đóng gói bản MathJax phù hợp hoặc thông báo trạng thái thiếu bộ dựng và vẫn hiển thị cú pháp gốc rõ ràng. [Nguồn tải MathJax](../templates/index.html)
- **Tiếp tục phiên tập trung sau khi tải lại.** Cỡ chữ, chủ đề và thời lượng đặt trước có thể lưu giữa các lần mở. Đồng hồ đang chạy quay về thời lượng ban đầu khi tải lại. Nếu thêm tiếp tục phiên, lưu thời điểm kết thúc và ghi một lần hoàn thành cho mỗi phiên. [Đồng hồ và tùy chọn cục bộ](../static/app.js)

## Hướng thiết kế đề xuất

| Màn hình | Giữ lại | Chỉnh có mục tiêu |
| --- | --- | --- |
| Trang bìa | Tranh, typography, màu đỏ son và xanh mực, nút tiếp tục bài | Đưa việc cần làm gần tiêu đề hơn. Khi có lịch ôn, hiện số bài đến hạn và một lối vào rõ ràng. Trên điện thoại ưu tiên việc học ngay trong khung đầu rồi tới tiến độ và góc trưng bày. |
| Sổ học | Menu tạo bài, học từ file, kho tài liệu, bộ lọc và trạng thái ghim | Hiện rõ bộ lọc đang áp dụng và lối bỏ lọc. Giữ vị trí của thanh tìm khi danh sách dài. |
| Trình đọc | Nền đọc sáng/tối, tranh đầu bài, Lộ trình Folio, ghi chú riêng | Đặt **Mở khóa sửa** và **Đánh dấu đã ôn** ở nhóm thao tác chính. Gom các lối tới ghi chú, tài liệu, ôn tập và Gemini vào điều hướng nội bộ. Thêm mục lục đầy đủ cho bài dài. Folio hiện chọn tối đa 5 tiêu đề nội dung để hiển thị trên đường tiến độ. |
| Phần luyện tập | Các bước lý thuyết, luyện tập, kết quả và giải thích | Dùng cùng vị trí cho số câu đã làm, trạng thái bản nháp, nút nộp và nút xem lời giải ở hai loại trắc nghiệm. Giữ mỹ thuật phong tước cho trạng thái kết quả. |
| Royal Import Bridge | Nhập nhanh, Bộ sưu tập, sắp xếp và tác vụ trong Gemini | Hiện ba trạng thái dễ hiểu trong cùng luồng **Đã gửi → Đang duyệt → Đã lưu**. Khi mở tab thất bại, popup có hành động mở lại phiên và giữ được nội dung. |

Giao diện có đủ cá tính để tiếp tục phát triển trên bố cục hiện tại. Phần cần thiết kế lại là thứ tự ưu tiên tác vụ, phân cấp đầu bài và cách báo trạng thái. Ảnh đối chiếu của lần đại tu trước cung cấp mốc tham chiếu cho phần hình ảnh. [Báo cáo giao diện](bao-cao-dai-tu-giao-dien.md)

Điểm cần chỉnh rõ nhất trên điện thoại là khoảng cách tới nội dung. Với chế độ tối và cỡ chữ lớn, tiêu đề nội dung đầu tiên của bài mẫu bắt đầu ở khoảng **907 px** trên màn hình **390 × 844**, và khoảng **991 px** trên màn hình **320 × 700**. Các nút vẫn nằm trong chiều ngang màn hình. Có thể đưa câu văn đầu vào gần đầu bài bằng cách thu gọn nhóm Gemini và thao tác ít dùng, đồng thời giữ tiêu đề và lối vào ghi chú hiển thị rõ.

Về bảo trì, ứng dụng đang gom nhiều luồng trong một tệp JavaScript và xếp nhiều lớp theme trong CSS. Có thể giữ Flask và dữ liệu cục bộ trong khi cải thiện cơ chế lưu, rồi tách dần các phần soạn bài, trắc nghiệm và thư viện khi sửa đến. Bổ sung kiểm thử trình duyệt cho các tình huống P0 sẽ giúp thay đổi giao diện mà vẫn kiểm tra được những hành vi người dùng đang dựa vào.

## Tính năng còn thiếu đáng đầu tư

| Thứ tự | Tính năng | Phiên bản đầu tiên đủ dùng |
| --- | --- | --- |
| 1 | **Khôi phục bản nháp và chống mất thay đổi** | Tự lưu nội dung nháp, giữ lựa chọn trắc nghiệm, xử lý hai tab và thao tác lưu lặp. |
| 2 | **Sao lưu và khôi phục trọn bộ** | Tạo gói cục bộ từ màn Công cụ, xem trước dữ liệu sẽ phục hồi, khôi phục được sang bản cài trống. |
| 3 | **Lịch ôn và lịch sử theo bài** | Hàng chờ đến hạn ở Bàn học hôm nay, khả năng lên lại lịch từ kết quả, lưu điểm và ngày của nhiều lượt. Các trạng thái nên phân biệt “chưa học”, “đã ôn lần đầu” và “đến hạn ôn lại”. Hiện hệ thống có `completed`, điểm lần gần nhất và tiến độ theo phần. |
| 4 | **Tập câu sai** | Sau khi có lịch sử, gom câu sai và dẫn về phần lý thuyết tương ứng. Dùng bộ câu hỏi hiện có để thử trước khi thêm quy trình tải hoặc tạo đề mới. |
| 5 | **Hoàn thiện điều hướng và đọc offline** | Tìm không dấu, mục lục bài dài, kiểm soát focus, đọc công thức thiếu mạng và cân nhắc tiếp tục Pomodoro sau khi tải lại. |

Chốt theo ba đợt. Đợt đầu xử lý an toàn lưu bài và nhập. Đợt hai hoàn thiện sao lưu, điều hướng và bàn phím. Đợt ba thêm lịch ôn và lịch sử, sau đó xem tần suất dùng để quyết định có cần tập câu sai, flashcard theo lịch hoặc thống kê chi tiết. Đồng bộ nhiều thiết bị và tài khoản là các lựa chọn có thể đánh giá sau khi quy trình lưu, sao lưu và khôi phục cục bộ đã ổn định.

## Điều kiện nghiệm thu cho đợt đầu

- Mất mạng, đóng tab hoặc tải lại vẫn tìm được bản nháp cuối và biết nó đã được lưu lúc nào.
- Tab B phát hiện bài đã đổi từ tab A, cho người dùng chọn cách xử lý và giữ cả hai nội dung để đối chiếu.
- Bấm Lưu hai lần chỉ tạo một bài. Thử lại sau phản hồi bị mất vẫn dẫn về cùng bài.
- Bridge giữ được nội dung khi tab mở thất bại hoặc khi người dùng quay lại duyệt sau. Bản chụp nhập được dọn sau khi bài thật sự lưu thành công.
- Kiểm thử hồi quy bao phủ sửa bài, đính kèm, tạo lại bộ đề, chấm bài và nhập Gemini vẫn đạt.
