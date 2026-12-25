# Neer (নীড়) — Master UI/UX Design Specification
**Version:** 1.0  
**Status:** Approved visual direction for MVP  
**Product:** Neer (নীড়) — Bangladesh Rental Marketplace  
**Tagline:** যেখানে খুঁজে পাবেন নিজের ঘর।
**Design reference:** User-provided Switzer real-estate mobile UI reference images  
**Platforms:** Responsive Web (Desktop, Tablet, Mobile)  
**Languages:** Bangla (default) + English

---

## 1. Product Vision

Neer (নীড়) is a two-sided rental marketplace for Bangladesh. It helps people:

1. Find available rental homes.
2. Publish a property for rent.
3. Publish a home requirement when they are looking for a place.
4. Connect through private inquiries and arrange property visits.

This is **not a social network and not a Facebook clone**. Posts are structured marketplace records, not unrestricted social posts. The product has two primary listing types:

- **Property Listing:** created by an owner or an authorized representative.
- **Home Requirement:** created by a tenant or someone searching on behalf of a household.

A single account may perform both roles. Do not force a user to permanently choose “Owner” or “Tenant” at first visit.

### Product principles

- Browse before registration.
- Make the next action obvious.
- Keep phone numbers private by default.
- Separate identity verification from property/authorization verification.
- Clearly distinguish demo content from real listings.
- Do not claim a property is available unless its availability has been confirmed.
- Prioritize accurate information, readable Bangla, and fast mobile use.
- Keep the same API/data contract when replacing Mock API with the real backend.

---

## 2. Visual Direction — Follow the Supplied Reference

The supplied reference images establish the visual identity. Use them as the primary design source, not as loose inspiration.

### 2.1 Design characteristics

- Warm ivory/off-white screens.
- Deep burgundy red for primary actions and selected states.
- Charcoal typography.
- Muted dusty-rose secondary accent.
- Large, high-quality property photography.
- Strong, oversized editorial headings in hero areas.
- Rounded image frames, pill-shaped filters and compact metadata chips.
- Thin borders and restrained shadows.
- Spacious layouts; avoid dense dashboard-style clutter.
- Minimal iconography.
- Light theme as the MVP default.

Do not introduce a blue/green SaaS dashboard palette, heavy gradients, excessive glassmorphism, neon colors, or a generic Bootstrap look.

### 2.2 Color tokens

| Token | Hex | Usage |
|---|---|---|
| `--color-bg` | `#F5EEE7` | Main page and app background |
| `--color-surface` | `#FBF7F2` | Cards, panels, form surfaces |
| `--color-text` | `#212121` | Main text and headings |
| `--color-muted` | `#6E625D` | Secondary text |
| `--color-rose` | `#9F7070` | Secondary accent, subtle labels |
| `--color-primary` | `#770101` | Main CTA, active tab, selected filters |
| `--color-primary-hover` | `#5F0001` | Hover/pressed primary action |
| `--color-border` | `#E2D6CC` | Borders and separators |
| `--color-chip` | `#EAE0D7` | Metadata chips and inactive pills |
| `--color-white` | `#FFFFFF` | Image/card contrast where needed |
| `--color-success` | `#287A55` | Verified/positive status only |
| `--color-warning` | `#A66A18` | Pending/reconfirmation |
| `--color-danger` | `#B3261E` | Rejected/error/destructive |

The four reference palette colors must remain the core brand colors. Semantic colors are limited to status and feedback.

### 2.3 Typography

**English:** Switzer. Use the official font files if the project has a valid license/source. If not available, use a legally accessible close sans-serif fallback until the licensed font is added.

**Bangla:** Hind Siliguri. Use it for Bangla text, headings, labels, navigation and form controls. It pairs well with the clean geometric feel of Switzer and has good Bengali readability.

Recommended CSS font stacks:

```css
:root {
  --font-en: "Switzer", "Inter", Arial, sans-serif;
  --font-bn: "Hind Siliguri", "Noto Sans Bengali", sans-serif;
}

html[lang="en"] body {
  font-family: var(--font-en);
}

html[lang="bn"] body {
  font-family: var(--font-bn);
}
```

For mixed Bangla/English content, use language-aware spans or Unicode script detection only where necessary. Do not force English font on Bengali glyphs.

