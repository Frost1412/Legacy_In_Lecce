# Codex Regia — Đại tu giao diện Learning Master

## Đợt 5 (25/12/2026): bài dài phải dễ đọc

Bài nhiều chữ đọc rất mệt và thanh tiến độ bên cạnh gần như không nhìn thấy. Một phần do màu và căn chỉnh, một phần là lỗi thật trong bộ dựng Markdown.

![Bài học dài trên nền tối, thanh tiến độ ghi rõ tên từng phần](codex-redesign/v5-reading-dark.webp)
![Bảng và danh sách trên nền giấy](codex-redesign/v5-reading-light.webp)

**Lỗi đã sửa**

- Danh sách đánh số có mục con từng hiện "1. 1. 1." và mục con bị đẩy ngang hàng mục cha. Nay số chạy liên tục, mục con lùi vào đúng chỗ. Mã, công thức và trích dẫn nằm trong mục cũng giữ nguyên vị trí.
- Chữ vừa đậm vừa nghiêng do trình duyệt tự bôi nên bị nhòe. Nay dùng đúng kiểu chữ Literata.
- Bảng nhiều cột từng làm tràn trang trên điện thoại. Nay bảng cuộn ngang trong khung riêng.
- Bài chỉ có tiêu đề `###` từng hiện đúng một mốc "Nội dung" trên thanh tiến độ. Nay mỗi tiêu đề là một mốc.

**Cách trình bày**

- Chữ nằm trong một cột giữa trang, khoảng 73 ký tự mỗi dòng, thẳng lề với tên bài. Bảng rộng được lấn đều ra hai bên.
- Chỉ còn ba giọng chữ: chữ thường dịu hơn, từ cần nhớ sáng và đậm, câu ngoại ngữ màu cát. Dòng dịch trong ngoặc lùi về màu xám. Màu sơn đỏ chỉ dành cho nét gạch dưới tiêu đề, chữ hoa đầu bài và dấu đầu dòng.
- Thanh bên là một tấm mực riêng, ghi tên từng phần. Vệt sơn đầy dần theo chỗ đang đọc, và phần hiện tại nằm trên nét cọ. Màn hẹp dùng thanh ngang phía trên, nay có đường nền rõ hơn.

Ảnh bổ sung: [bài học trên điện thoại](codex-redesign/v5-reading-mobile.webp).

### Kiểm chứng đợt 5

| Lớp kiểm thử | Kết quả |
| --- | --- |
| Danh sách, cột chữ và thanh tiến độ trên Edge | **72/72 đạt**, ở bề ngang 320–2560 px |
| Bộ kiểm thử Python | **78/78 đạt** |
| Chức năng cũ, lịch ôn, an toàn dữ liệu, extension trên Edge | **135/135**, **71/71**, **54/54**, **21/21 đạt** |
| Bố cục và tương phản | 28 trạng thái cũ và 6 trạng thái bài dài, 320–2560 px, 2 nền: không tràn ngang, không có chữ dưới ngưỡng WCAG AA mà bộ đo tính được |

Gemini và trang Gemini trong các phiên này vẫn là bản giả lập.

## Đợt 4 (25/12/2026): lịch ôn tập

Lịch đếm ngày là nhịp chính của *Metaphor: ReFantazio*, và cũng là phần Learning Master còn thiếu: bài đã ôn xong thì không bao giờ quay lại. Đợt này đưa hai điều đó vào cùng một màn.

![Lịch ôn tập: ngày qua bị gạch mực, ngày đến hạn nằm trên vệt sơn đỏ](codex-redesign/v4-calendar.webp)
![Bài đến hạn hỏi người học còn nhớ đến đâu](codex-redesign/v4-review.webp)

