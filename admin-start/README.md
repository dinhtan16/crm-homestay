# Cộng Đồng Admin Start

Ứng dụng quản trị độc lập, dùng TanStack Start cho frontend, Next.js App Router cho API và PostgreSQL cho lưu trữ. Khung giao diện được chuyển trực tiếp từ `crmAdmin` của repo nguồn `dinhtan16/crm-admin`: `TemplateFrame`, provider/theme, `TemplateCustomizer`, menu ngang/menu nhóm, CSS sidebar, `PageHeader`, `StatRow` và `SectionCard`. Adapter chỉ thay Next Link và bộ dịch; chức năng phụ thuộc tài khoản/API cũ chưa được chuyển sang ứng dụng này.

Nguồn UI đã đối chiếu là `crmAdmin` tại commit `733cf60` của `dinhtan16/crm-admin`; fingerprint các file gốc được lưu trong `test/fixtures/crm-ui-source.json`, không cần clone repo nguồn để chạy test. Phiên Cloud không truy cập được `/Users/nhan/congdongweb/crmAdmin`; không xác nhận hai checkout giống nhau. Trang tổng quan vẫn hiển thị số liệu catalog từ API mới, không dùng số liệu doanh thu/đơn hàng mẫu của CRM cũ.

Khung desktop giữ header 48px, sidebar 216px (96px khi thu gọn), các layout sidebar/compact/horizontal/mixed, palette từng vùng, font nội bộ, density và footer. Mobile dùng drawer như bản gốc. Ctrl/Cmd+K mở tìm trang. Trang sản phẩm dùng mẫu tab trạng thái + toolbar + bảng của CRM, giữ search params và server loader của TanStack.

## Chạy local

Cần Node 24 và pnpm 10.33. Chạy lệnh **trong `admin-start/`**; đây là workspace riêng có lockfile riêng, không cài thêm dependency vào workspace hiện hữu.

```sh
cd admin-start
pnpm install --frozen-lockfile
cp app/.env.example app/.env
cp api/.env.example api/.env
pnpm dev
```

Frontend: `http://localhost:3300`; API nội bộ: `http://localhost:3301`. Mặc định dùng dữ liệu mẫu có nhãn, không ghi vào database và luôn noindex. Không có thao tác tạo/sửa/xóa hoặc đăng nhập giả.

Các trang:

| URL                                                 | Chức năng                                                  | SSR                                                                                        |
| --------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `/`                                                 | Tổng quan danh mục, tồn kho, giá trị tồn theo giá niêm yết | `true`: số liệu có trong HTML; danh sách sản phẩm được stream qua Promise + Suspense/Await |
| `/products?q=Conan&status=active&page=1&pageSize=8` | Tìm tên/SKU, lọc trạng thái, phân trang                    | `true`: loader phụ thuộc search params đã qua Zod                                          |
| `/preferences`                                      | Chọn sáng/tối, lưu trong trình duyệt                       | `false`: giao diện tùy chọn chỉ render ở client; document và khung quản trị vẫn SSR        |

`app/src/routes` chỉ compose template, loader và metadata. `app/src/components` chứa giao diện. Router được tạo riêng cho mỗi request. `routeTree.gen.ts` được plugin TanStack sinh khi dev/build; không sửa tay.

## Ranh giới dữ liệu

```text
Browser → typed TanStack server functions → server-only API client
        → Next.js GET route handlers → PostgreSQL (parameterized SQL)
```

- `contracts/src` là hợp đồng Zod chung; cả input và API response đều được kiểm tra.
- `createServerFn().validator(...)` xác thực lời gọi từ browser; `createServerOnlyFn` giữ URL nội bộ và token bên server.
- Next.js dùng `server-only`, runtime `nodejs`, private/no-store và token nội bộ ở chế độ PostgreSQL.
- Bộ lọc không hợp lệ trả API 400; không có quyền trả 401; lỗi dịch vụ trả 503. Không fallback âm thầm sang demo. Danh sách rỗng và lỗi trang có trạng thái riêng.
- Không đưa credential vào biến `VITE_*`/`NEXT_PUBLIC_*`. Các file `.env` được gitignore và loại khỏi Docker context.

## Bật PostgreSQL