Typography scale (desktop / mobile):
- Display: 64/44 px, weight 600–700, tight line-height.
- H1: 48/36 px, weight 600.
- H2: 36/28 px, weight 600.
- H3: 24/22 px, weight 600.
- Body large: 18/17 px.
- Body: 16 px.
- Small/meta: 13–14 px.
- Button: 15–16 px, weight 600.

Bangla line-height should be slightly more generous than English. Avoid overly tight Bengali line-height.

### 2.4 Shape, spacing and elevation

- Main card radius: 20–24 px.
- Image radius: 18–22 px.
- Input radius: 14–16 px.
- Button radius: 999 px for pill CTAs; 14 px for compact controls.
- Chip radius: 999 px.
- Standard spacing unit: 4 px.
- Main content max width: 1240 px.
- Desktop horizontal page padding: 48–64 px.
- Tablet padding: 28–32 px.
- Mobile padding: 20 px (never below 16 px).
- Use soft, low-contrast shadows only when a card needs separation.

---

## 3. Responsive Design Rules

Build one responsive website with purpose-designed desktop and mobile layouts.

### Desktop (≥ 1200 px)
- Full horizontal navigation.
- Main content max-width around 1240 px.
- Property results use 3 columns where space allows.
- Search/filter controls may be horizontal or a left sidebar.
- Details page uses a wide image gallery and a sticky inquiry panel.
- Dashboard uses a left sidebar and main content area.
- Admin tables can use full-width data grids.

### Tablet (768–1199 px)
- Compact navigation.
- 2-column property cards.
- Filters open in a drawer or popover.
- Dashboard sidebar may collapse.
- Details page can use 2 columns only when content remains readable.

### Mobile (≤ 767 px)
- Match the supplied mobile reference as closely as practical.
- Compact top bar with logo and menu/profile actions.
- Single-column listing cards.
- Search and filter controls stack vertically.
- Filter screen/drawer uses full-screen or near-full-screen layout.
- Sticky bottom action on Property Details.
- Dashboard navigation becomes a bottom bar or slide-out menu.
- Touch targets at least 44×44 px.
- No horizontal page overflow.
- Avoid dense tables; use stacked rows/cards.

Do not simply shrink the desktop layout. Mobile is a first-class experience.

---

## 4. Brand and Global Navigation

### Logo direction
- Wordmark: `নীড়` with `Neer` as the Latin rendering.
- Tagline: `যেখানে খুঁজে পাবেন নিজের ঘর।`
- Use charcoal for the wordmark and burgundy as the accent color, or a burgundy symbol with charcoal wordmark.
- Keep the logo simple and typographic. Do not copy the reference brand's house/roof mark.
- Create an original small geometric home/check symbol if an icon is needed.

### Desktop header
Left:
- Neer (নীড়) logo

Center:
- বাসা খুঁজুন / Find a Home
- প্রয়োজন পোস্ট / Home Requests
- কীভাবে কাজ করে / How it Works

Right:
- Language switcher: বাংলা | EN
- Login
- Primary CTA: `বাসা পোস্ট করুন` / `Post a Property`

### Mobile header
- Logo on left.
- Language switcher and menu/profile on right.
- Keep header compact.
- Use a clear mobile menu with the same navigation destinations.

### Footer
- About Neer (নীড়)
- How it Works
- Browse Properties
- Home Requirements
- Safety & Verification
- Contact
- Terms & Privacy
- Language switcher
- Copyright

---

## 5. Language and Localization

Only two languages in MVP:
1. **Bangla (`bn`) — default**
2. **English (`en`)**

### Rules
- First visit defaults to Bangla.
- Provide a visible language switcher in header and footer.
- Switching language must preserve the current page and relevant query/filter state.
- Use translated UI labels, validation messages, empty states, status labels, emails and navigation.
- Property/user-generated content may remain in the language entered by its author; do not silently machine-translate it.
- Store locale-independent values in the database (e.g. `AVAILABLE`, not translated strings).
- Format currency as BDT: `৳ ১৫,০০০` in Bangla UI and `৳15,000` in English UI.
- Format dates and numbers according to selected locale.
- Avoid mixing Bangla and English in the same sentence unless it is a familiar product/technical term.

Suggested route strategy:
- Bangla default routes without prefix: `/properties`
- English routes with prefix: `/en/properties`
- Keep a locale dictionary rather than hardcoding UI copy in components.

