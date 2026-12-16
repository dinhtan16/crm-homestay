# MyStay — Next.js

Frontend homestay với Next.js App Router, Google Sans self-host, tông cam nhẹ, container 1440px, banner full width, header Glisse Glass `variant="clear"` và Lenis (tôn trọng giảm chuyển động).

## Chạy từ thư mục gốc repo

```sh
pnpm install
pnpm dev
```

Kiểm tra logic lọc phòng, URL và lưu trú: `pnpm test` (4 nhóm kiểm thử).

http://localhost:3456 · Production: `pnpm build` rồi `pnpm start`.

## Các trang và luồng chính

- `/`: trang chủ, chọn ngày/số khách và đi đến danh sách phòng. Đã bỏ bộ chọn điểm đến khỏi thanh tìm kiếm trang chủ.
- `/gioi-thieu`: câu chuyện, triết lý, điểm đến, hướng dẫn, FAQ accordion và form lưu lời nhắn nháp trên trình duyệt.
- `/phong`: 8 phòng mẫu; tìm kiếm không dấu, điểm đến, loại nhà, sức chứa, giá, tiện nghi, yêu thích, sắp xếp, phân trang, bản đồ khu vực và ngày lưu trú. Bộ lọc được đồng bộ URL, có thể sao chép và mở lại.
- `/phong/[slug]`: bộ ảnh trong dialog, tiện nghi, quy định, bản đồ, chia sẻ, yêu thích, phòng liên quan và bảng tính giá. Lưu/xóa dự định trong localStorage hoặc tải `.txt`. Kiểm tra ngày, tối đa 30 đêm và sức chứa.
- `/tin-tuc`: 6 bài viết; tìm kiếm, chuyên mục và phân trang.
- `/tin-tuc/[slug]`: bài đầy đủ, mục lục, chia sẻ, bài liên quan và schema BlogPosting.
- Trang 404 cho địa chỉ phòng/bài viết không tồn tại.

## Component

Component có thể chỉnh sửa trong `src/components/ui/`, theo cấu trúc shadcn: Button (Slot/CVA), Input, Textarea, Card, Badge, Select/Popover/Dialog/Accordion (Radix), Calendar (React Day Picker). CSS custom đồng bộ MyStay trong `src/style.css`.

Guest Picker có preset, tăng/giảm và nhập số nguyên 1–20. Date Picker có lịch tiếng Việt, hiển thị dd/mm/yyyy và nhập tay (tự thêm dấu `/`, kiểm tra ngày thật và ngày tối thiểu).

## SEO

Có title/description/canonical riêng từng trang, Open Graph, Twitter card, ảnh chia sẻ, JSON-LD WebSite và BlogPosting, HTML SSR/SSG, sitemap chứa các trang/phòng/bài viết.

Đặt `NEXT_PUBLIC_SITE_URL` thành domain HTTPS thật trong `frontend/.env.local` **trước khi build**. Khi chưa cấu hình, robots/meta chặn index và sitemap rỗng để tránh index localhost. Không có rating, giá chào bán hay tồn phòng giả trong schema.

## Phạm vi dữ liệu

Đây là frontend trải nghiệm: phòng, tiện nghi, giá và nội dung lưu trú là dữ liệu mẫu; ảnh Unsplash là ảnh minh họa. Bản đồ OpenStreetMap dùng tọa độ trung tâm điểm đến, không phải vị trí cơ sở. Link chỉ đường Google Maps cũng đi đến khu vực đó.

Chưa có database, CMS, đăng nhập, API tồn phòng, gửi yêu cầu đến chủ nhà, gửi email hoặc thanh toán. Dự định lưu trú, yêu thích và bản nháp lời nhắn chỉ lưu ở trình duyệt, không xác nhận/giữ phòng. Tổng giá chỉ gồm giá mẫu mỗi đêm, chưa tính thuế/phụ phí.

## Motion, carousel và trạng thái tải

- Header dùng `Glass` từ package chính thức `glisse`, variant `clear`, Dispersion `1.4`, Frost `1px`, Bend `2.3`, không co giãn toàn header khi bấm. Mobile và chế độ giảm chuyển động tắt khúc xạ nặng; hệ thống giảm độ trong suốt có nền thay thế.
- Carousel custom theo cấu trúc shadcn, dùng Embla: vuốt tay, bàn phím, nút trước/sau, chỉ báo vị trí. Có ở phòng nổi bật, tin tức trang chủ và gallery phòng; không tự chạy.
- Accordion animate chiều cao Radix; popover, select, dialog và panel mobile có motion mở/đóng ngắn. Kết quả lọc/phân trang thay đổi chiều cao qua ResizeObserver để dịch chuyển mềm hơn.
- Khung ảnh, nút lưu, bộ đếm và bảng tính giá giữ kích thước. Popup khóa cuộn dùng scrollbar ổn định. Mobile dùng font input 16px để tránh trình duyệt tự zoom.
- `loading.jsx` riêng cho trang chủ, giới thiệu, danh sách/chi tiết phòng, danh sách/chi tiết tin tức; skeleton và chỉ báo pending theo trạng thái Next.js thật. Trang đã prefetch có thể mở ngay, không tạo thời gian chờ giả.
- Phần “Ít lịch trình. Nhiều khoảnh khắc.” dùng ảnh vòm, bưu thiếp chồng lớp và palette sage/sky/vàng nhạt. Footer xanh rừng đậm với lời mời màu cam đào.
- CSS và carousel tôn trọng `prefers-reduced-motion`.
