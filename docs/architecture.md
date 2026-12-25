# Neer (নীড়) — Architecture (v0.1)

## Stack
- **Framework:** Next.js 16 (App Router) + React 19 + strict TypeScript
- **Styling:** Tailwind CSS 4 (design tokens from the UI/UX spec — placeholder until spec lands)
- **Validation:** zod
- **Package manager:** pnpm
- **Future backend:** TBD (Postgres + Prisma is the leading candidate; decided before Phase 4)

## Directory layout
```
app/                  # App Router pages + API routes
  api/listings/       # GET /api/listings, GET /api/listings/[id]
  api/requirements/   # GET /api/requirements
  api/areas/          # GET /api/areas
src/
  lib/
    types/            # Domain types (PropertyListing, HomeRequirement, ...)
    api/
      client.ts       # Browser fetch wrapper — always calls same-origin /api
      queries.ts      # Shared query param types
      mock/           # Seed data + area constants
    services/         # Service layer — mock now, real backend later
    utils.ts          # cn(), formatBdt()
  components/         # Shared UI components
docs/                 # Strategy, architecture, phase notes
public/mock/          # Placeholder listing images (SVG)
```

## The mock → real contract
This is the most important architectural decision:

- **Browser** only ever calls same-origin `/api/*` via `src/lib/api/client.ts`.
- **API routes** call `src/lib/services/*`, which today return in-process mock data.
- When the real backend exists, only `src/lib/services/*` changes (fetch `API_BASE_URL` or query the DB directly). Routes, client, and UI stay untouched.
- API responses use a consistent envelope: `{ data, meta? }` / `{ error: { code, message } }`.

Server components should call services directly (not via HTTP self-fetch) — same pattern as sibling projects.

## Data model (initial)
See `src/lib/types/index.ts`. Key entities:
- `Area` — Mirpur-12, Pallabi, Uttara Sector 18
- `PropertyListing` — price, beds/baths, furnishing, verification status, `isDemo` flag, no public contact info
- `HomeRequirement` — budget range, preferred areas, move-in window, urgency
- `User` / `Auth` — deferred to the auth phase

## Privacy rule
Contact fields (phone, email, exact address) live only in the backend/private tables. Public DTOs expose `postedByName` and nothing else.

## Localization
All visible strings go through a messages layer (bn default + en). UI copy must never be hardcoded — enforced from the first real page build onward.

## Phases (agreed workflow)
1. ✅ Foundation — scaffold, types, mock API, docs (this phase)
2. ⏳ Design system — apply `Neer_Master_UI_UX_Design_Specification.md` + visual references
3. ⏳ Core pages — browse, listing detail, requirement browse (open access)
4. ⏳ Auth + posting flows — registration, listing/requirement creation, saves, inquiries, visit requests
5. ⏳ Real backend — DB schema, auth, real API integration
6. ⏳ Admin dashboard — manual verification queue
7. ⏳ Testing, deployment, launch validation