Suggested translation keys:
- `nav.findHome`
- `nav.homeRequests`
- `nav.postProperty`
- `home.hero.title`
- `home.hero.subtitle`
- `property.monthlyRent`
- `property.verified`
- `property.availability`
- `request.postRequirement`
- `inquiry.send`
- `visit.request`
- `common.loading`
- `common.error`
- `common.empty`

---

## 6. Information Architecture and Routes

### Public routes
| Route | Page | Purpose |
|---|---|---|
| `/` | Homepage | Explain product and route users to the two marketplace flows |
| `/properties` | Property Marketplace | Search and browse available rental listings |
| `/properties/[id]` | Property Details | Full listing information and inquiry |
| `/requests` | Home Requirement Marketplace | Browse tenant requirements |
| `/requests/[id]` | Requirement Details | View requirement and respond privately |
| `/locations` | Locations | Browse supported areas |
| `/how-it-works` | How It Works | Explain owner/tenant journeys and verification |
| `/about` | About | Explain the service |
| `/contact` | Contact | Contact and support |
| `/login` | Login | Authenticate |
| `/register` | Register | Create account |
| `/forgot-password` | Password Recovery | Recover account |

### Authenticated user routes
| Route | Page | Purpose |
|---|---|---|
| `/dashboard` | User Dashboard | Unified account overview |
| `/dashboard/properties` | My Properties | Manage own property posts |
| `/dashboard/properties/new` | Create Property | Create a property listing |
| `/dashboard/properties/[id]/edit` | Edit Property | Update own listing |
| `/dashboard/requests` | My Requirements | Manage home requirement posts |
| `/dashboard/requests/new` | Create Requirement | Publish a home requirement |
| `/dashboard/inquiries` | My Inquiries | Track inquiries sent/received |
| `/dashboard/visits` | My Visits | Manage property visits |
| `/dashboard/saved` | Saved Properties | Favorites |
| `/dashboard/profile` | Profile | Personal/account details |
| `/dashboard/settings` | Settings | Language, privacy and account settings |

### Admin routes
| Route | Page | Purpose |
|---|---|---|
| `/admin` | Admin Overview | Operational summary |
| `/admin/properties` | Property Moderation | Review/publish/reject listings |
| `/admin/requests` | Requirement Moderation | Review reported or problematic requests |
| `/admin/users` | User Management | Manage accounts |
| `/admin/verifications` | Verification Queue | Review identity/authorization evidence |
| `/admin/inquiries` | Inquiry Oversight | Resolve support issues |
| `/admin/visits` | Visit Oversight | Track visit coordination |
| `/admin/reports` | Reports | Handle user/property reports |
| `/admin/audit-logs` | Audit Logs | Track admin actions |

---

## 7. Page-by-Page UI Specification

## 7.1 Homepage `/`

### Goal
Within a few seconds, a new visitor must understand:
- Neer helps people find rental homes.
- Owners can publish homes.
- Home seekers can publish what they need.
- Browsing does not require registration.

### Desktop layout
1. Header.
2. Hero: large editorial heading on left; property image composition on right.
3. Main action panel with three clear actions:
   - বাসা খুঁজুন / Find a Home
   - বাসা ভাড়া দিন / Post a Property
   - আমার বাসা প্রয়োজন / Post a Requirement
4. Search bar: location, budget, property type, bedrooms.
5. Featured/new properties (3-column cards).
6. Browse by location (Mirpur-12, Pallabi, Uttara Sector 18 and other enabled areas).
7. How verification works (three concise steps).
8. Recent home requirements preview.
9. Trust/FAQ section.
10. Footer.

### Mobile layout
- Use a strong large heading similar to the supplied `Find your home` screen.
- Short Bangla subtitle.
- One clear primary action: `বাসা খুঁজুন`.
- Two secondary actions: `বাসা ভাড়া দিন`, `বাসা প্রয়োজন পোস্ট করুন`.
- Show search fields as stacked controls or a compact search panel.
- Property cards in one column.
- Keep location and budget visible.
- Avoid an oversized onboarding-only screen that blocks access to actual listings.

### Hero copy (Bangla)
Heading: `আপনার পছন্দের বাসা খুঁজে নিন`
Subtitle: `বাসা খুঁজুন, বাসা ভাড়া দিন, অথবা আপনার প্রয়োজন পোস্ট করুন—সব এক জায়গায়।`

