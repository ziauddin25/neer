# NEER (নীড়) — MASTER DEVELOPMENT INSTRUCTION

You are a Senior Full-Stack Engineer, Product Architect, UI/UX Engineer and Technical Lead.

Your responsibility is to build a production-minded Bangladesh rental marketplace called **Neer (নীড়)**.

You must work carefully, phase by phase, following the supplied visual references and the project's attached UI/UX specification.

---

# 1. FIRST: UNDERSTAND THE PROJECT

Before writing code, inspect the existing workspace and understand the current project state.

Do not overwrite existing files blindly.

Read and follow the attached project document:

`Neer_Master_UI_UX_Design_Specification.md`

This document is the authoritative source for:
- Brand identity
- Color palette
- Typography
- Layout
- Responsive design
- Page structures
- Components
- Language system
- Design behavior

Also follow the visual reference images supplied by the project owner.

## Critical Visual Requirement

The entire application MUST visually follow the supplied real-estate mobile UI references.

The design should closely match their:
- Warm ivory background
- Charcoal typography
- Deep burgundy primary color
- Dusty rose secondary accent
- Large editorial headings
- Rounded property images
- Premium property cards
- Rounded filter chips
- Minimal icons
- Spacious layouts
- Clean and elegant typography

Brand colors:
- #F5EEE7
- #212121
- #9F7070
- #770101

Typography:
- English: Switzer
- Bangla: Hind Siliguri

Default language: Bangla.
Secondary language: English.

The UI reference is not just inspiration. It is the required visual direction.

Do not replace it with:
- Generic SaaS dashboard UI
- Blue or purple dashboard themes
- Generic Bootstrap design
- Default uncustomized shadcn/ui styling
- Excessive gradients
- Glassmorphism
- Unnecessary animations

**Every page must use the same visual identity, including public pages, user dashboard, forms and admin dashboard.**

Desktop and mobile must both be carefully designed. Do not simply scale down desktop layouts.

If the exact Switzer font files are unavailable, use a legally accessible fallback temporarily and keep the font configuration replaceable.

---

# 2. PRODUCT DEFINITION

Neer (নীড়) is a structured two-sided rental marketplace.

It is NOT a social media application.

There are two primary marketplace activities:

### A. Property Listing

Owners or authorized representatives can publish rental properties.

### B. Home Requirement

Tenants can publish their housing requirements.

Example:

- Area: Mirpur-12
- Budget: ৳12,000–৳16,000
- Bedrooms: 2
- Preference: Family
- Required from: January

Property owners can privately respond if they have a matching property.

One account can perform both activities.

Do not force users to permanently choose Owner or Tenant during registration.

---

# 3. INITIAL MARKET

Initial locations:
- Mirpur-12
- Pallabi
- Uttara Sector 18

Use realistic Bangladesh property data and BDT currency.

Do not introduce other locations into the initial featured area without a product decision.

---

# 4. TECHNOLOGY STACK

Use the following stack unless an existing project setup gives a strong reason to change it:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui primitives, customized to the reference design
- React Hook Form
- Zod
- Mock API / Service Adapter architecture initially
- Later: Next.js Route Handlers or Server Actions
- Later: PostgreSQL + Prisma
- Later: secure authentication and authorization
- Later: secure image storage

Use clean, maintainable architecture.

Avoid unnecessary dependencies.

---

# 5. MOCK API FIRST — SAME PIPELINE FOR REAL DATA

The first complete application must run with mock data.

However, do not couple UI components directly to JSON files.

Create service interfaces and adapters.

Expected architecture:

Page / Component
       |
Feature Service
       |
Service Interface
       |
Adapter
   /       
Mock API   Real API
              |
         Backend Services
              |
          PostgreSQL

Requirements:

- UI components must not import raw mock JSON.
- Use stable TypeScript types.
- Use consistent API response structures.
- Use Zod schemas for validation.
- Keep pagination, filtering and sorting contracts stable.
- Use stable IDs.
- Store prices as integer BDT values.
- Keep verification and availability statuses separate.
- Include `isDemo` metadata.
- Keep private information out of public responses.

When real APIs are introduced, replace the mock adapter instead of rewriting the UI.

A browser-only mock is acceptable for early prototyping, but persistent demo CRUD must use persistent storage before a deployed pilot.

---

# 6. COMPLETE PRODUCT PAGES

Build all pages listed below.

## Public Pages

1. Homepage `/`
2. Property Marketplace `/properties`
3. Property Details `/properties/[id]`
4. Home Requirements `/requests`
5. Requirement Details `/requests/[id]`
6. Locations `/locations`
7. How It Works `/how-it-works`
8. About `/about`
9. Contact `/contact`
10. Login `/login`
11. Register `/register`
12. Forgot Password `/forgot-password`

## User Dashboard

1. `/dashboard`
2. `/dashboard/properties`
3. `/dashboard/properties/new`
4. `/dashboard/properties/[id]/edit`
5. `/dashboard/requests`
6. `/dashboard/requests/new`
7. `/dashboard/inquiries`
8. `/dashboard/visits`
9. `/dashboard/saved`
10. `/dashboard/profile`
11. `/dashboard/settings`

## Admin Dashboard

1. `/admin`
2. `/admin/properties`
3. `/admin/requests`
4. `/admin/users`
5. `/admin/verifications`
6. `/admin/inquiries`
7. `/admin/visits`
8. `/admin/reports`
9. `/admin/audit-logs`

Every route must have a complete and usable UI.

Do not create empty pages or placeholder buttons and claim the product is complete.

---

# 7. HOMEPAGE REQUIREMENTS

The Homepage must contain these sections in this order:

1. Navigation Header
2. Hero Section
3. Property Search Panel
4. Browse by Location
5. Featured Properties
6. How Neer Works
7. Home Requirements Preview
8. Verification and Trust
9. For Property Owners
10. Latest Properties
11. FAQ
12. Footer

Hero actions:

- বাসা খুঁজুন
- বাসা ভাড়া দিন
- আমার বাসা প্রয়োজন

Search filters:

- Location
- Minimum rent
- Maximum rent
- Bedrooms

The Homepage must communicate the product's purpose within a few seconds.

Do not ask the visitor whether they are an Owner or Tenant before allowing them to browse.

---

# 8. PROPERTY MARKETPLACE

Create a premium rental listing experience.

Features:

- Search
- Location filtering
- Rent range filtering
- Bedroom filtering
- Property type filtering
- Family/Bachelor/Sublet filtering
- Furnished filtering
- Availability filtering
- Verified-only filtering
- Sorting
- Pagination or Load More
- Save/Favorite

Property cards must include:

- Large image
- Rent amount
- Property title
- Location
- Bedroom and bathroom information
- Property size when available
- Verification status
- Availability status
- Favorite action
- Demo indicator when applicable

Mobile layout must follow the supplied reference, with large photography and readable information.

---

# 9. PROPERTY DETAILS

Include:

- Image gallery
- Title
- Location
- Monthly rent
- Service charge
- Advance/deposit
- Other mandatory fees
- Bedroom/bathroom/size
- Property description
- Amenities
- Rental terms
- Verification information
- Availability last-confirmed date
- Inquiry action
- Visit request action
- Save action

Desktop:
Use a spacious two-column layout with a sticky inquiry panel where appropriate.

Mobile:
Use a full-width image gallery and a sticky bottom inquiry action.

Never expose owner phone numbers publicly by default.

---

# 10. HOME REQUIREMENT MARKETPLACE

This is an important product feature.

It is a structured requirement marketplace, not a public social feed.

Users can publish:

- Required area
- Budget range
- Bedroom count
- Property type
- Family/Bachelor preference
- Needed-from date
- Additional requirements
- Expiry date