- **Trang bìa:** khối ngày lớn đếm ngược tới lần ôn kế tiếp và mở lịch khi bấm. Có thêm lệnh **Lịch ôn tập** và số bài đến hạn ở Bàn học hôm nay.
- **Lịch:** xem theo tháng, đi bằng phím mũi tên, dời bài sang hôm sau và hoàn tác. Ngày đã qua cho biết hôm đó ôn gì, được mấy điểm.
- **Bài học:** bài đến hạn hỏi còn nhớ đến đâu, mỗi lựa chọn ghi sẵn số ngày. Điểm trắc nghiệm cũng tự xếp lại lịch.
- **Các lần ôn:** giữ điểm và ngày của từng lần. Trước đây hệ thống chỉ nhớ lần gần nhất và mất luôn khi đổi bộ câu hỏi.

Ảnh bổ sung: [lịch trên điện thoại](codex-redesign/v4-calendar-mobile.webp).

Hai lỗi có từ trước cũng được sửa. Khi nhiều tab cùng hết giờ, một phiên tập trung có thể bị tính hai lần. Trang bìa mở qua nửa đêm vẫn hiện ngày cũ.

### Kiểm chứng đợt 4

| Lớp kiểm thử | Kết quả |
| --- | --- |
| Bộ kiểm thử Python | **78/78 đạt**, có 18 bài mới cho lịch ôn và ảnh riêng |
| Lịch ôn trên Edge | **71/71 đạt** |
| Chức năng cũ trên Edge | **135/135 đạt** |
| Bản nháp, hai tab, đồng hồ, sao lưu trên Edge | **54/54 đạt** |
| Extension thật nối với máy chủ Codex thật | **21/21 đạt** |
| Bố cục và tương phản | 28 trạng thái × 7 bề ngang (320–1920 px) × 2 nền: không tràn ngang, không có chữ dưới ngưỡng WCAG AA mà bộ đo tính được |

Gemini và trang Gemini trong các phiên này vẫn là bản giả lập.

---

## Đợt 3 (25/12/2026): không để mất phần đang làm

Đợt này xử lý sáu phát hiện P0 và P1 trong [bản đánh giá hệ thống](de-xuat-phat-trien-learning-master.md).

| Tình huống | Trước | Bây giờ |
| --- | --- | --- |
| Tải lại hoặc đóng tab khi đang viết | Mất phần chưa lưu | Bản nháp còn nguyên, có lệnh **Viết tiếp bản nháp** trên Trang bìa |
| Làm trắc nghiệm dở rồi tải lại | Mất lựa chọn | Giữ lựa chọn, gắn với đúng bộ câu hỏi |
| Hai tab sửa cùng một bài | Tab lưu sau xóa thay đổi của tab trước | Phần khác nhau tự gộp, phần trùng nhau được đưa ra đối chiếu |
| Bấm Lưu nhưng mất phản hồi, rồi bấm lại | Có thể tạo hai bài | Vẫn là một bài |
| Import bộ sưu tập nhưng tab không mở | Bộ sưu tập đã bị xóa | Giữ đến khi bài được lưu, có nút **Mở lại** |
| Mất thư mục dự án | Chỉ có JSON bài học | Gói trọn bộ, xem trước, tự cất bản hiện tại, hoàn tác khi lỗi |
| Đồng hồ tập trung | Mất khi tải lại, chạy chậm khi tab ẩn | Tính theo giờ thật, giữ qua tải lại, nhiều tab chỉ tính một phiên |

![Lệnh Viết tiếp bản nháp trên thực đơn chính](codex-redesign/v3-drafts.webp)
![Đối chiếu hai bản của cùng một bài](codex-redesign/v3-conflict.webp)

Ảnh bổ sung: [sao lưu và khôi phục](codex-redesign/v3-backup.webp), [popup giữ bộ sưu tập](codex-redesign/v3-bridge-pending.webp).

Lần kiểm tra này cũng tìm thấy hộp **Cài đặt Gemini** và **Nhập từ Gemini** bị cắt mất nút trên màn hình thấp. Mọi hộp thoại giờ tự cuộn khi thiếu chỗ. Ảnh kỷ niệm đổi từ Trang bìa nay được lưu trong `data/`, không còn ghi vào `static/` là nơi Git theo dõi.

