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

## ⏳ Phase 5 — Testing & QA
- `pnpm typecheck` ✅, `pnpm build` ✅ (35 routes).
- Manual visual QA pass still recommended at 360/390/768/1024/1440px.

## ⏳ Phase 6–7 — Real backend & deployment
- Not started. Requires decisions: DB (Postgres+Prisma candidate), auth provider, image storage, deploy target.
- Service interfaces are already adapter-shaped for the swap.

## Known gaps / demo limitations
- Mock persistence is in-memory (resets on server restart) — acceptable for demo per spec §10 warning.
- Edit works only for user-created listings; seed listings are read-only.
- Requirement moderation API returns 501 (stub).
- Fonts are fallbacks — swap in licensed Switzer/Hind Siliguri files when available.
- i18n is client-side dictionary (default Bangla); route-prefix `/en` strategy not implemented.
