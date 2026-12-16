# MyStay Homestay

Next.js App Router frontend trong `frontend/`.

```sh
pnpm install
pnpm dev
```

Build: `pnpm build`. Chạy production: `pnpm start`.

Đặt `NEXT_PUBLIC_SITE_URL` trong `frontend/.env.local` trước khi build production. Xem [hướng dẫn SEO](frontend/README.md).

Development và production chạy tại http://localhost:3456.

## Quản trị TanStack Start

Ứng dụng quản trị riêng trong [admin-start](admin-start/README.md), dùng TanStack Start + Next.js API + PostgreSQL và khung UI chuyển từ CRM.

```sh
cd admin-start
pnpm install --frozen-lockfile
pnpm dev
```

Frontend quản trị chạy tại `http://localhost:3232`, API tại `http://localhost:3301`. Mặc định dữ liệu mẫu chỉ đọc. `pnpm dev` tại root vẫn chạy frontend homestay hiện có ở cổng 3456.