### Kiểm chứng đợt 3

| Lớp kiểm thử | Kết quả |
| --- | --- |
| Bộ kiểm thử Python | **59/59 đạt**, có 17 bài mới cho gộp thay đổi, tạo lại bài, sao lưu, gói hỏng và hoàn tác |
| Chức năng cũ trên Edge | **135/135 đạt** |
| Bản nháp, hai tab, đồng hồ, sao lưu trên Edge | **54/54 đạt** |
| Extension thật nối với máy chủ Codex thật | **21/21 đạt**, gồm tab không mở được, máy chủ tắt và phiên hết hạn |
| Bố cục và tương phản | 23 trạng thái × 7 bề ngang (320–1920 px) × 2 nền, không tràn ngang và không có chữ dưới ngưỡng WCAG AA mà bộ đo tính được |

Gemini và trang Gemini trong các phiên này vẫn là bản giả lập.

---

## Đợt 2 (25/12/2026): từ "trang web có màu Metaphor" thành một thực đơn Metaphor

### Kết quả đánh giá trước khi sửa

Bản trước đã đúng bảng màu và có tranh bìa mạnh, nhưng phần còn lại vẫn là một bảng điều khiển chia ô. So với menu của game, bản đó thiếu bốn thứ dễ nhận ra nhất: chữ lớn tỏa ra từ nhân vật, vệt sơn làm dấu chọn, nét dựng hình mảnh và màu riêng cho từng màn. Lần xem lại cũng tìm thấy các lỗi đọc thật ở nền sáng: bảng phong tước chữ kem trên nền kem, chữ cái đáp án A/C/D gần như vô hình, thanh tiến độ 0% trông như đã đầy, và thanh lộ trình che mất tiêu đề khi nhảy mục.

### Đã đổi

| Màn hình | Trước | Sau |
| --- | --- | --- |
| Trang bìa là thực đơn chính | ![Trang bìa bản trước](codex-redesign/after-desktop-cover.webp) | ![Thực đơn xòe từ nhân vật](codex-redesign/v2-cover.webp) |
| Đọc bài | ![Trang đọc bản trước](codex-redesign/after-desktop-reader.webp) | ![Trang đọc mới](codex-redesign/v2-reader.webp) |
| Khảo hạch là danh sách lệnh | ![Trắc nghiệm bản trước](codex-redesign/after-desktop-quiz.webp) | ![Đáp án đang chọn nằm trên vệt sơn](codex-redesign/v2-quiz.webp) |
| Phong tước | ![Kết quả bản trước](codex-redesign/after-desktop-result.webp) | ![Điểm số trên mảng sơn](codex-redesign/v2-result.webp) |
| Trang bìa trên điện thoại | ![Bìa điện thoại bản trước](codex-redesign/after-mobile-cover.webp) | ![Bìa điện thoại mới](codex-redesign/v2-mobile-cover.webp) |
| Popup của extension | ![Popup bản trước](codex-redesign/after-bridge-popup.webp) | ![Popup mới](codex-redesign/v2-bridge-popup.webp) |

Ảnh bổ sung: [bàn học và tiến độ](codex-redesign/v2-status.webp), [kho tài liệu](codex-redesign/v2-library.webp), [đọc bài trên điện thoại](codex-redesign/v2-mobile-reader.webp), [trang ghép nối](codex-redesign/v2-bridge-options.webp). Mọi ảnh đều chụp với dữ liệu mẫu.