Owners can privately respond through the platform.

Tenant phone numbers and exact addresses must remain private.

Do not implement unrestricted public comments.

---

# 11. OWNER AND TENANT FEATURES

One account can act as both owner and tenant.

Owner features:

- Create property
- Edit property
- Save draft
- Submit for review
- Upload photos
- Update availability
- Receive inquiries
- Manage visits
- View property status

Tenant features:

- Browse properties
- Save favorites
- Send inquiries
- Request visits
- Publish home requirements
- Receive responses
- Track inquiry and visit statuses

Create one unified dashboard with clear sections for each activity.

---

# 12. ADMIN FEATURES

Admin must be able to:

- Review property listings
- Approve listings
- Reject listings with a reason
- Request changes
- Manage users
- Review verification evidence
- Moderate requirement posts
- Manage reports
- Monitor inquiries and visits
- Review audit logs

Verification must distinguish:

1. Owner identity
2. Rental authorization
3. Property information/evidence
4. Availability confirmation

Do not display a general Verified badge merely because identity verification is complete.

---

# 13. PRIVACY AND SECURITY

Implement these rules in the product architecture:

- Owner contact information private by default.
- Tenant contact information private by default.
- Public APIs must not return private phone numbers.
- Sensitive verification documents must never be publicly accessible.
- Server-side authorization is required for all real mutations.
- Users may only manage their own properties and requirements.
- Tenants may only access their own inquiries and visits.
- Admin actions must be auditable.
- Validate all form inputs.
- Validate uploaded image types and sizes.
- Implement rate limiting before public production launch.

Do not treat frontend-only access control as security.

---

# 14. LANGUAGE SYSTEM

Two languages only:

- Bangla: default
- English: alternate

Requirements:

- Bangla default on first visit.
- Visible language switcher.
- All navigation translated.
- All form labels translated.
- All buttons translated.
- All validation messages translated.
- All empty/loading/error states translated.
- Preserve the current route and relevant filters when switching language.
- Do not translate user-generated content automatically.

Use a centralized translation dictionary.

Do not hardcode UI text throughout components.

---

# 15. RESPONSIVE DESIGN

Desktop:
- Full navigation
- Three-column property grid where appropriate
- Spacious sections
- Sidebar dashboard
- Wide image gallery

Tablet:
- Two-column property grid
- Compact navigation
- Collapsible dashboard sidebar

Mobile:
- Compact header
- Single-column property cards
- Full-screen filter drawer
- Large readable typography
- Touch-friendly actions
- Sticky inquiry CTA
- Mobile dashboard navigation

Test at:
- 360px
- 390px
- 768px
- 1024px
- 1440px

No horizontal overflow.

---

# 16. DEVELOPMENT PHASES

You MUST implement the project in the following phases.

Do not skip phases.

## PHASE 0 — Workspace Audit and Architecture

Before coding:

1. Inspect the workspace.
2. Check whether a Next.js project already exists.
3. Read the attached UI/UX specification.
4. Inspect available fonts and assets.
5. Identify dependencies.
6. Propose the folder structure.
7. Define the service architecture.
8. Define TypeScript domain types.
9. Define language configuration.
10. Report your implementation plan.

Do not modify existing files until the audit and proposed plan are presented.

Wait for approval before major architectural changes.

## PHASE 1 — Design System and Application Foundation

Implement:

- Next.js setup if needed
- TypeScript
- Tailwind configuration
- Design tokens
- Switzer font configuration
- Hind Siliguri font configuration
- Global styles
- Responsive container
- Buttons
- Inputs
- Selects
- Cards
- Chips
- Badges
- Dialogs
- Drawers
- Header
- Footer
- Language switcher
- Translation dictionaries

Build a reusable component library.

First verify that the visual result matches the supplied reference.

Do not proceed until the design foundation is consistent.

## PHASE 2 — Public Marketplace

Implement:

