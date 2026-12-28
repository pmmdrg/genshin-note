# Quy Tắc Nghiệp Vụ Dự Án (Domain & Business Rules)

Tài liệu này tổng hợp toàn bộ các quy tắc nghiệp vụ, công thức tính toán và ràng buộc logic trong từng tính năng của Genshin Note.

---

## 🎯 1. Lịch Hoạt Động & Phiên Bản (Timeline & Gantt Schedule)

- **Giao diện dòng thời gian (Gantt Chart)**:
  - Hiển thị timeline ngang liên tục theo trục ngày tháng với thanh trượt mượt mà.
  - Phía trên là trục tháng (`tháng 10`, `tháng 11` màu vàng amber) và các cột ngày trong tuần (`T2 26`, `T3 27`...).
  - **Mốc Hôm Nay**: Đường chỉ báo dọc màu sáng cắt qua toàn bộ các hàng sự kiện, phía trên có huy hiệu thời gian thực (`06:02:07`).
  - Nút **"Về Hôm Nay"** tự động cuộn nhanh và căn giữa ngày hiện tại trên màn hình.
  - Các thanh sự kiện (Gantt bars): Có nền gradient theo danh mục, tên rõ ràng, huy hiệu đếm ngược còn lại (`8d 7h`). Nhấp vào thanh để xem chi tiết ngày giờ.
- **Quy tắc nội dung (Tối giản & Chính xác 100%)**:
  - **Không hiển thị chi tiết tên banner** (do không có thông tin chính thức của các banner tương lai/quá khứ). Chỉ hiển thị **Phase 1** và **Phase 2** của từng phiên bản.
  - **Ảo Cảnh Hiểm Ác**: Mở vào đúng **7 ngày sau khi cập nhật phiên bản mới** (Thứ Tư + 7 ngày ➔ Thứ Tư tuần kế tiếp).
  - **La Hoàn Thâm Cảnh (Spiral Abyss)**: Reset định kỳ vào **ngày 16 hàng tháng**.
  - **Nhà Hát Giả Tưởng (Imaginarium Theater)**: Reset định kỳ vào **ngày 01 hàng tháng**.
- **Phạm vi hiển thị (11 phiên bản: Trước & Sau mốc hôm nay 5 phiên bản)**:
  - **5 phiên bản trước hôm nay**: v6.5, v6.6, v6.7, v6.8, v7.0.
  - **Phiên bản hiện tại (chứa mốc hôm nay 26/10/2026)**: **v7.1** (Phase 2 đang diễn ra từ 13/10/2026 đến 04/11/2026).
  - **5 phiên bản sau hôm nay**: v7.2 (04/11/2026), v7.3 (16/12/2026), v7.4 (27/01/2027), v7.5 (10/03/2027), v7.6 (21/04/2027).
- **Quy tắc chu kỳ phiên bản**:
  - Chu kỳ phiên bản chuẩn: **42 ngày (6 tuần)**, bắt đầu sáng Thứ Tư lúc 10:00.
  - Phase 1: Thứ Tư (10:00) ➔ Thứ Ba (17:00) tuần thứ 3 (20 ngày).
  - Phase 2: Bắt đầu chiều Thứ Ba lúc 17:00 ➔ Thứ Tư (06:00) ngày bảo trì tiếp theo (21 ngày).

---

## 🔮 2. Lịch Sử Cầu Nguyện (Wish Tracker)

- **Chỉ theo dõi vật phẩm 5★**:
  - **Tuyệt đối không đưa 4★** (nhân vật 4★ hoặc vũ khí 4★) vào cơ sở dữ liệu hay giao diện thống kê nổ vàng.
  - **Tự động cập nhật danh mục 5★ cho cả 4 banner**: Hộp thoại Thêm Lần Nổ (`AddWishModal`) kết hợp 3 nguồn cho cả Banner Nhân Vật, Vũ Khí, Thường và Sử Ký: (1) dữ liệu nền `wishData.ts`, (2) tự động đồng bộ nền mỗi 6 giờ từ API dữ liệu game trực tuyến (`gi.yatta.moe`, chỉ lấy 5★ chính thức, loại bỏ beta/skin/Nhà Lữ Hành/Người Mẫu), và (3) nhân vật & vũ khí 5★ đã đồng bộ từ HoYoLAB. Chống trùng lặp tự động và có fallback icon CDN.
  - Nút "Thêm 5★" ở mỗi tab chỉ đặt 1 nút ở phần bên dưới (danh sách lịch sử), không để thừa ở phần tính pity phía trên.