- **Một quy tắc chọn duy nhất.** Mục đang chọn hoặc đang trỏ được quét một vệt cọ từ trái sang, chữ chuyển sang màu mực. Quy tắc này dùng cho thực đơn, Sổ học, bộ lọc, nút, đáp án, bước học và bậc tước hiệu.
- **Màu theo phòng.** Đỏ son, vàng đất, lam thép và lục đồng đổi theo màn qua biến `--room`.
- **Chữ.** Grenze Gotisch cho nhan đề và con số, Grenze cho tiêu đề phụ và lệnh. Cả hai có đủ dấu tiếng Việt. Literata vẫn là chữ đọc bài.
- **Chất liệu gốc.** Nét cọ và lưới dựng hình trong [static/ink](../static/ink/) được vẽ bằng mã cho dự án này, không lấy từ game.
- **Trải nghiệm.** Tìm kiếm không cần dấu. Lối tắt trên bìa mở Sổ học và đưa con trỏ tới kết quả. Hộp thoại giữ phím Tab bên trong và trả con trỏ về nút đã mở. Bấm Lưu hai lần không tạo hai bài. Esc đóng Sổ học trên điện thoại. Các thao tác Gemini gom vào một menu để nội dung bài hiện sớm hơn. Xóa một môn khi đang ở trang bìa không còn nhảy sang bài khác. Công thức trong câu hỏi vẫn được dựng khi MathJax tải chậm.
- **Chuyển cảnh.** Đổi màn có một nhịp quét mực dưới 0,55 giây, không chặn thao tác, và tắt hẳn khi hệ điều hành bật giảm chuyển động.

### Kiểm chứng đợt 2

| Lớp kiểm thử | Kết quả |
| --- | --- |
| Bộ kiểm thử Python | **42/42 đạt** |
| Chức năng trên Edge, dữ liệu tách riêng | **134/134 đạt**: bài học, môn học, tìm và lọc, khảo hạch, học từ file, tài liệu, trao đổi Gemini, đồng hồ, cài đặt, mã ghép nối, sao lưu, phục hồi khi F5, bàn phím, thư viện trống, điện thoại |
| Bố cục và tương phản | 18 trạng thái × 7 bề ngang (320–1920 px) × 2 nền. Không tràn ngang, không có chữ dưới ngưỡng tương phản WCAG AA mà bộ đo tính được. Chữ đặt trực tiếp trên tranh được xem bằng mắt |
| Extension đã nạp vào Chromium | Chèn nút, thêm bộ sưu tập, popup, trang ghép nối và kiểm tra kết nối chạy được với trang Gemini và máy chủ mẫu |

Gemini trong các phiên này là phản hồi giả lập. Chưa thử với tài khoản Gemini thật, trang Gemini thật hoặc một phiên Windows Media đang phát nhạc.

---

## Đợt 1: Trang bìa Atlas

Trang bìa mới lấy hình ảnh **người vẽ bản đồ đang nghiên cứu một cuốn atlas** làm trung tâm. Menu **Sổ học** là nơi tạo bài, học từ file và mở kho tài liệu. Các việc cần làm hôm nay, chỉ số tiến độ và lối vào bài đang học nằm ngay trên trang bìa. Royal Import Bridge 1.1.0 mang cùng ngôn ngữ thị giác vào popup, trang ghép nối và nút thao tác trong Gemini.

### Trước và sau

Ảnh chụp từ phiên kiểm thử cục bộ với bài học và phản hồi mẫu. Hai bản trang bìa dùng cùng bộ bài mẫu. Ảnh trang bìa có thể khác ngày giờ, tranh Phục Hưng đang luân phiên hoặc trạng thái “đề xuất” và “đã đánh dấu” của nút mở bài.