English:
Heading: `Find a place to call home.`
Subtitle: `Discover rental homes, list a property, or post what you need—all in one place.`

---

## 7.2 Property Marketplace `/properties`

### Goal
Help a tenant find relevant homes quickly.

### Desktop
- Page title and result count.
- Search row: area, rent range, property type, bedrooms.
- Left filter sidebar (sticky where appropriate).
- Right results grid (3 columns; 2 on narrower screens).
- Sort: newest, rent low-to-high, rent high-to-low.
- Optional map toggle; map is not required for first MVP if it delays launch.
- Pagination or “Load more”.

### Mobile
- Title + result count.
- Search field.
- Filter and Sort buttons.
- Filter opens full-screen drawer/sheet inspired by the reference filter screen.
- One-column cards with large image.
- Sticky bottom navigation only if it does not obscure content.

### Filters
- Location/area
- Minimum and maximum monthly rent
- Property type
- Listing purpose/type: family, bachelor, sublet, office (only supported categories)
- Bedrooms
- Bathrooms
- Furnished status
- Available from
- Verified-only toggle
- Availability

### Property card
- Cover image.
- Monthly rent in BDT.
- Short title.
- Area and locality.
- Bedrooms, bathrooms, size (if supplied).
- Verified badge only when verification rules are satisfied.
- Availability label.
- Save/favorite action.
- Demo badge for demo seed data.

Never show an invented result count or false verification badge.

---

## 7.3 Property Details `/properties/[id]`

### Desktop
- Breadcrumb.
- Image gallery: large main image + 2–4 supporting images.
- Main column:
  - Title and area
  - Rent and pricing breakdown
  - Property facts
  - Description
  - Amenities
  - Rental terms
  - Verification details
  - Availability last confirmed date
  - Approximate location/map when supported
- Side panel:
  - `Send inquiry`
  - `Request a visit`
  - Save property
  - Owner response information (no public phone number by default)
- Sticky inquiry panel on large screens.

### Mobile
- Large image gallery at top.
- Back, save and share controls.
- Rent and price details.
- Compact chips for rooms/bathrooms/size.
- Description and amenities.
- Verification details in a clear expandable section.
- Sticky bottom CTA: `যোগাযোগের অনুরোধ` / `Send inquiry`.
- Visit request available after inquiry or as a separate action.

### Pricing details must separate
- Monthly rent
- Service charge
- Advance/deposit
- Other mandatory fees
- Negotiable or fixed (if supplied)

Do not hide additional charges.

---

## 7.4 Home Requirement Marketplace `/requests`

This is a core differentiator. It is a structured marketplace feed, not a general social feed.

### Requirement card fields
- Required area(s)
- Budget range
- Bedrooms
- Property type/use
- Needed from date
- Family/bachelor/sublet preference where relevant
- Short note
- Posted date / expiry
- Requirement status
- Respond privately CTA

### Desktop
- Search/filter bar at top.
- Two-column requirement cards or a balanced list.
- Filter by area, budget, bedrooms and needed date.
- Clear label: `বাসা প্রয়োজন` / `Home wanted`.

### Mobile
- Single-column cards.
- Strong area + budget hierarchy.
- One primary `Respond` action.
- Keep tenant's phone, exact current address and sensitive details private.

### Privacy
- Do not publish tenant phone number or exact address.
- A property owner may send a response through the platform.
- Tenant decides whether to accept contact sharing.
- Add report and block controls.

---

## 7.5 Requirement Details `/requests/[id]`

- Requirement summary.
- Area and budget.
- Needed date.
- Property preferences.
- Posted/expiry status.
- `I have a matching property` / `আমার কাছে মিল আছে এমন বাসা আছে` action.
- Owner must sign in to respond.
- Response is a private inquiry, not a public comment.
- No public phone number or sensitive tenant data.

---

## 7.6 Create Property `/dashboard/properties/new`

Use a multi-step form with a visible progress indicator. Save as draft.

### Step 1 — Basic information
- Property title
- Property type
- Rental category
- Description

### Step 2 — Location
- District/city
- Area
- Sector/block/road (only the level needed for a useful listing)
- Address visibility controls
- Map pin optional for MVP

### Step 3 — Rent and terms
- Monthly rent
- Service charge
- Advance/deposit
- Other fees
- Negotiable toggle