- **Quy tắc tính Tỷ Lệ Trúng / Lệch (50/50)**:
  - **Trúng rate 50/50**: Chỉ tính lần thắng 50/50 tự nhiên + lần kích hoạt **Bắt Lấy Ánh Sáng** (Capturing Radiance từ bản 5.0+).
  - **Lệch rate**: Số lần ra nhân vật/vũ khí lệch chuẩn.
  - **Trúng nhờ Bảo Hiểm**: Sau khi đã lệch thì lần nổ kế tiếp chắc chắn trúng rate nhờ cơ chế bảo hiểm $\rightarrow$ **Không tính vào tỷ lệ 50/50**, và **không cần hiển thị dòng chữ giải thích rườm rà**.
  - Nếu một nhân vật/vũ khí đã có badge `Bảo Hiểm` thì không gắn thêm badge `Trúng Rate`.
- **Huy hiệu Tổng Roll & Nguyên Thạch ở Tiêu Đề**:
  - **Chỉ tính trên 3 banner giới hạn**: Nhân Vật, Vũ Khí, Sử Ký.
  - **Loại trừ hoàn toàn banner Thường** (vì banner Thường dùng vé xanh Mối Duyên Tương Ngộ được tặng miễn phí, không phản ánh số Nguyên Thạch người chơi bỏ ra để quay).
  - **Công thức**:
    $$\text{Tổng Roll} = \sum (\text{Pity của các 5★ trong lịch sử 3 banner}) + \sum (\text{Pity hiện tại đang tích lũy của 3 banner})$$
    $$\text{Nguyên Thạch} = \text{Tổng Roll} \times 160$$
  - Hiển thị: `{tổng_roll} roll ({tổng_nguyên_thạch} Nguyên Thạch)`.
- **Hiệu ứng tìm kiếm & lọc**:
  - Debounce 150ms khi nhập từ khóa. Hỗ trợ tìm tiếng Việt có dấu, không dấu, viết liền và alias tên tiếng Anh/Việt thông dụng.
  - Sử dụng `@formkit/auto-animate` (FLIP animation) để các ô vật phẩm trượt mượt mà về vị trí mới, tự fade & scale khi ẩn/hiện, không bị nhảy giật vị trí.

---

## ⚔️ 3. Danh Sách Nhân Vật & Cây Tiến Trình (Roster & Branch Trees)

- **Ngăn xếp ưu tiên (Stack LIFO)**:
  - Khi người dùng thêm một mục tiêu mới (nhân vật, vũ khí), mục tiêu đó tự động được đẩy lên đỉnh ngăn xếp (Ưu tiên #1).
  - Hỗ trợ kéo - thả tự do (`@dnd-kit`) để sắp xếp lại ưu tiên bất kỳ lúc nào.
- **Tính toán tài nguyên chính xác**:
  - Tính toán sách EXP (Kinh Nghiệm Anh Hùng), Mora, Boss thế giới, đặc sản khu vực theo cấp độ từ level hiện tại lên level 90.
  - Tính toán sách thiên phú (1 ➔ 10), nguyên liệu quái và Crown (Vương Miện Trí Thức).
  - Kiểm tra lịch mở bí cảnh theo ngày trong tuần của máy chủ Genshin (chủ nhật mở tất cả).

---

## ⏳ 4. Nhựa Nguyên Bản & Nhiệm Vụ Hằng Ngày (Resin & Dailies)

- Giới hạn Nhựa: **200**. Tốc độ hồi: 1 nhựa / 8 phút (480 giây). Cảnh báo nguy cơ tràn nhựa khi $\ge 170$.
- Thời gian reset máy chủ: **04:00 AM** theo giờ máy chủ Asia (UTC+8).
- Hỗ trợ đồng bộ tự động dữ liệu Daily Note từ HoYoLAB thông qua hàm Serverless proxy `/api/dailyNote.ts`.
- Mọi dữ liệu cá nhân được lưu trữ an toàn trong `localStorage` thông qua `Zustand Persist`.