| Màn hình | Trước | Sau |
| --- | --- | --- |
| Trang bìa và Sổ học | ![Trang bìa cũ](codex-redesign/before-desktop-cover.webp) | ![Trang bìa và Sổ học mới](codex-redesign/after-desktop-cover.webp) |
| Đọc bài | ![Trang đọc cũ](codex-redesign/before-desktop-reader.webp) | ![Trang đọc mới](codex-redesign/after-desktop-reader.webp) |
| Trang bìa trên điện thoại | ![Trang bìa cũ trên điện thoại](codex-redesign/before-mobile-cover.webp) | ![Trang bìa mới trên điện thoại](codex-redesign/after-mobile-cover.webp) |
| Sổ học trên điện thoại | ![Menu cũ trên điện thoại](codex-redesign/before-mobile-menu.webp) | ![Menu mới trên điện thoại](codex-redesign/after-mobile-menu.webp) |
| Popup của extension | ![Popup cũ](codex-redesign/before-bridge-popup.webp) | ![Popup mới](codex-redesign/after-bridge-popup.webp) |
| Ghép nối extension | ![Trang ghép nối cũ](codex-redesign/before-bridge-options.webp) | ![Trang ghép nối mới](codex-redesign/after-bridge-options.webp) |
| Nút thao tác trên Gemini mẫu | ![Nút Gemini cũ](codex-redesign/before-bridge-gemini.webp) | ![Nút Gemini mới](codex-redesign/after-bridge-gemini.webp) |

Hai ảnh bổ sung ghi lại trạng thái [chọn đáp án trong chế độ tối](codex-redesign/after-desktop-quiz.webp) và [nhận kết quả sau khi chấm](codex-redesign/after-desktop-result.webp).

## Metaphor: ReFantazio thiết kế menu như thế nào?

### Studio Zero bắt đầu từ menu chính

