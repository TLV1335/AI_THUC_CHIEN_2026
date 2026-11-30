# Architecture Design: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** accepted
**PRD:** [team-website.md](../product/team-website.md)

## 1. Tech Stack & Language Choices
- **Frontend & BFF API:** **Next.js (App Router) + React + TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) + Tailwind CSS**.
  - *Reason:* Single TypeScript build lane sharing strict Zod-validated schemas between Backend API routes and React UI components, aligning with `/architect-design` (TypeScript for browser + IO-bound BFF).
- **Schema & Boundary Validation:** **Zod** parses external data (`src/data/team-members.json`) and API responses on both server and client.
- **Testing:** **Vitest + React Testing Library + jsdom** for unit, API contract, and UI component tests; `tsc --noEmit` as the type-check gate.
- **Containerization:** Multi-stage `Dockerfile` + `docker-compose.yml` for local/production parity.

## 2. Component Layout
- `src/lib/schemas.ts`: Zod schemas & inferred TypeScript types (`Role`, `MemberSummary`, `MemberDetail`, `TeamInfo`, `TeamPayload`).
- `src/lib/team-service.ts`: Server-side data access & filtering (`getTeamOverview`, `listMembers(role?)`, `getMemberById(id)`), validating seed JSON with Zod.
- `src/app/api/team/route.ts`: `GET /api/team` — returns team overview + 4 member summaries (supports `?role=PM|BA|FE|BE`).
- `src/app/api/members/[id]/route.ts`: `GET /api/members/:id` — returns full member profile or `404` JSON error.
- `src/app/page.tsx` & `src/components/*`:
  - `HeroSection`: Team name, slogan, description, featured team profile, CTA smooth-scrolling to `#members`, and direct Gmail link (`leluongthang861@gmail.com`).
  - `TeamDirectory`: Fetches `/api/team`, handles loading skeleton & error retry states, role filter (`All`, `PM`, `BA`, `FE`, `BE`), responsive card grid, and native `<dialog>` detail modal.
  - `MemberCard`: Semantic `<article>` card with avatar, name, role badge, short bio, skills tags, and "Xem chi tiết" button.
  - `MemberDetailDialog`: Native `<dialog closedby="any">` with `showModal()`, `overscroll-behavior: contain`, light-dismiss fallback, experience, featured projects, and safe contact links.

## 3. Data Flow & Failure Paths
1. Client loads `/` → `TeamDirectory` fetches `GET /api/team` → parses response with `TeamApiResponseSchema.safeParse()`.
2. While loading → renders accessible skeleton cards without layout shift.
3. On network/HTTP/validation error → renders friendly error banner with "Thử lại" button.
4. Clicking "Xem chi tiết" → fetches `GET /api/members/:id` → opens native `<dialog>` via `showModal()`.

## 4. Test Strategy (TDD)
- **Service & Contract tests (`src/lib/__tests__/team-service.test.ts`):** Verify Zod schema validation, 4 roles (`PM`, `BA`, `FE`, `BE`), role filtering, and `null`/`404` handling for unknown IDs.
- **UI & Interaction tests (`src/components/__tests__/team-directory.test.tsx`):** Verify loading state, error/retry state, rendering 4 members, role filtering (`All`/`PM`/`BA`/`FE`/`BE`), and opening/closing member detail dialog.
- **Gates:** `npm run typecheck` (`tsc --noEmit`), `npm test` (`vitest run`), and `npm run build` (`next build`).