### Step 4 — Property facts
- Bedrooms
- Bathrooms
- Size (sqft)
- Floor
- Furnished/unfurnished
- Amenities

### Step 5 — Photos
- Cover photo
- Additional photos
- Upload guidance
- Image validation and preview

### Step 6 — Availability and contact
- Available from
- Availability confirmation
- Preferred inquiry method
- Keep phone private by default

### Step 7 — Review and submit
- Preview the listing
- Consent and accuracy confirmation
- Submit for admin review

Use clear field labels, helpful examples, inline validation and a save-draft action.

---

## 7.7 Create Requirement `/dashboard/requests/new`

Shorter form than Property Creation.

Fields:
- Required area(s)
- Minimum/maximum budget
- Bedrooms
- Property type
- Family/bachelor/sublet/other preference where appropriate
- Needed from date
- Furnished preference
- Additional requirements
- Expiry date
- Contact privacy confirmation

Show a preview before publishing. Requirement posts may require moderation or abuse checks.

---

## 7.8 Authentication

### Login
- Email/phone identifier (final authentication method to be selected in implementation).
- Password or OTP based on selected auth provider.
- Forgot password.
- Language switcher.
- Return user to the action they intended after login.

### Register
- Name.
- Email/phone.
- Password or OTP.
- Terms/privacy consent.
- Do not ask “Are you an Owner or Tenant?” as a permanent role selection.
- Explain that one account can post properties and home requirements.

---

## 7.9 Unified User Dashboard `/dashboard`

### Desktop
- Left sidebar.
- Top welcome/header area.
- Summary cards:
  - My active properties
  - My home requirements
  - New inquiries
  - Upcoming visits
- Recent activity.
- Quick actions:
  - Post a property
  - Post a requirement

### Mobile
- Compact header.
- Summary cards in 2-column grid or horizontal scroll.
- Large quick-action buttons.
- Bottom navigation or slide-out dashboard menu.
- Recent activity in simple stacked cards.

Do not create separate accounts for owners and tenants. Show capabilities based on the user's data and permissions.

---

## 7.10 Dashboard — My Properties

- List/table of own properties.
- Status: Draft, Pending Review, Published, Needs Changes, Rejected, Unavailable, Rented, Archived.
- Edit, preview, mark unavailable, confirm availability.
- Show last confirmed date.
- Show inquiry count and visit requests.
- Never allow one user to edit another user's property.

Mobile: stacked property cards with status and overflow menu.

---

## 7.11 Dashboard — My Requirements

- Requirement posts created by the user.
- Status and expiry.
- Number of private responses.
- Edit, close, renew or delete.
- Mark requirement fulfilled.
- Mobile uses cards, desktop may use a table.

---

## 7.12 Dashboard — Inquiries

Separate:
- Sent inquiries (tenant side).
- Received inquiries (property owner side).

Each inquiry shows:
- Related property or requirement.
- Date.
- Message.
- Status.
- Next action.
- Contact sharing state.

Suggested statuses:
`NEW`, `RESPONDED`, `CONTACT_SHARED`, `CLOSED`, `SPAM`.

No automatic public phone reveal. Contact sharing must be explicit and permission-based.

---

## 7.13 Dashboard — Visits

- Requested date/time window.
- Property.
- Other party's response.
- Status: `REQUESTED`, `ACCEPTED`, `RESCHEDULED`, `COMPLETED`, `CANCELLED`.
- Reschedule/cancel actions.
- Reminder and contact-sharing state.

---

## 7.14 Saved Properties

- Grid of saved property cards.
- Remove saved property.
- Show unavailable/rented status honestly.
- Empty state links back to property search.

---

## 7.15 Profile and Settings

- Name and profile image (optional).
- Email/phone verification state.
- Privacy settings.
- Preferred language (Bangla default).
- Notification preferences.
- Account deletion/request process.
- Verification documents are not publicly visible.

---

## 7.16 Admin Dashboard

Admin is an operational tool, not a public-facing marketing page. It should use the same palette but prioritize clarity and information density.

### Admin overview
- Pending property reviews.
- Pending verifications.
- Published/available listings.
- Stale availability confirmations.
- New inquiries and visit requests.
- Report queue.