Dùng database riêng. Migration chỉ tạo schema `admin_start` và bảng `products`, không thay schema của backend hiện có, không tự seed dữ liệu. Chạy migration bằng tài khoản có quyền tạo schema; runtime nên dùng tài khoản chỉ có SELECT trong schema này.

```sh
cp .env.example .env
# Điền POSTGRES_PASSWORD trong .env
# Sinh ADMIN_API_TOKEN và ADMIN_ACCESS_KEY bằng hai lần openssl rand -hex 32
# Dùng mật khẩu dạng hex để tránh ký tự đặc biệt trong connection URL

docker compose up -d db
DATABASE_URL='postgresql://admin_start:<password>@localhost:5544/admin_start' pnpm --filter @admin-start/api db:migrate
```

Trong `api/.env`, đặt `ADMIN_DATA_SOURCE=postgres`, `DATABASE_URL` và `ADMIN_API_TOKEN`. Trong `app/.env`, đặt `ADMIN_DATA_SOURCE=postgres`, cùng `ADMIN_API_TOKEN`, và `ADMIN_ACCESS_KEY` riêng. Hai nguồn phải khớp; mismatch bị chặn và không render dữ liệu database.

**Quyền truy cập:** phiên bản này dùng gateway xác thực, chưa cung cấp đăng nhập tài khoản hay phân quyền người dùng. Ở chế độ PostgreSQL, mọi request đến app (document lẫn server function) phải có header `X-Admin-Access-Key` khớp khóa server. Gateway cần xác thực người dùng trước, xóa header từ client rồi gắn khóa; giữ app/API ở mạng riêng. Không đặt khóa trong JavaScript hoặc gửi cho người dùng. Demo không yêu cầu gateway vì chỉ có dữ liệu mẫu.

## Build và triển khai Node/Docker

```sh
pnpm build
# Chạy API trong terminal thứ nhất
pnpm --filter @admin-start/api start
# Chạy frontend trong terminal thứ hai
PORT=3300 pnpm --filter @admin-start/app start
```

Frontend xuất Node server tại `app/.output/server/index.mjs`; API xuất Next standalone tại `api/.next/standalone/api/server.js`. Production dùng biến môi trường của process. Không sao chép `.env` vào image.

```sh
# Điền .env trước; migration ở bước trên là thao tác riêng
# ADMIN_DATA_SOURCE trong .env quyết định demo/postgres cho cả hai service
docker compose up --build -d
```

Compose chỉ publish app lên loopback `127.0.0.1:3300` và PostgreSQL local `127.0.0.1:5544`; API ở mạng nội bộ. Cấu hình TLS/gateway ở phía trước app khi dùng dữ liệu thật. Reverse proxy phải tắt response buffering cho HTML để giữ streaming.

Nitro `preset: "node-server"` trong `app/vite.config.ts` là ranh giới triển khai. Khi đổi nền tảng, đổi adapter/cấu hình runtime và kiểm tra khả năng streaming; giữ nguyên route/loader/server-function. Backend PostgreSQL hiện nhắm Node.js, không nhắm Edge.

## Kiểm tra

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:http
pnpm exec playwright install chromium
pnpm test:e2e
# Cloud có Chromium hệ thống:
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium pnpm test:e2e
# Chỉ dùng database thử nghiệm bỏ được, tên bắt buộc admin_start_test:
TEST_DATABASE_URL='postgresql://.../admin_start_test' pnpm test:postgres
```

HTTP tests chạy output production và kiểm tra HTML SSR/noindex/404, thời điểm flush streaming, bảo vệ gateway/API và lỗi upstream. Browser tests kiểm tra hydration, URL, reload, phân trang, theme và menu mobile. Test PostgreSQL chạy migration hai lần, seed dữ liệu thử, kiểm tra query chống injection, SSR và chặn mismatch. Test này xóa dữ liệu trong bảng thử, không dùng với dữ liệu thật.

TanStack có thể đợi toàn bộ nội dung trước khi trả HTML cho crawler. Kiểm tra streaming dùng User-Agent trình duyệt đầy đủ; test không thêm delay vào code ứng dụng.

Phạm vi hiện tại là tổng quan và catalog chỉ đọc; chưa có CRUD, đăng nhập, phân quyền hoặc nối dữ liệu nghiệp vụ của CRM cũ.
