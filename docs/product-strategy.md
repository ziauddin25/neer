# Neer (নীড়) — Product Strategy (v0.1)

*যেখানে খুঁজে পাবেন নিজের ঘর।*

## One-liner
A structured two-sided rental marketplace for Dhaka: owners list properties for rent, tenants post what they're looking for. One account can do both.

## What it is NOT
- Not a social network, not a Facebook group clone.
- Not a listing dump — every post is a structured record (price, area, beds, verification status), not free-form text.

## Two post types
| Type | Who posts | Purpose |
|---|---|---|
| Property Listing | Owner (free to post) | Homes available for rent |
| Home Requirement | Prospective tenant | What a renter is searching for |

## Launch scope
- **Areas:** Mirpur-12, Pallabi, Uttara Sector 18 (expand only after validation).
- **Monetization:** none at launch. Owner posting is free.
- **Verification:** manual review at launch; automated checks later.
- **Contact privacy:** owner/tenant contact details are never public. All contact goes through platform-mediated inquiries/visit requests.

## Core rules
1. Browsing is open — no registration required to view listings.
2. Registration is required to post, save, inquire, or request a visit.
3. Demo/seed data must be visibly badged and never presented as real listings.
4. Mock API first; real backend must integrate without frontend changes.
5. Every visible string is localized (bn/en) — no hardcoded UI copy.

## Validation metrics (to define with real data)
- Listings posted per area per week
- Inquiry → visit → deal conversion
- Time-to-first-inquiry on new listings
- Repeat usage (saved searches, requirement matches)

## Open questions
- Pricing model after validation (featured listings? agent accounts?)
- Whether agents/brokers get a distinct role
- Fraud/duplicate-listing policy details
