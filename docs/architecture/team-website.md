# Architecture Design: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** accepted
**PRD:** [team-website.md](../product/team-website.md)

## 1. Tech Stack & Folder Separation
- **`backend/` (Express + TypeScript + Zod + Vitest):**
  - Standalone REST API service running on port `4000`, validating `src/data/team-members.json` with Zod.
  - Endpoints: `GET /health`, `GET /api/team?role=PM|BA|FE|BE`, `GET /api/members/:id`.
- **`frontend/` (Next.js 15 App Router + React 19 + TypeScript + Tailwind CSS v4 + Zod + Vitest):**
  - Standalone web UI running on port `3000`, proxying `/api/:path*` to `BACKEND_URL` (default `http://localhost:4000`).
  - Uses `strict: true` and `noUncheckedIndexedAccess: true` in both `backend` and `frontend`.
- **Containerization:** Dedicated `backend/Dockerfile` and `frontend/Dockerfile` orchestrated via root `docker-compose.yml`.