Tại GDC 2025, trưởng nhóm thiết kế giao diện Koji Ise mô tả ba mục tiêu của nhóm gồm xây một phong cách phù hợp với thế giới fantasy, để UI dẫn dắt hướng mỹ thuật của game và tạo bản sắc dành riêng cho Metaphor. Nhóm làm menu chính trước rồi phát triển ngôn ngữ đó cho các phần khác. Năm hướng được thử gồm giấy da, thẩm mỹ NES, biểu hiện tâm lý bất an, một “biển suy nghĩ” nhiều màu, và cảm xúc thể hiện bằng mực màu. Các bản thử bị loại vì chưa diễn tả được cá tính và không khí mà đội ngũ tìm kiếm. Nhóm quay lại với tiêu chí gây ấn tượng ngay, kéo người chơi vào thế giới, kích thích tưởng tượng và tạo thứ đáng để họ kể lại. [Bài nói của Koji Ise tại GDC](https://gdcvault.com/play/1035332/From-Persona-to-Metaphor-ReFantazio) · [Tường thuật và slide tại GDC của 4Gamer](https://www.4gamer.net/games/367/G036702/20250322013/) · [Phỏng vấn Ise và Hashino tại TGS](https://www.gamerbraves.com/tgs24-katsura-hashino-koji-ise-share-insights-on-crafting-a-new-fantasy-world-with-metaphor-refantazio/)

### Giải phẫu menu tạm dừng

| Quan sát | Vai trò trong trải nghiệm |
| --- | --- |
| Chân dung nhân vật chính nằm ngửa chiếm khoảng phải. Các từ lớn hướng ra từ vùng đầu, băng qua vùng tóc và vệt màu. | Menu mang góc nhìn của nhân vật. Ise dùng vệt sơn để gợi dòng cảm xúc, đường hình học để gợi đường đi của suy nghĩ và typography để đưa suy nghĩ thành lời. |
| Trong ảnh đang chọn Equipment, chữ chuyển sang đen trên vệt đỏ, còn những mục xung quanh sáng trên nền xanh và đen. Tên mục, sắc độ chữ và vệt sơn cùng thay đổi vai trò. | Người chơi có nhiều dấu hiệu để tìm mục đang chọn. Vệt sơn vừa chia lớp bố cục vừa làm tín hiệu tương tác. |
| Nhãn chính có đường cơ sở và tỷ lệ biến thiên mạnh. Các chỉ báo Money, Mag, Confirm và Back nằm thành những cụm nhỏ riêng ở mép. | Mắt đi qua nhãn chính trước, rồi mới xuống số liệu và điều khiển. Những phần cần đọc chính xác được gom thành hàng quen thuộc. |
| Tâm hình ảnh chuyển giữa menu và submenu. Skill dùng bàn tay làm hình chủ đạo bên cạnh danh sách kỹ năng. Party là màn quản lý hàng, chân dung và HP/MP. Calendar đặt lưới ngày ở một bên và chi tiết ngày ở bên còn lại. | Từng màn trả lời một câu hỏi khác nhau. Màu, chất liệu và chữ giữ tinh thần chung, còn kết cấu từng màn phục vụ dữ liệu của nó. |

Nguồn ảnh và giải thích cho bảng. [Menu tạm dừng, GamesRadar+](https://www.gamesradar.com/games/jrpg/persona-devs-new-jprg-has-got-everyone-hyped-about-its-menus-this-is-why-you-invest-in-ui/) · [Ảnh màn Skill, Aftermath](https://aftermath.site/metaphor-refantazio-menu-screen-art/) · [Ảnh màn Party, Gamereactor](https://www.gamereactor.fr/metaphore-les-menus-de-refantazio-sont-magnifiques-mais-ils-ont-un-cout-1666103/) · [Ảnh lịch trong game, Gamers High](https://gamers-high.com/metaphor-rf/capture/calendar.html) · [Giải thích của Ise tại GDC, 4Gamer](https://www.4gamer.net/games/367/G036702/20250322013/)

### Cách triển khai và chi phí

Hashino cho biết từng menu có thiết kế và phần chương trình riêng. Ông lấy ví dụ menu cửa hàng và menu chính để giải thích chi phí thực hiện, đồng thời kể rằng bố cục nghiêng của Persona 5 từng cần nhiều vòng chỉnh để có thể đọc dễ dàng. Tư liệu công khai cho thấy bố cục riêng, các kiểu chuyển cảnh và sự phân vai giữa ảnh, chữ, dữ liệu. Kiến trúc code và pipeline đồ họa nội bộ của Atlus nằm ngoài phạm vi nghiên cứu này. [Phỏng vấn trực tiếp Hashino, The Verge](https://www.theverge.com/2024/10/7/24262357/persona-metaphor-menu-design)

Có thể đối chiếu họ menu theo các mốc trong đoạn ghi hình, từ Pause 0:00, Skill 0:05, Item 0:11, Equipment 0:18, Party 0:27, Follower 0:56, Quest 1:07, Calendar 1:14, Memorandum 1:19, System 1:25. Showcase chính thức bắt đầu trình bày UI từ 16:42. [Đoạn ghi hình các menu](https://www.youtube.com/watch?v=L4ypdFi8zo8) · [ATLUS Exclusive Showcase, 16:42](https://www.youtube.com/watch?v=AMO-eAwvvuY&t=1002s)

Nét sơn và nhiều lớp chuyển động làm thao tác có nhịp, đồng thời có thể gây khó chịu khi chúng lặp hoặc dồn vào cùng một vùng nhìn. Đánh giá tiếp cận ghi nhận vấn đề này và Ise đã trao đổi về việc bổ sung lựa chọn phù hợp hơn. Đây là lý do tôi dùng chuyển cảnh ngắn ở các điểm thay đổi trạng thái và tôn trọng tùy chọn giảm chuyển động của hệ điều hành. [Can I Play That?](https://caniplaythat.com/2025/02/24/metaphor-refantazio-accessibility-review/) · [Trao đổi với Ise trên PC Gamer](https://www.pcgamer.com/games/rpg/persona-and-metaphor-refantazios-ui-designer-is-open-to-accessibility-options-for-players-who-find-the-stylish-menus-overstimulating-that-is-something-we-understand-well-need-to-work-on-and-provide-in-the-future/)

## Áp dụng vào Learning Master

| Khu vực | Trước | Sau và lý do |
| --- | --- | --- |
| Trang bìa | Tranh Phục Hưng nằm ở phần phải của banner trong bố cục khung giấy. | Người vẽ bản đồ và đài quan sát trải toàn chiều rộng vùng nội dung. Lớp mực tối bảo vệ độ đọc của tiêu đề. Đường cắt đỏ son dẫn từ menu tới bài học. |
| Menu Sổ học | Ba nút tác vụ giống các nút tiện ích cạnh bộ lọc và danh sách. | Tạo bài, học từ file và kho tài liệu có cùng cấu trúc lệnh. Màu, lớp cắt và nhãn giúp phân biệt lệnh chính, mục hiện hành và dữ liệu phụ. Nhãn bài đang mở và trạng thái thu gọn được cung cấp cho trình đọc màn hình. |
| Bàn học và tiến độ | Bàn học hôm nay nằm cạnh trích dẫn. Báo cáo tiến độ nằm thấp hơn. | Bàn học hôm nay và Hành trình tri thức đứng cạnh nhau ngay dưới tranh bìa. Tranh Phục Hưng, danh ngôn, nguồn dẫn và góc kỷ niệm tiếp tục có vị trí riêng bên dưới. |
| Đọc và chỉnh sửa | Viền và kiểu nền trang trí theo nhiều lớp. | Đầu bài có mảng tranh cắt chéo và lớp mực. Markdown, ghi chú, tài liệu và phần soạn bài dùng mặt giấy sáng hoặc nền mực tối nhất quán. |
| Luyện tập và hộp thoại | Biểu cảm chủ yếu dựa vào xanh đậm, đỏ rượu và các đường viền vàng. | Phần đang chọn có cạnh đỏ son và mảng xanh khoáng, còn màn chấm điểm dùng một lát cắt của tranh. Kết quả vẫn có nhãn đúng/sai và lời giải. Kho tài liệu, cài đặt Gemini và các hộp thoại dùng khung chung. |
| Điện thoại | Banner và chữ dùng chung một mặt phẳng. | Tranh ưu tiên chủ thể ở phía trên, nội dung phủ lên vùng mực tối ở dưới. Menu giữ cuộn riêng, thanh công cụ vẫn hiện các điều khiển thiết yếu. |
| Royal Import Bridge | Popup và Options dùng hiệu ứng ánh vàng, khung góc vát và họa tiết xoay. | Popup và Options dùng cùng tranh bìa, lớp mực và vệt đỏ của app. Các thao tác thứ tự có nhãn cho công nghệ hỗ trợ. Trong Gemini, nút nhập nhanh và nút thêm bộ sưu tập có bề mặt phân biệt, trạng thái “Đã thêm” có nhãn và trạng thái ARIA. Khung tra cứu vẫn bám vào lời nhắc gốc. |

**Các quyết định tôi đã chọn.** Trang bìa và Sổ học luôn dùng nền mực. Công tắc sáng/tối điều khiển các mặt đọc, chỉnh sửa và hộp thoại. Tôi dùng hình tượng atlas cho hoạt động học và tra cứu, với nhân vật, địa điểm, bố cục và minh họa gốc của Learning Master. Tiêu đề bài học và menu giữ đường chữ ngang để hiển thị tiếng Việt, tên bài dài và thao tác cảm ứng. Tạo hình dồn vào trang bìa, đầu bài, trạng thái đang chọn và kết quả.

**Tệp triển khai.** Giao diện app dùng [codex.css](../static/codex.css) và [index.html](../templates/index.html). Ứng dụng đổi mã phiên bản tài nguyên theo thời điểm sửa CSS/JS. Extension dùng [theme.css](../gemini-codex-bridge/theme.css) cho hai trang riêng và [content.css](../gemini-codex-bridge/content/content.css) cho các lớp do nó chèn vào Gemini. Dữ liệu học, tên trường API, quy trình ghi bài, quyền extension và cấu hình ghép nối tiếp tục dùng hợp đồng hiện có.

### Minh họa gốc

Tạo bằng công cụ ImageGen tích hợp, rồi lưu thành [WebP chính 1536 × 1024](../static/codex-atlas.webp) và [WebP 900 × 600 của extension](../gemini-codex-bridge/atlas.webp). Prompt đã dùng:

> Create an original landscape illustration, 3:2, for the main menu of a Vietnamese personal study app called Codex Regia. Standalone artwork, absolutely no visible text, letters, lettering, UI, logos, charts or interface. Scene: a young adult Vietnamese woman cartographer with black hair tied back and long deep-teal ink-stained coat, seated at the prow of a stone terrace overlooking an ancient cliffside observatory and a sea of clouds, studying a large open blank atlas with hand touching page. Three-quarter rear profile, calm and curious; figure on right third, open book lower right-center, huge partially cropped vermilion celestial disc upper right, distant wind-carved mountains in pale parchment at left. Original character, original wardrobe, original silhouette. Sophisticated art-directed high-fantasy editorial illustration: broad impasto brushwork with irregular dry-brush edges, etched fine marks against massive flat color shapes, strong diagonal wisps and hard angular negative spaces, chiaroscuro with paper-white, near-black indigo, mineral teal, rust vermilion, and restrained sand. High action in the shapes with a quiet still figure. Matte pigment on softly grainy paper, luxurious print quality, crisp layered depth. No border and no lettering. Leave the left third mostly dark with atmospheric pigment to allow fade and text overlay by app later.

## Kiểm chứng

| Lớp kiểm thử | Kết quả |
| --- | --- |
| Bộ kiểm thử Python hiện có | **41/41 đạt**. Bao gồm cập nhật và bảo toàn nội dung bài, đánh dấu vị trí, học từ file và chấm bài, xử lý lỗi Gemini, bảo toàn tiến độ, ghép nối và nhập từ Bridge. |
| Edge với dữ liệu mẫu | Đã thử giao diện ở 320, 390, 768, 861, 1024 và 1440 px. Đã kiểm tra menu, trạng thái mở/đóng, tìm và lọc bài, kho tài liệu, bộ chọn file, đồng hồ, đổi tranh, đọc, ghim, đánh dấu đã ôn, chỉnh sửa và tạo bài, ẩn ghi chú, cỡ chữ, chế độ tối, mở cài đặt Gemini, tải bản sao lưu, chấm trắc nghiệm và quay về trang bìa bằng bàn phím. |
| Chromium với extension Manifest V3 đã nạp | Đã dùng máy chủ Flask mẫu để kiểm tra kết nối, ghép nối, thêm và bỏ phản hồi, đổi thứ tự, nhập bộ sưu tập theo đúng thứ tự, nhập nhanh, mở đúng lời nhắc nguồn và ngắt kết nối. Trang Gemini trong bài kiểm thử dùng HTML mẫu. |
| Kiểm tra mã | JavaScript đã qua kiểm tra cú pháp. Git không báo lỗi khoảng trắng. |

Kiểm thử extension phát hiện một lỗi có sẵn khiến nút trên tab Gemini vẫn có thể hiện **Đã thêm** sau khi bỏ một phản hồi trong popup. Content script hiện theo dõi bộ sưu tập trong bộ nhớ của extension. Thử lại đã xác nhận nút đổi trạng thái ngay sau khi bỏ mục từ popup.

Các bài kiểm thử dùng thư mục dữ liệu và hồ sơ trình duyệt riêng. Luồng gọi Gemini trực tiếp dùng phản hồi giả lập trong kiểm thử Python. Phiên kiểm thử giao diện chưa xác minh dịch vụ Gemini trực tiếp, tài khoản đang đăng nhập của bạn hoặc phát nhạc từ một phiên Windows Media thật.

### Mở bản cập nhật

Khởi động Learning Master bằng [start_learning_master.bat](../start_learning_master.bat). Với Royal Import Bridge đã cài từ thư mục dự án, mở trang quản lý tiện ích của Edge hoặc Chrome, bấm **Tải lại** trên chính tiện ích đang dùng, rồi tải lại tab Gemini. Bản 1.1.0 dùng các thiết lập và bộ sưu tập đã lưu của bản cài đó. [Hướng dẫn extension](../gemini-codex-bridge/README.md)