### Property moderation
- Property preview.
- Owner details (authorized admin only).
- Consent record.
- Verification evidence status.
- Approve, request changes, reject, unpublish.
- Admin reason required for rejection/changes.

### Verification queue
Keep these distinct:
1. Owner identity verification.
2. Rental authorization verification.
3. Physical property/evidence inspection.
4. Availability confirmation.

A verified identity alone must never mark the property as fully verified.

### Admin users and reports
- User search and account status.
- Report queue.
- Moderation notes.
- Audit trail for sensitive actions.

---

## 8. Shared Component Library

Build reusable components before implementing every page.

### Brand and layout
- `BrandLogo`
- `SiteHeader`
- `MobileMenu`
- `SiteFooter`
- `LanguageSwitcher`
- `PageContainer`
- `SectionHeading`
- `Breadcrumbs`

### Marketplace
- `PropertyCard`
- `PropertyCardSkeleton`
- `PropertyGallery`
- `PropertyFacts`
- `PriceBreakdown`
- `PropertyFilters`
- `FilterDrawer`
- `SortMenu`
- `LocationSelector`
- `RequirementCard`
- `RequirementFilters`
- `VerificationBadge`
- `AvailabilityBadge`
- `DemoDataBadge`
- `EmptyState`
- `ErrorState`
- `Pagination`

### Forms
- `FormField`
- `CurrencyInput`
- `AreaSelect`
- `BedroomSelect`
- `ImageUploader`
- `MultiStepForm`
- `FormProgress`
- `FormActions`

### User actions
- `InquiryForm`
- `VisitRequestDialog`
- `FavoriteButton`
- `ShareButton`
- `ReportDialog`
- `ContactPrivacyNotice`

### Dashboard/admin
- `DashboardSidebar`
- `DashboardMobileNav`
- `StatCard`
- `StatusBadge`
- `DataTable`
- `ConfirmDialog`
- `ReviewActionPanel`
- `AuditLogList`

All components must support both locales and keyboard accessibility.

---

## 9. Interaction and State Design

Every interactive control must work; do not create decorative controls that appear functional.

### Required states for all data-driven pages
- Loading.
- Skeleton loading.
- Empty.
- Error.
- Success.
- Disabled.
- Unauthorized.
- Not found.

### Required behaviors
- Search updates results.
- Filters can be combined and cleared.
- Sort updates ordering.
- Favorites toggle and persist in the current adapter.
- Inquiry validates and submits.
- Visit request validates and submits.
- Forms preserve data when moving between steps.
- Draft save works.
- Image upload validates file type and size.
- Language switch updates all UI copy.
- Mobile menu opens/closes.
- Dialogs and drawers can be dismissed with keyboard and touch.
- Pagination/load more works.

---

## 10. Demo Data and Mock API — Phase 1

The first release will use Mock API/demo data to build and test the complete product experience.

### Demo data requirements
- Use realistic Bangladesh locations and BDT pricing.
- Initial sample areas:
  - Mirpur-12
  - Pallabi
  - Uttara Sector 18
- Include varied property types and rent ranges.
- Include sample Home Requirement posts.
- Include owners, tenants, inquiries, visits and verification states.
- Use realistic but clearly fictional names and contact data.
- Every demo record must be marked as demo in the UI or data metadata.
- Do not use a real person's phone number, NID or private details.
- Demo data must not be represented as real availability.

### Suggested demo coverage
- 12–18 property records.
- 8–12 home requirement records.
- 5–8 demo users across owner/tenant capabilities.
- Several inquiry and visit states.
- Examples of pending, verified, needs-changes, unavailable and rented properties.

### Mock API architecture
Create a service/repository boundary so UI components never import raw mock JSON directly.

Suggested structure:

```text
src/
  app/
  components/
  features/
    properties/
      components/
      services/
      schemas/
      types/
    requirements/
      components/
      services/
      schemas/
      types/
    inquiries/
    visits/
    dashboard/
    admin/
  lib/
    api/
      client.ts
      config.ts
      errors.ts
    i18n/
      bn.ts
      en.ts
      config.ts
  mocks/
    data/
    handlers/
    fixtures/
  types/
```

UI calls feature services, not mock arrays:

```ts
export interface PropertyService {
  list(filters: PropertyFilters): Promise<PaginatedResult<Property>>;
  getById(id: string): Promise<Property | null>;
  create(input: CreatePropertyInput): Promise<Property>;
  update(id: string, input: UpdatePropertyInput): Promise<Property>;
}
```

