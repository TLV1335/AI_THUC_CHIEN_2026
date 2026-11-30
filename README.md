# AI_THUC_CHIEN_2026 — Website giới thiệu Team (PM, BA, FE, BE)

Website giới thiệu thông tin tổng quan của team 4 thành viên (`PM`, `BA`, `FE`, `BE`) và hồ sơ chi tiết từng thành viên, tổ chức tách biệt thành 2 thư mục chuyên biệt `frontend/` và `backend/`.

## Cấu trúc thư mục
- `backend/`: REST API service (Express + TypeScript + Zod + Vitest), chạy mặc định ở cổng `4000`.
- `frontend/`: Giao diện Web (Next.js 15 App Router + React 19 + Tailwind CSS v4 + Zod + Vitest), chạy mặc định ở cổng `3000` và proxy `/api/*` sang `BACKEND_URL`.
- `docs/`: Tài liệu PRD/SRS (`docs/product/team-website.md`) và thiết kế kiến trúc (`docs/architecture/team-website.md`).

## Chạy ở Local
1. Chạy Backend:
   ```bash
   cd backend && npm install && npm run dev
   ```
2. Chạy Frontend (terminal khác):
   ```bash
   cd frontend && npm install && npm run dev
   ```
Mở trình duyệt tại `http://localhost:3000`.

## Chạy bằng Docker Compose
```bash
docker compose up --build
```
