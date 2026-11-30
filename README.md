# AI_THUC_CHIEN_2026 — Website giới thiệu Team (PM, BA, FE, BE)

Website giới thiệu thông tin tổng quan của team 4 thành viên (`PM`, `BA`, `FE`, `BE`) và hồ sơ chi tiết từng thành viên, được xây dựng theo quy trình `open-sdlc-skills`.

## Công nghệ sử dụng
- **Frontend & BFF API:** Next.js 15 (App Router), React 19, TypeScript (`strict`), Tailwind CSS v4
- **Schema Validation:** Zod
- **Testing:** Vitest, React Testing Library
- **Container:** Docker (`Dockerfile`, `docker-compose.yml`)

## Chạy ở Local
```bash
npm install
npm run dev
```
Mở trình duyệt tại `http://localhost:3000`.

## Kiểm tra chất lượng (Typecheck, Test, Build)
```bash
npm run typecheck
npm test
npm run build
```

## Tài liệu dự án
- **PRD / SRS:** [docs/product/team-website.md](docs/product/team-website.md)
- **Architecture Design:** [docs/architecture/team-website.md](docs/architecture/team-website.md)
