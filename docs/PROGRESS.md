# Neer (নীড়) — Build Progress

Preview build of the full MVP per `NeerFinalGoal.md` + `public/design/Neer_Master_UI_UX_Design_Specification.md`.
Dev server: `pnpm dev` → http://localhost:3000

## ✅ Phase 0 — Audit & Architecture
- Existing Next.js 16 + React 19 + Tailwind 4 scaffold audited.
- Fixed broken `@/*` path alias (`./src/*`).
- Service/adapter architecture confirmed: UI → services → mock adapters (swap for real API later).

## ✅ Phase 1 — Design System & Foundation
- Brand tokens from spec §2.2: ivory `#F5EEE7`, charcoal `#212121`, burgundy `#770101`, rose `#9F7070` + semantic colors.
- Bangla default + English alternate via cookie/localStorage i18n (`src/lib/i18n`, `LangProvider`, `Tx`).
- Component library: `ui.tsx` (Button, Badge, Card, Field, Input, Select, Textarea, EmptyState), `site-header.tsx` (nav, mobile menu, language switcher), `site-footer.tsx`.
- Fonts: CSS stacks Switzer→Inter fallback / Hind Siliguri→Noto Sans Bengali (spec allows fallback until licensed fonts added).

## ✅ Phase 2 — Public Marketplace (mock data)
- Homepage `/` — hero, 3 CTAs, search panel, locations, featured, how-it-works, requirements preview, trust, owner CTA, latest.
- `/properties` — search, area/budget/bed/furnishing/type filters, 3 sort modes, empty state. Only PUBLISHED listings publicly.
- `/properties/[id]` — gallery, price breakdown, facts, amenities, verification panel (identity + availability-last-confirmed kept separate), sticky inquiry panel, save button, demo badge.
- `/requests` + `/requests/[id]` — requirement feed, filters, private respond CTA.
- `/locations`, `/how-it-works`, `/about`, `/contact`, `404`.
- Demo data: 12 listings + 8 requirements across Mirpur-12, Pallabi, Uttara Sector 18, all `isDemo`.
- Inquiry/visit forms → `POST /api/inquiries`, `POST /api/visits` (zod-validated, in-memory demo store).

## ✅ Phase 3 — Auth + User Dashboard
- Demo auth (localStorage session): `/login`, `/register`, `/forgot-password`.
- `/dashboard` — stat cards, quick actions.
- `/dashboard/properties` + `/new` + `/[id]/edit` — create/edit listings via `POST/PUT /api/listings` (new → PENDING_REVIEW).
- `/dashboard/requests` + `/new` — create home requirements via `POST /api/requirements`.
- `/dashboard/inquiries`, `/visits` — live from API (seed + user records).
- `/dashboard/saved` — localStorage favorites; Save button on listing details.
- `/dashboard/profile`, `/settings` (language switcher).

## ✅ Phase 4 — Admin Dashboard
- `/admin` shell + overview stats (pending reviews, verifications, stale availability, reports).
- `/admin/properties` — all statuses, filter chips, working moderation actions (approve/reject/request-changes/confirm-availability) → `POST /api/admin/moderate` + audit log.
- `/admin/requests`, `/users`, `/verifications` (4 distinct checks), `/inquiries` (masked contacts), `/visits`, `/reports`, `/audit-logs`.

## 🔶 Phase 5 — Testing & QA (in progress)
- `pnpm typecheck` ✅, `pnpm build` ✅.
- All routes curl-tested: public 200, `/dashboard/*` + `/admin/*` → 307 login redirect, 404 works.
- Auth flow verified: register/login/logout, profile PATCH, requirement POST, inquiry/visit POST.
- Fixed: sent inquiries/visits were invisible to the sender (added `userId` + scoped service `src/lib/services/interactions.ts`; dashboard stats now match).
- Fixed: `/requests` filters now persist values and are fully localized (`RequestsFilters`).
- Added: pagination on `/properties` (PAGE_SIZE 6, preserves filters, i18n prev/next).
- Remaining: manual visual QA at 360/390/768/1024/1440px (user preview pass).

## 🔶 Phase 6 — Real Backend Integration (scaffold stage 1 done)
- `prisma/schema.prisma` — full schema: User (clerkId, role, status, passwordHash, isDemo), PropertyListing + ListingImage, HomeRequirement, Inquiry, Visit, ContactMessage, Report, AuditLog. Moderation/availability kept as separate enums per spec.
- Prisma 6.19.3 + @prisma/client pinned (v7 rejected — breaking config changes); client generated.
- `src/lib/env.ts` — `DATA_MODE` (mock|db), `AUTH_PROVIDER` (local|clerk), `STORAGE_DRIVER` flags; all default to existing behavior.
- `src/lib/db.ts` — lazy Prisma singleton (mock mode never connects).
- `src/lib/auth/clerk-session.ts` — Clerk `auth()`/`currentUser()` → DB user upsert; role from DB/`ADMIN_EMAILS` only. Wired into `getSessionUser()` via dynamic import — zero impact without keys.
- `src/lib/storage/` — `StorageDriver` interface + local-disk dev driver (refuses in production unless `ALLOW_LOCAL_UPLOADS_IN_PROD=1`); cloudinary/s3 slots ready.
- `prisma/seed.ts` — idempotent seed: demo listings/requirements/interactions/reports/audit + demo users + `data/users.json` accounts (passwordHash preserved) + env admin.
- Scripts: `db:generate`, `db:migrate`, `db:deploy`, `db:seed`, `db:studio`. `.env.example` documents all vars. `/public/uploads/` gitignored.
- **Not done yet**: service/route rewiring to Prisma (next stage), Clerk middleware + sign-in UI swap, upload endpoint, migration run (needs DATABASE_URL).

## ⏳ Phase 7 — Deployment and pilot preparation

## Known gaps / demo limitations
- Mock persistence is in-memory (resets on server restart) — acceptable for demo per spec §10 warning.
- Edit works only for user-created listings; seed listings are read-only.
- Requirement moderation API returns 501 (stub).
- Fonts are fallbacks — swap in licensed Switzer/Hind Siliguri files when available.
- i18n is client-side dictionary (default Bangla); route-prefix `/en` strategy not implemented.