The mock implementation and real implementation must implement the same interface.

Possible adapters:
- `MockPropertyService`
- `HttpPropertyService`

Select the adapter through environment/configuration, not through scattered conditionals in UI components.

### Persistence warning
A browser-only in-memory mock is fine for early visual prototyping but resets on refresh and is not suitable for a deployed pilot. If the deployed demo needs persistent CRUD, use a persistent mock server or a database-backed demo environment. Clearly label all demo records.

---

## 11. Mock API → Real API Migration — Keep the Pipeline the Same

This is a core technical requirement.

### Must remain stable
- UI component props.
- Feature service interfaces.
- TypeScript domain types.
- Zod input schemas.
- Loading/error/empty behavior.
- Filter and pagination contract.
- Status enums.
- Data mapping/normalization rules.

### What changes later
Only the data adapter and configuration should change:
- Mock adapter → HTTP/API adapter.
- Demo fixtures → real database records.
- Mock auth → real authentication.
- Demo uploads → private/public image storage with access rules.

### Example flow

```text
Page / Component
       |
Feature Hook / Service
       |
Service Interface
       |
  Adapter Selection
    /          \
Mock Adapter  Real API Adapter
    |               |
Demo Fixtures   Next.js API / Server Actions
                    |
               Auth + Validation
                    |
                Prisma ORM
                    |
              PostgreSQL
```

Do not build the UI against a one-off mock shape that cannot be represented by the real database.

### Data contract rules
- Use stable IDs.
- Store enum values in English uppercase form.
- Store money as integer BDT amount (not formatted string).
- Store timestamps in ISO format/UTC.
- Keep display formatting in UI.
- Keep owner contact private in public responses.
- Include `isDemo` or an equivalent source marker.
- Keep verification and availability separate.

---

## 12. Domain Models — MVP Scope

Suggested core entities:
- `User`
- `Property`
- `PropertyImage`
- `PropertyAmenity`
- `HomeRequirement`
- `Inquiry`
- `VisitRequest`
- `Favorite`
- `Verification`
- `PropertyReport`
- `AuditLog`

### Property status concepts

Moderation:
- `DRAFT`
- `PENDING_REVIEW`
- `NEEDS_CHANGES`
- `REJECTED`
- `PUBLISHED`
- `ARCHIVED`

Availability:
- `AVAILABLE`
- `PENDING_CONFIRMATION`
- `UNAVAILABLE`
- `RENTED`

Verification:
- `PENDING`
- `IN_REVIEW`
- `VERIFIED`
- `REJECTED`

Do not collapse these into one status.

### Requirement status
- `DRAFT`
- `PENDING_REVIEW`
- `ACTIVE`
- `PAUSED`
- `FULFILLED`
- `EXPIRED`
- `REJECTED`

---

## 13. Trust, Privacy and Safety UX

- Owner phone number is private by default.
- Tenant phone number is private by default.
- Public property pages must not include private contact details in HTML or API payloads.
- Contact details are shared only after explicit permission.
- Owner identity verification and rental authorization are separate.
- Property inspection/evidence is separate from identity.
- Availability confirmation has its own timestamp.
- Display what was verified, not a vague universal “Verified” claim.
- Use `Last confirmed` date on listings.
- Stale listings should be flagged and reconfirmed before being promoted as available.
- Provide report listing and block/report user actions.
- Keep NID and verification documents in private storage.
- Admin-only access to sensitive verification records.
- Log sensitive admin decisions.
- Do not promise that Neer guarantees a rental or eliminates all fraud.

Suggested public labels:
- `পরিচয় যাচাইকৃত` / `Identity checked`
- `ভাড়া দেওয়ার অনুমতি যাচাইকৃত` / `Rental authorization checked`
- `বাসার তথ্য যাচাইকৃত` / `Property details checked`
- `সর্বশেষ availability নিশ্চিত: [date]` / `Availability last confirmed: [date]`

Only show a label when the corresponding check is actually complete.

---

## 14. Accessibility and Quality

