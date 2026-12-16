# MyStay Homestay — Next.js

Frontend React sử dụng Next.js App Router, render HTML nội dung trang chủ ở server, giữ tìm kiếm và yêu thích tương tác trên client.

## Chạy

```sh
pnpm install
pnpm dev
```

Production: `pnpm build` rồi `pnpm start` (Node.js >= 20.9).

## SEO

Có title/description tiếng Việt, canonical, Open Graph, Twitter card, ảnh chia sẻ sinh tại `/opengraph-image`, WebSite JSON-LD, `/sitemap.xml` và `/robots.txt`.

Đặt `NEXT_PUBLIC_SITE_URL` thành domain HTTPS thật **trước khi build** để canonical và sitemap đúng. Xem `.env.example`. Khi chưa đặt domain, robots chặn index và sitemap rỗng để tránh index URL localhost. Không thêm schema đánh giá, tồn phòng hay giá bán vì hiện chỉ có dữ liệu mẫu.

Có lọc điểm đến/loại nhà, yêu thích lưu trong trình duyệt, xem chi tiết và tính giá theo ngày. Chưa có API phòng trống, đăng nhập, tạo booking hoặc thanh toán. Ảnh dùng Unsplash, font Google Sans được self-host trong repo.

Có thể chạy các lệnh pnpm từ thư mục gốc repo hoặc frontend.

Development và production chạy tại http://localhost:3456.

Giao diện tông cam nhẹ, Google Sans local (giấy phép OFL kèm theo), Lenis cuộn mượt và tôn trọng prefers-reduced-motion. Ô ngày hiển thị dd/mm/yyyy, mở Calendar trong Popover theo cấu trúc shadcn (Radix + React Day Picker), tùy chỉnh CSS tông cam và locale tiếng Việt; ngày trả phòng tối thiểu là ngày sau nhận phòng.

Container nội dung và header tối đa 1440px, căn giữa và có khoảng đệm mobile; banner full width. UI primitives nằm trong `src/components/ui/`.
