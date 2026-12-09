# CampusRaahi

**Your Journey. Your Dream Campus.** — a college and course discovery platform for **private** colleges and universities in Uttarakhand, India.

Live domain: [campusraahi.in](https://campusraahi.in)

---

## What this is

A browsable directory of verified private higher-education institutions across Uttarakhand's 13 districts. Students can explore every published institution, its complete programme catalogue, fees, placements and hostels **without registering, without a popup, and without a form standing in the way**.

Admission guidance is offered through WhatsApp only, and only if the student asks for it.

## Editorial principles

These are enforced in the data layer, not just the copy:

- **Private institutions only.** Government, central, state and Institute-of-National-Importance colleges are intentionally out of scope. Affiliation to a government university does *not* make a college government. Institutions whose status could not be verified stay unpublished.
- **Official sources first.** Every figure carries an attribution tag — `official` (institution-published) or `aggregator` (portal-reported). Each record carries a last-verified date.
- **Honest gaps.** Where a fee, a placement figure or a programme list could not be verified, the UI says so ("Fee information not yet verified") instead of guessing. Each institution has a `verification` block recording what is and is not confirmed.
- **No fabricated media.** No stock photos, no AI images, no photographs borrowed from another campus. Unauthorised image slots show a labelled placeholder that links to the institution's own gallery.
- **Promoted listings are labelled.** Paid/partner placements are marked "Promoted" and never change the underlying facts or imply a ranking.
- **No calling.** No phone numbers, no "Call Now", no callback requests — WhatsApp text only.
- **No data retention.** The optional enquiry form keeps answers in React state for the length of the session, then hands them to a `wa.me` link the student clicks themselves. Nothing goes to a backend, database, CRM or analytics tool. Shortlist and compare store only non-personal course slugs in `localStorage`.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react · react-hook-form + Zod

Fully statically generated — roughly 2,260 pages at build time.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run lint     # eslint
npx tsc --noEmit # typecheck
```

## Project layout

```
src/
  app/          routes (App Router)
  components/   UI components
  data/         the content layer — see below
  lib/          site config, WhatsApp helpers, client store
public/images/  brand assets
```

### Data layer

`src/data/` is the single source of truth. Nothing reaches the UI — search, filters, comparison, district pages, the sitemap — except through it, so an out-of-scope institution cannot leak into any feature.

| File | Contents |
| --- | --- |
| `colleges.ts` | Published institutions, one record each, with verification report |
| `programmes.ts` | Programme catalogues keyed by college slug — fees and branches are never shared across institutions |
| `courses.ts` | Discipline categories used for cross-college browsing |
| `types.ts` | Shared types |

## Routes

```
/                                                    home
/colleges                                            directory + filters
/colleges/[slug]                                     institution profile
/colleges/[slug]/courses                             programme explorer
/colleges/[slug]/courses/[programme]                 programme detail
/colleges/[slug]/courses/[programme]/[branch]        branch detail
/universities                                        universities only
/courses, /courses/[course], /courses/[course]/[branch]
/districts/[district]                                district coverage
/compare, /shortlist, /college-finder
/admissions, /scholarships, /about
/privacy-policy, /terms-and-conditions, /disclaimer
```

## Known gaps

Tracked honestly rather than hidden — see each institution's `dataGaps` and `verification` fields:

- Campus photography is awaiting reuse authorisation from the institutions.
- Several institutions publish no fee figures openly, or publish them only as images/PDFs.
- NAAC grades claimed by some institutions are not verified against the NAAC database and are labelled as claims.
- The nine hill districts have no publishable verified private institution yet; those pages show an honest empty state.