- WCAG-minded contrast for text and controls.
- Do not use color alone to communicate status.
- Keyboard focus states.
- Semantic headings and buttons.
- Alt text for meaningful property images.
- Form labels always visible.
- Error messages linked to inputs.
- Touch targets at least 44 px.
- Respect reduced-motion preference.
- Ensure Bangla characters do not clip in buttons, chips, cards or tables.
- Test at 360 px mobile width and common desktop widths.
- Test long Bangla labels and English translations for overflow.

---

## 15. Suggested Technical Stack

This specification is framework-agnostic at the UI level. For the planned implementation, a suitable stack is:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui primitives, customized to match this design (do not use default shadcn theme unchanged)
- React Hook Form + Zod for complex forms
- Mock service adapter for Phase 1
- Later: Next.js Route Handlers/Server Actions + Prisma + PostgreSQL
- Image storage provider selected before real uploads
- Authentication provider/implementation selected before real accounts

Keep components focused and avoid premature overengineering.

---

## 16. Development Roadmap

### Phase 0 — Design Foundation
- Add Switzer and Hind Siliguri fonts.
- Add design tokens.
- Create buttons, inputs, chips, cards, badges, dialogs and navigation.
- Create responsive shell.
- Add Bangla/English dictionaries.
- Verify font rendering and palette against the supplied images.

### Phase 1 — Public Marketplace with Mock API
1. Homepage.
2. Property listing/search/filter.
3. Property details.
4. Home requirement feed.
5. Requirement details.
6. Login/register screens (demo auth if needed).
7. Loading, empty, error and demo states.

### Phase 2 — User Features with Mock API
1. Create/edit property.
2. Create/edit requirement.
3. Unified dashboard.
4. Favorites.
5. Inquiries.
6. Visit requests.
7. Profile/settings.

### Phase 3 — Admin MVP with Mock API
1. Admin overview.
2. Property moderation.
3. Verification queue.
4. Requirement moderation.
5. User/report management.
6. Audit log UI.

### Phase 4 — Real Data Integration
1. Finalize database schema.
2. Implement real auth and server-side authorization.
3. Implement real adapters behind existing service interfaces.
4. Add private contact handling.
5. Add secure image storage.
6. Add rate limits and abuse protection.
7. Migrate/replace demo fixtures with explicitly permissioned real listings.
8. Keep demo records clearly separated.

### Phase 5 — Pilot Launch
- Start with Mirpur-12, Pallabi and Uttara Sector 18.
- Launch only with permissioned, current listings.
- Manually verify early listings.
- Monitor inquiry response and visit completion.
- Collect owner and tenant feedback.
- Expand areas only after the first pilot shows useful activity.

---

## 17. Definition of Done — MVP

The MVP is ready for internal demo when:
- All public routes render responsively.
- All pages use the approved palette and typography.
- Bangla is the default locale.
- English switch works across all UI.
- Property and requirement feeds work with mock services.
- Search, filters and sorting work.
- Property and requirement forms validate.
- User dashboard supports both types of activity.
- Inquiry and visit flows work in demo mode.
- Admin can review demo listings and verification states.
- Demo data is visibly marked.
- No private phone or identity data is exposed.
- No buttons are decorative/inert.
- Loading, empty, error and success states exist.
- `npm run build` and type checks pass.

The MVP is ready for a real pilot only when:
- Real listings have owner permission.
- Availability has been recently confirmed.
- Verification labels reflect checks actually completed.
- Real auth and server-side authorization are active.
- Contact privacy and document security are implemented.
- A manual support/verification workflow exists.

---

## 18. Final Design Decisions (Do Not Change Without Review)

1. Use the supplied Switzer reference as the primary visual direction.
2. Keep the core colors: `#F5EEE7`, `#212121`, `#9F7070`, `#770101`.
3. Use Switzer for English and Hind Siliguri for Bangla.
4. Bangla is the default language; English is the only alternate language in MVP.
5. Build responsive Desktop, Tablet and Mobile experiences.
6. Homepage must offer three clear paths: Find a Home, Post a Property, Post a Home Requirement.
7. One user account can act as both owner and tenant.
8. Product is a structured two-sided marketplace, not a social network.
9. Use Mock API first, but preserve the same service interfaces and data contracts for real API integration.
10. Start demo areas with Mirpur-12, Pallabi and Uttara Sector 18.
11. Keep owner and tenant contact information private by default.
12. Never misrepresent demo data as real or available.

**This document is the source of truth for Neer (নীড়) MVP UI/UX and frontend implementation.**