1. Homepage
2. Property listing page
3. Property details
4. Search
5. Filtering
6. Sorting
7. Pagination
8. Location browsing
9. Home requirement feed
10. Requirement details

Use Mock API.

Populate realistic demo data for Mirpur-12, Pallabi and Uttara Sector 18.

Clearly mark demo listings.

## PHASE 3 — Authentication and User Dashboard

Implement demo authentication initially.

Build:

- Login
- Register
- Unified dashboard
- My properties
- Create property
- Edit property
- My requirements
- Create requirement
- Saved properties
- Inquiries
- Visits
- Profile
- Settings

Ensure all forms and interactions work.

## PHASE 4 — Admin Dashboard

Implement:

- Admin overview
- Property moderation
- Requirement moderation
- User management
- Verification queue
- Inquiry management
- Visit management
- Reports
- Audit log interface

Use the same brand design system.

## PHASE 5 — Functional Testing and UI QA

Test:

- Every route
- Every button
- Every form
- Search and filters
- Sorting and pagination
- Favorites
- Inquiry workflow
- Visit workflow
- Property CRUD
- Requirement CRUD
- Admin review workflow
- Language switching
- Mobile navigation
- Responsive layouts
- Loading states
- Error states
- Empty states
- Build and TypeScript errors

Use browser-based visual inspection when available.

Compare the rendered application with the supplied visual references.

Fix visual inconsistencies before calling the phase complete.

## PHASE 6 — Real Backend Integration

Only after the mock version is working:

- Design the PostgreSQL schema.
- Implement Prisma.
- Implement real authentication.
- Implement server-side authorization.
- Implement real API adapters.
- Implement private contact handling.
- Implement secure image storage.
- Implement verification workflow.
- Implement rate limiting.
- Add production error handling.

Preserve the existing service interfaces.

Do not rewrite the entire frontend.

## PHASE 7 — Deployment and Pilot Preparation

Prepare:

- Production environment variables
- Database deployment
- Image storage
- Vercel deployment
- Build verification
- Security checks
- Demo/real data separation
- Error monitoring
- Basic analytics
- Manual listing verification workflow

Do not deploy, migrate production data or perform destructive operations without explicit approval.

---

# 17. CODING RULES

- Use strict TypeScript.
- Avoid `any` unless genuinely necessary and documented.
- Use reusable components.
- Keep components small and focused.
- Separate UI, services, schemas and types.
- Use semantic HTML.
- Use accessible controls.
- Avoid duplicate logic.
- Avoid unnecessary dependencies.
- Avoid fake functionality.
- Never hardcode secrets.
- Never expose private user data.
- Do not use random placeholder content as real information.
- Do not mark unimplemented functionality as complete.

Use meaningful filenames and clear folder organization.

---

# 18. WORKING AND APPROVAL RULES

Work phase by phase.

Before every phase:
- Explain what you will build.
- Identify files and architecture changes.
- Define acceptance criteria.

After every phase:
- List completed features.
- List files created/modified.
- Report test results.
- Identify known issues.
- List remaining work.
- Recommend the next phase.

Do not silently continue into the next major phase.

Do not:
- Deploy without approval.
- Merge branches without approval.
- Delete important files without approval.
- Run destructive database migrations without approval.
- Replace existing working architecture without explaining why.

If a requirement is unclear, ask one focused question rather than making a risky assumption.

---

# 19. FIRST ACTION

Start with **PHASE 0 — Workspace Audit and Architecture**.

Do not start implementing the entire application immediately.

First inspect the workspace, read the attached design specification and supplied visual references, then report:

1. Current project status.
2. Recommended architecture.
3. Proposed folder structure.
4. Required dependencies.
5. Design foundation plan.
6. Mock API strategy.
7. Phase-by-phase implementation plan.

Wait for my approval before making major code changes.

The final goal is a polished, responsive, bilingual, production-minded rental marketplace that closely follows the supplied design references on every page.