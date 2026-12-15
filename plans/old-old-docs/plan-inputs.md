# Plan Inputs — Gheras Academy (`gears-new-front-website`)

**This is the entry point and the manifest for the plan.** Its goal is:

> **Produce, for every requirement of this site, the plan file set — the requirement
> file, the technical specification, the user stories, the UI/UX design, and (for the
> backend) the database design — derived from the seven source documents below, and
> without any change to the current implemented code.**

Everything this repository ships today is **read-only input**. The plan describes it,
specifies it, designs it and traces it. It does not alter `src/`, `tests/`, `scripts/`
or any configuration file. Where the plan says a behaviour *should* exist and does not
(a `Planned (BE)` requirement), that is a **specification of intended behaviour**, not
an instruction to build it — building it is a separate, explicitly authorised task.

> **The long-form first-pass evidence report** — the full code inventory, the
> row-per-placeholder template mapping, and the verification log of every claim that
> was re-checked against the source — is at
> `.kilo/plans/1795693756969-plan-inputs-report.md` (629 lines). This file is the
> condensed, corrected version.

**Method:** every fact below was read from a file in this repository. Where
`obsidian-vault/` disagrees with the code, **the code wins** — the vault has drifted in
8 places and all 8 are listed in §5.

---

## 0. The seven source documents

Every per-requirement file is derived from these and from nothing else. Each names its
sources in its own header.

| # | Source | What it contributes | Authority |
|---|---|---|---|
| 1 | `plans/phase-1/REQUIREMENTS.md` | **the requirement** — what must be true, for which persona, at which priority; the personas; the access model; the NFRs | Binding |
| 2 | `plans/phase-2/USER-STORIES.md` | **the story** — one capability per story, with acceptance criteria a test can assert | Binding |
| 3 | `plans/phase-3/TECHNICAL-SPEC.md` | **the specification** — the mandated stack, the architecture, the per-feature technical specification, the UI/UX design contract, the database design | Binding |
| 4 | `plans/intake/INTAKE-LOG.md` | **the open decisions** — 29 items, 8 recorded decisions; every gap a per-requirement file must carry | Binding |
| 5 | `plans/phase-4/DESIGN-SYSTEM.md` | the token layer, the theme axes, the component map, the adaptation rules, the state matrix | Binding for anything visual |
| 6 | `plans/phase-5/VERIFICATION-REPORT.md` | the conformance verdict per requirement, and the 15 verification clauses a per-requirement file must satisfy | Binding |
| 7 | `plans/phase-3/DATABASE-DESIGN.md` | the schema, the per-requirement data-ownership map, the JPA entity mapping, the migration path, retention | Binding for anything that stores data |

**Two applications.** `DEC-007` and `DEC-010` record the decision: the backend is a
**separate Spring Boot application** (`gears-academy-api` — Java 21, Spring Boot 3.x,
Spring Data JPA, Spring Security, Flyway, PostgreSQL, Gradle) in its **own repository**,
with its own CI, its own deployment and its own OpenAPI contract. **This repository
becomes a pure frontend** that calls it. The two applications share **only** the
OpenAPI document — never an import, never a table.

---

## 1. What is in this directory

**Six phase documents, one database design, 44 per-feature files, and this evidence
pack.** The organising rule of the whole plan is in §1.1.

### 1.1 The rule — one feature owns its requirement, its specification, its stories and its diagrams

**Every feature owns a complete, self-contained set of documents.** Nothing is shared
between features except the phase-level system documents, and nothing about a feature
lives only in a phase document.

```
plans/
  plan-inputs.md                ← this file: the map, the evidence, the placement rules
  phase-1/REQUIREMENTS.md       ← the global catalogue (86 requirements)
  phase-2/USER-STORIES.md       ← the global story index (75 stories)
  phase-3/TECHNICAL-SPEC.md     ← the phase specification (stack, architecture, contracts)
  phase-3/DATABASE-DESIGN.md    ← the phase data design (the whole Postgres schema)
  phase-4/DESIGN-SYSTEM.md      ← the phase design system
  phase-5/VERIFICATION-REPORT.md← the phase verification
  intake/INTAKE-LOG.md          ← the decision register
  requirements/<FEAT-xx-name>/  ← ONE directory per feature
      REQUIREMENTS.md           ←   every functional requirement the feature owns
      SPECIFICATION.md          ←   the technical spec + UML class + sequence + Postgres ERD
      USER-STORIES.md           ←   the stories + the cross-feature awareness table
      DESIGN.md                 ←   the UI/UX design
```

**Each feature owns exactly four documents.** For a feature `FEAT-xx`:

| File | Owns | Rule |
|---|---|---|
| `REQUIREMENTS.md` | **every functional requirement of that feature** — the full row set from Phase 1 §9, with the page inventory, the story mapping and the data-ownership summary | Nothing about this feature's behaviour is stated only in a phase document |
| `SPECIFICATION.md` | the technical specification **and the three diagrams**: a **UML class diagram**, a **sequence diagram**, and a **Postgres ERD** for the tables the feature owns or reads | The spec is the only place a feature's data model is drawn |
| `USER-STORIES.md` | the feature's stories in the canonical block format **plus the cross-feature awareness table** naming every sibling story the feature touches | A story never stands alone |
| `DESIGN.md` | the UI/UX design — screens, component map, the required logic as interaction, the four error places, persona behaviour, accessibility, motion, copy, edge cases | The design of a feature never exists only in Phase 4 |

### 1.2 The placement map — which document holds what

| Artifact | The document that holds it | Also indexed in |
|---|---|---|
| **The requirement** — what must be true, for whom, at what priority | `requirements/<FEAT>/REQUIREMENTS.md` | Phase 1 §9 (the global catalogue, 86 rows) |
| **All the feature's functional requirements** | `requirements/<FEAT>/REQUIREMENTS.md` | Phase 1 §9 |
| **The technical specification** — data, state, server and integration contracts, gaps | `requirements/<FEAT>/SPECIFICATION.md` | Phase 3 §3.3 (SPEC-01…SPEC-11) |
| **UML class diagram** | `requirements/<FEAT>/SPECIFICATION.md` §9 | Phase 3 §3.2.13 (the diagram register) |
| **Sequence diagram** | `requirements/<FEAT>/SPECIFICATION.md` §10 | Phase 3 §3.2.13 |
| **Postgres ERD** (the tables that feature owns or reads) | `requirements/<FEAT>/SPECIFICATION.md` §11 | `phase-3/DATABASE-DESIGN.md` (the whole schema) |
| **The user stories** — one capability per story, assertable acceptance criteria | `requirements/<FEAT>/USER-STORIES.md` | Phase 2 §2.2 (the canonical blocks) and §2.5.1 (the traceability matrix) |
| **The cross-feature awareness table** | `requirements/<FEAT>/USER-STORIES.md` | — |
| **The UI/UX design** | `requirements/<FEAT>/DESIGN.md` | Phase 3 §3.4 (the design contract) · Phase 4 (the system-level audit) |
| **The phase specification** — stack, architecture, per-feature spec, design contract, data design | `phase-3/TECHNICAL-SPEC.md` | — |
| **The phase data design** — the whole Postgres schema, the JPA mapping, the migration | `phase-3/DATABASE-DESIGN.md` | — |
| **The conformance verdict** | `phase-5/VERIFICATION-REPORT.md` §2 | — |
| **The open decisions** | `intake/INTAKE-LOG.md` | referenced from every feature file |

### 1.3 The features and their directories

Every page belongs to exactly one **feature**. The authentication feature is the clearest
case: **all five authentication operations** (`/login`, `/auth/login`, `/auth/signup`,
`/auth/otpverification`, `/auth/forgetpassword`) live in **one** requirement file, **one**
specification, **one** story file and **one** design file — because they share one
principal, one credential store, one set of validation schemas and one session contract.

| Feature | Directory | Pages | Reqs | Stories | Req | Spec | Stories | Design | ERD |
|---|---|---|---|---|---|---|---|---|---|
| `FEAT-01` Landing & marketing | `requirements/FEAT-01-landing-marketing/` | `/` | 8 | 9 | ✅ | ✅ | ✅ | ✅ | — |
| `FEAT-02` Programmes | `requirements/FEAT-02-programmes/` | `/all-programs`, `/programs/[slug]`, `/programs` | 5 | 5 | ✅ | ✅ | ✅ | ✅ | — |
| `FEAT-03` Learning | `requirements/FEAT-03-learning/` | `/programs/[p]/[c]` | 8 | 9 | ✅ | ✅ | ✅ | ✅ | ✅ `lesson_progress` |
| `FEAT-04` **Authentication** | `requirements/FEAT-04-authentication/` | **`/login`, `/auth/login`, `/auth/signup`, `/auth/otpverification`, `/auth/forgetpassword`** | 17 | 16 | ✅ | ✅ | ✅ | ✅ | ✅ `users`, `sessions` |
| `FEAT-05` Profile | `requirements/FEAT-05-profile/` | `/profile` | 10 | 11 | ✅ | ✅ | ✅ | ✅ | ✅ reads 4 |
| `FEAT-06` E-shop | `requirements/FEAT-06-eshop/` | `/shop`, `/shop/product/[id]` (+404), `/shop/checkout`, `/shop/orders` | 13 | 10 | ✅ | ✅ | ✅ | ✅ | ✅ `orders`, `order_items` |
| `FEAT-07` Contact & enquiry | `requirements/FEAT-07-contact/` | `/contact-us` | 6 | 4 | ✅ | ✅ | ✅ | ✅ | ✅ `enquiries` |
| `FEAT-08` Institutional & legal | `requirements/FEAT-08-institutional/` | `/about-us`, `/privacy-policy`, `/supervisor` | 4 | 3 | ✅ | ✅ | ✅ | ✅ | — |
| `FEAT-09` Theming & design system | `requirements/FEAT-09-theming/` | `/dev/buttons`, `/dev/inputs` | 5 | 1 | ✅ | ✅ | ✅ | ✅ | — |
| `FEAT-10` Content pipeline | `requirements/FEAT-10-content-pipeline/` | cross-cutting | 3 | 1 | ✅ | ✅ | ✅ | ✅ | — |
| `FEAT-11` Platform, security & data | `requirements/FEAT-11-platform-backend/` | cross-cutting + operator surface | 7 | 6 | ✅ | ✅ | ✅ | ✅ | ✅ the whole schema |
| | | **21 addresses** | **87** | **76** | | | | | |

**Plus the phase-level data design**, which owns the whole schema:
`plans/phase-3/DATABASE-DESIGN.md` — the six tables, the JPA entity mapping, the
per-requirement data-ownership map, the migration off `localStorage`, retention, and the
**full ERD**.

**The awareness tables are the point.** A story never stands alone: `US-P1-013`
(registration) names `FEAT-01`'s `US-P1-004` as the CTA that reaches it; `US-P2-011`
(the order history) names `FEAT-06`'s `US-P2-014`; `US-X-017` (server-side
authorisation) names the three units whose rules it enforces. Each file also links back
to the global catalogue, the global story index, the database design and the conformance
matrix, so a reader entering any directory can reach the whole plan.

**The design files apply the Web Interface Guidelines rule set** — accessibility, focus
states, forms, animation, typography, content handling, images, performance, navigation
& state, touch & interaction, safe areas, theming, locale and hydration safety — with
each rule marked ✓ (already in the code) or ➕ (must be added). They are written against
the **required logic** of each requirement: the locked lesson's three states, the cart's
three rules, the server's four refusals.

**Read in that order.** Phase 1 gives the what, Phase 5 gives the honest state.

---

## 2. The codebase, verified

### 2.1 Entry points — 21 addresses under `src/app/`

| Route | File | Renders |
|---|---|---|
| `/` | `src/app/page.tsx` | `features/landing/pages/LandingPage.tsx` (client shell) |
| `/about-us` | `src/app/about-us/page.tsx` | `features/about/pages/AboutPage.tsx` |
| `/all-programs` | `src/app/all-programs/page.tsx` | `features/programs/pages/AllProgramsPage.tsx` (server → Suspense → client) |
| `/contact-us` | `src/app/contact-us/page.tsx` | `features/contact/pages/ContactPage.tsx` |
| `/privacy-policy` | `src/app/privacy-policy/page.tsx` | `features/privacy/pages/PrivacyPolicyPage.tsx` |
| `/supervisor` | `src/app/supervisor/page.tsx` | `features/supervisor/pages/SupervisorPage.tsx` |
| `/login` | `src/app/login/page.tsx` | `features/auth/pages/LoginPage.tsx` — **duplicate of `/auth/login`** |
| `/auth/login` | `src/app/auth/login/page.tsx` | the same `LoginPage` |
| `/auth/signup` | `src/app/auth/signup/page.tsx` | `features/auth/pages/SignUp.tsx` |
| `/auth/otpverification` | `src/app/auth/otpverification/page.tsx` | `features/auth/pages/OtpVerification.tsx` |
| `/auth/forgetpassword` | `src/app/auth/forgetpassword/page.tsx` | `features/auth/pages/ForgetPassword.tsx` |
| `/programs` | `src/app/programs/not-found.tsx` | the segment 404 — **no index page** |
| `/programs/[programSlug]` | `src/app/programs/[programSlug]/page.tsx` | **async server**, `generateStaticParams` |
| `/programs/[programSlug]/[courseSlug]` | `src/app/programs/[programSlug]/[courseSlug]/page.tsx` | **async server** → Suspense → `WatchPage` |
| `/shop` | `src/app/shop/page.tsx` + `src/app/shop/layout.tsx` | `eshop/components/shop/ShopPage.tsx`; the layout mounts `EshopProvider` → `CartDrawerProvider` |
| `/shop/product/[id]` | `src/app/shop/product/[id]/page.tsx` | **async server**, `generateStaticParams` |
| `/shop/product/[id]` (404) | `src/app/shop/product/[id]/not-found.tsx` | the branded product 404 |
| `/shop/checkout` | `src/app/shop/checkout/page.tsx` | `eshop/components/checkout/CheckoutPage.tsx` |
| `/shop/orders` | `src/app/shop/orders/page.tsx` | `redirect('/profile?tab=orders')` |
| `/profile` | `src/app/profile/page.tsx` | server → Suspense → `profile/pages/ProfilePage.tsx` (5 tabs) |
| `/dev/buttons`, `/dev/inputs` | `src/app/dev/*/page.tsx` | prop matrices; `notFound()` in production (`NODE_ENV` gate) |

**Absent everywhere under `src/app/`:** `middleware.ts`, `route.ts`, `loading.tsx`,
`error.tsx`, `global-error.tsx`, `template.tsx`, a root `not-found.tsx`, `sitemap.ts`,
`robots.ts`, `manifest.ts`, `opengraph-image.tsx`.

### 2.2 Features — 10 modules under `src/features/`

`landing` · `programs` · `auth` · `eshop` · `profile` · `contact` · `privacy` · `about` ·
`supervisor` · `theme` (the only feature with a barrel).

### 2.3 Shared components — `src/components/`

`Button/` (`Button`, `ButtonLink`, `buttonStyles`, `types`, `index`, `README`) ·
`Input/` (`Input`, `inputStyles`, `types`, `index`, `README`) · `PageHero/`
(`PageHero.tsx`, `PageHero.css`, `types.ts` — **no barrel**) · `typography.tsx`
(`Title`/`Text` — **dead, zero importers**).

### 2.4 Data — every one is an in-repo mock module

| Domain | Module | Content |
|---|---|---|
| Academy identity / mission / vision / supervisor | `src/lib/academy.ts` | 8 named strings — **declared single source of truth** |
| Social channels | `src/lib/academySocial.ts` | 5 channels — **declared single source of truth**; `x` is a placeholder |
| Programmes | `src/features/programs/data/programs.ts` | **11** |
| Courses | `src/features/programs/data/courses.ts` | **25** |
| Lessons | `src/features/programs/data/lessons.ts` | **51** — 35 mp4 / 9 hls / 7 youtube; **8** `locked` |
| Programme details | `src/features/programs/data/programDetails.ts` | 611 lines; 6 section kinds |
| Programme lookups | `src/features/programs/data/lookup.ts` | `getProgramBySlug`, `getCourseBySlugs`, `isLessonPlayable`, `getPlayableLessons`, … |
| Shop products | `src/features/eshop/data/products.ts` | **12** |
| Shop orders | `src/features/eshop/data/mockOrders.ts` | **7** |
| Shop reviews | `src/features/eshop/data/reviews.ts` | **12** + 2 replies |
| Shop service seam | `src/features/eshop/services/eshopApi.ts` | resolves mocks; `submitOrderRequest()` **throws and is bypassed by the checkout** |
| Profile | `src/features/profile/data/mockProfile.ts` | `fetchProfile(variant, fail)` — 400 ms, 6 `MockVariant`s |
| Auth users | `src/features/auth/data/mockData.ts` | 3 seeds, `MOCK_OTP='123456'`, **passwords in cleartext** |
| Auth countries | `src/features/auth/data/authOptions.ts` | **44** countries + per-dial length and mobile regex |
| Landing content | `src/features/landing/data/*` | 10 courses (reachable) · 6 categories, 4 offers, 4 testimonials (**unreachable**) |
| Contact | `src/features/contact/data/contact.ts` | channels, `SOCIAL_LINKS`, `MAP_EMBED_URL` |
| Privacy | `src/features/privacy/data/privacyPolicy.ts` | 340 lines |
| Copy | `src/features/profile/labels.ts`, `src/features/programs/labels.ts` | the only two centralised copy modules |

### 2.5 Browser-persisted state — the de-facto database

`mock.users.v1` · `mock.session.v1` · `mock.profile.v1` · `gheras_cart` ·
`gheras_wishlist` · `gheras_theme` · `gheras_gender` · `gheras:watch:<lessonId>` ·
`gheras:thumbs:v1`. **None is schema-versioned.**

### 2.6 Integrations

Authentication ❌ mock · OTP ❌ mock (`123456`) · transactional email ❌ none
(`mailto:`) · payment ❌ none (no step) · media ⚠️ external origins · analytics ❌ none ·
error monitoring ❌ none · content ✅ in-repo · support ✅ public channels · anti-spam ✅
honeypot · persistence ✅ `localStorage` · i18n ❌ Arabic-only · flags ✅ `flagcdn.com` ·
certificate ✅ static PDF · search ✅ in-memory.

### 2.7 Dependencies — exact locked versions

`next` 16.3.3 (exact) · `react`/`react-dom` 19.2.8 · `typescript` 5.9.3 · `tailwindcss`
4.3.3 · `@tanstack/react-query` 5.104.1 (feature-local) · `@vidstack/react` 1.15.6 ·
`vidstack` 1.15.6 (**no direct import**) · `aioli-design` 0.7.0 (**zero imports**) ·
`clsx` 2.1.1 · `tailwind-merge` 2.6.1 · `gsap` 3.15.0 · `lucide-react` 1.38.0 ·
`motion` 13.5.1 · `ogl` 1.0.11 · **`zod` 4.5.4 — imported but NOT in `package.json`**
(peer of the dead `aioli-design`).

Dev: `eslint` 9.39.5 · `eslint-config-next` 16.3.3 · `vitest` 2.1.9 ·
`@vitejs/plugin-react` 4.7.0 · `jsdom` 26.1.0 · `@testing-library/react` 16.3.3 ·
`@testing-library/jest-dom` 6.9.1 · `@testing-library/user-event` 14.6.7 ·
`@playwright/test` 1.64.0 · `axe-core` 4.13.0 · `@axe-core/playwright` 4.13.0
(**installed, never imported**) · `@types/node` 24.13.3 · `@types/react` 19.2.18 ·
`@types/react-dom` 19.2.5.

### 2.8 Tests and tooling

`vitest.config.ts` — jsdom, `include: tests/unit/**/*.test.{ts,tsx}`, alias `@` → root.
`vitest.setup.ts` — jest-dom, cleanup, `matchMedia` polyfill.
**2 unit files**: `tests/unit/Button.test.tsx` (304 lines, 11 describes, one axe-core
pass with `region` disabled) and `tests/unit/ButtonLink.test.tsx`.
`tests/e2e/` — **empty**.
`playwright.config.ts` — `testDir: ./tests/visual`, `workers: 1`, chromium only,
1280 × 720, `reducedMotion: 'reduce'`, `webServer: npm run dev`.
`tests/visual/button.spec.ts` — 12 snapshot assertions over `/dev/buttons`.
**`tests/visual/button.spec.ts-snapshots/` is empty → `npm run test:visual` fails.**
`tests/visual/input.spec.ts` does not exist.
`eslint.config.js` — flat config, `core-web-vitals` + `typescript`, plus two
`no-restricted-syntax` bans (`text-[Npx]` in a className literal; inline
`style={{ fontSize }}`).
`tsconfig.json` — `strict: true`, ES2017, `paths: { "@/*": ["./*"] }`.
**No CI. No coverage provider.**

### 2.9 Scripts

`dev` · `build` · `start` · `lint` · `typecheck` · `test` · `test:watch` ·
`test:visual` (**fails — no baselines**) · `test:visual:update` ·
`gen:typescale` (**destructive**) · `verify:typescale` (**fails today**).
Plus `scripts/migrate-typography.mjs` — an un-wired one-shot codemod that writes to the
working tree.

### 2.10 Configuration

`next.config.ts` — `images.remotePatterns` (`flagcdn.com`, `i.ytimg.com`) plus an
optional `allowedDevOrigins` from `NEXT_ALLOWED_DEV_ORIGINS`. **No headers, no
middleware.**
`postcss.config.mjs` — `@tailwindcss/postcss` only.
`src/app/globals.css` (487 lines) — `@theme` colour/elevation/spacing, `@theme inline`
fonts, `:root` rings + gradients, `.dark`, `.male`, `.male.dark`, ~15 component classes.
`src/app/typescale.css` (190 lines, generated) — **65 `--md-sys-typescale-*` tokens**
(60 role tokens + 5 font aliases) and **15 `@utility md-typescale-*` classes**; M3
**+6 px** on every size and line-height.
`src/app/fonts.ts` — Tajawal 400/500/700/800 (used); `IBM_Plex_Sans_Arabic`
**loaded, never applied**.
`src/app/layout.tsx` — `<html lang="ar" dir="rtl">`, `<ThemeScript/>` in `<head>`,
**no `cookies()`** (deliberately static-renderable).
Env vars in the whole repo: `NODE_ENV`, `CI`, `NEXT_ALLOWED_DEV_ORIGINS`. **No `.env`,
no `.env.example`, and no `.env*` rule in `.gitignore`.**

---

## 3. The template, mapped

`docs/development-plan-template.md` (555 lines) is a **greenfield** process: Phase 1
requirements → Phase 2 stories → Phase 3 tech spec → Decision Intake → Phase 4 design
system → Phase 5 verification, with `REQ-/US-/FEAT-/SPEC-/INT-/DEC-` IDs threading
through everything.

| Template section | What this codebase provides | Status |
|---|---|---|
| Header — `[Product Name]`, `[Platform]` | `أكاديمية غراس العلم`; Next.js 16.3.3 / React 19.2.8 / TS 5.9.3 / Tailwind 4.3.3 | Found |
| Guardrail — "nothing is built yet" | **False.** 21 routes, 10 features, ~200 files | **Mismatch** |
| Guardrail — "server-side by default" | **Not as built.** 3 async server routes; **81** files carry `'use client'` | **Mismatch** |
| Guardrail — the licensing rule | No licence rule recorded | Needs confirmation → `INT-019` |
| Guardrail — traceability | No `REQ-/US-/FEAT-/SPEC-` identifiers anywhere in the repo | Missing → **now created** |
| ID conventions — `US-P1/P2/X` | Only `AuthState = 'guest' \| 'authenticated'` exists — a **flag, not an entitlement set** | Found, with a caveat |
| §2 starting point — "no codebase, no users, no data" | **False** | **Mismatch** |
| §2 — entry points `[N] entry points` | **N = 21** | Found |
| §2 — feature inventory | 10 features | Found |
| §2 — data & content inventory | Every entity is a TS type with a named source module | Found |
| §2 — the single-source copy module | `src/lib/academy.ts` + `src/lib/academySocial.ts` — declared and honoured for the URLs | Found |
| §3 personas | 2 personas with **no capability delta** | Needs confirmation → `INT-002`, `INT-006` |
| §4 support matrix | **Not recorded.** Only what the code and its tooling exercise | Missing → `INT-018` |
| §5 constraints | Versions, licensing, RTL, the copy rule, the personal-data list | Found |
| §6 integration classification | 14 capabilities, all classified | Found — 5 escalated |
| §7 scope baseline | No sign-off, no cost model | Missing → `INT-016`, `INT-017` |
| §9 requirement catalogue | **86 requirements written** — the original 69 frontend plus 18 backend (`REQ-070`…`REQ-087`, less the void `REQ-074`); 4 formerly deferred requirements converted to `Planned (BE)` | **Created** |
| §9 glossary | 18 domain terms | **Created** |
| §10 access model | As-built map + a **decided rule** (`DEC-008`): there is **no entitlement** — every lesson is public | **Created** — settled |
| §11 NFRs — accessibility | 1 axe pass on 1 component; no standard declared | Missing → `INT-009`, `INT-018` |
| §11 NFRs — performance | Practices yes, numbers no | Missing → `INT-018` |
| §11 NFRs — discoverability | 11 of 21 addresses have metadata; no sitemap/robots/canonical/OG | Missing → `INT-011` |
| §11 NFRs — security & privacy | The field list is derivable; the rules are not met | Missing → `INT-011` |
| §12 traceability | Created (Phase 2 §2.5) | **Created** |
| Phase 2 — the canonical story format | **75 stories written** — 56 frontend (`Implemented`) + 19 backend (`Planned`), including a third persona (operator) | **Created** |
| Phase 2 — the coverage tables | Feature index + sizing + traceability matrix written | **Created** |
| Phase 3 — the mandated stack | 10 rows for the frontend + **7 rows for the Spring Boot backend** (`DEC-007`) | **Created** |
| Phase 3 — the 3-candidate selection | 13 capabilities × 3 candidates, **plus** the backend approach evaluation (§3.1.6) | **Created** |
| Phase 3 — the import-ban table | 7 rules; **3 are unenforced** | Missing → `INT-023` |
| Phase 3 — the 5 key abstractions | 1 of 6 exists; the session and progress contracts are partial | Missing → `INT-008`, `INT-010`, `INT-023` |
| Phase 3 — the 5 diagrams | 3 producible; the runtime-interaction diagram cannot be drawn | Missing |
| **Phase 3 — the UI/UX design specification** | **Created** — the design contract (tokens, type roles, shape, elevation, motion, the state and error grammar, the a11y baseline, theming, locale, copy) in §3.4, plus **11 per-unit `DESIGN.md` files** | **Created** |
| Decision intake | 29 items logged | **Created** |
| Phase 4 — the identity audit | Colour, type, elevation, motion, icons, assets | Found — spacing, radii, iconography and motion tokens missing → `INT-012` |
| Phase 4 — the theming strategy | **Matches the template's target exactly** — 2 token-level axes, 4 combinations | Found |
| Phase 4 — the component map | 2 of 17 shared components are in the shared layer | Needs confirmation → `INT-023` |
| Phase 4 — the adaptation rules | Breakpoints, RTL, sticky nav, keyboard, scroll/anchor all implemented; safe-area partial | Needs confirmation |
| Phase 4 — the design proof | The 4 surfaces exist in all 4 themes; **no snapshot and no scan** for any of them | Needs confirmation → `INT-009`, `INT-014` |
| Phase 5 — the conformance matrix | Written for all 86 requirements — frontend verdicts per requirement, plus the `Planned` backend block | **Created** |
| Phase 5 — the 15 verification clauses | All 15 reported honestly | **Created** |
| Roles & risk register | No roles recorded | Missing → `INT-016` |

---

## 4. Where the template is wrong for this project

**The template's founding premise — "nothing is built yet", "there is no codebase, no
users, and no data" — is false.** The consequence is not a cosmetic one: it changes what
every phase document *is*.

| Template section | Describes existing code | Describes work still to do |
|---|---|---|
| Phase 1 §2 "Starting point" | — | Replace the empty-state narrative with an **as-built baseline + delta** |
| Phase 1 §2 inventories | Entry points, features, data, content readiness | Only the target deltas |
| Phase 1 §3 personas | `guest`/`authenticated` | The **capability delta** — persona 2 currently gets nothing extra |
| Phase 1 §7 scope baseline | — | Everything: no PO, no sign-off, no cost model |
| Phase 2 | — | Everything: 0 stories existed |
| Phase 3 §3.1 stack | Already chosen and installed | Pinning policy, licence screening, the compliance matrix |
| Phase 3 §3.2 architecture | The folder structure, the token layer and the data split **already match** the target | The server layer, the domain layer, the state model |
| Phase 3 §3.3 per-feature spec | Entry points, data models, copy sources | Server and integration contracts, the access model, the state model |
| Phase 4 | Theming and tokens **already implemented** | The identity document, the component map, the state matrix, the proof |
| Phase 5 | The test **harness** exists | Every verification artefact |

**The specific factual mismatches** (each one is recorded and corrected in the phase
documents):

1. "The product starts empty … content is loaded through a repeatable, scripted
   seeding process … with a CI gate forbidding destructive operations on seeded data" —
   **inverted**. The content is compiled into the source tree; there is no seeding
   script, no rehearsal harness, no CI.
2. "the automated accessibility scan is a gate" — one axe pass, on one component, with
   the `region` rule disabled; `@axe-core/playwright` installed and never imported.
3. "an automated end-to-end spec per `US-xxx`" — `tests/e2e/` is empty and Playwright's
   `testDir` does not even scan it.
4. "… are part of CI, not a manual step" — **there is no CI at all**.
5. "the type scale is generated and diff-checked in CI" — the generator emits
   `.md-typescale-*` while the committed file uses `@utility md-typescale-*`;
   `verify:typescale` fails and `gen:typescale` would destroy the utility layer.
6. "no extra, undeclared, or substituted packages" — **`zod` is imported and not
   declared**; it survives only as a peer of the dead `aioli-design`.
7. "Mandated stack — Animation: one mandated library" — **three** are installed and all
   three are mounted on the live landing page.
8. "structure: `features/<f>/{screens,state,logic,schema,data,types,utils}`" — the
   codebase uses `pages/`, `hooks/`, `lib/`, `config/`, `labels.ts`.
9. "a pending-collection contract merges an anonymous collection into the account" — no
   merge; the cart is browser-scoped.
10. "one content status plus N action statuses per entry point" — **eight** unrelated
    vocabularies; `empty` and `offline` exist nowhere.
11. "a payment provider (if the product sells)" — the shop sells and checkout collects
    delivery details, but there is **no payment step**.
12. "no security headers" — none configured; passwords are stored in cleartext; the demo
    credential list is shipped in the client bundle.

---

## 5. `obsidian-vault/` has drifted in 8 places — the code wins

| # | Vault claim | Reality | Evidence |
|---|---|---|---|
| V1 | `motion` is **dead** — "zero imports" | **Live** — 4 files import `motion/react` | `programs/pages/WatchPage.tsx:14`, `programs/components/PlaylistPanel.tsx:4`, `landing/components/SlideBar.tsx:4`, `landing/components/Dock/Dock.tsx:11` |
| V2 | `next.config.ts` has "only `images.remotePatterns` … nothing else" | It also reads `NEXT_ALLOWED_DEV_ORIGINS` and sets `allowedDevOrigins` | `next.config.ts:6-11` |
| V3 | Login with 3 methods (e-mail, phone, Telegram) | **`LoginMethod` is narrowed to `'email'` only**; `findMockUser` matches only the e-mail branch; `loginSchema` has one member | `auth/config/loginMethods.ts:4`, `auth/data/mockData.ts:107-114`, `auth/schema/index.ts:4-12` |
| V4 | Phone and Telegram login flows | Phone **input** and a Telegram **username field** exist — registration only | `auth/components/PhoneInput.tsx`, `auth/schema/index.ts:19-22` |
| V5 | `src/lib/` has exactly 1 file | **3**: `storageEvents.ts`, `academy.ts`, `academySocial.ts` | `src/lib/` |
| V6 | "checkout cannot complete … `submitOrderRequest()` throws" | Checkout **does** complete — it calls `useOrders().submitOrder` and bypasses `eshopApi` entirely | `eshop/components/checkout/CheckoutPage.tsx:95`, `eshop/hooks/useOrders.ts:24-41` |
| V7 | `useTheme` duplicates `useThemeMode` | Accurate, and sharper than stated: **two independent store subscriptions over one key**, and `useTheme` misses same-tab writes — a latent desync | `theme/useTheme.ts:5,60-88`, `theme/useThemeMode.ts:6,19-23,76` |
| V8 | The landing components are listed without distinguishing mounted from unmounted | **9 components + 3 data modules have no import site anywhere.** `SlideBar` and `Dock` **are** mounted | see §2.4 and Phase 4 §5.3 |

**A fact the vault does not record at all:** 9 landing components and 3 landing data
modules are **unreachable** — they compile, lint and ship, but nothing renders them.
That turns the content register's "untraced landing copy" item from an authoring task
into a **deletion** → `INT-022`.

---

## 6. The 28 open questions — and where each one went

Every question the code could not answer became an `INT-xxx` with a type, a
destination and a rationale. The full log is `intake/INTAKE-LOG.md`; the blocked-by
map is the fastest way in.

| Theme | Items |
|---|---|
| **Backend & real services** | `INT-003` video hosting · `INT-004` payment · `INT-005` auth + email backend · `INT-008` account-scoped progress and collections |
| **Product behaviour** | `INT-006` bind `/profile` to the session · `INT-007` orders survive a reload · `INT-010` sign-out · `INT-013` language scope · `INT-020` untraced catalogue content · `INT-022` the 9 unreachable components and 3 data modules · `INT-028` two contact e-mail addresses · `INT-029` scope the operator surface |
| **Verification & gates** | `INT-009` analytics, error monitoring, a11y scanning · `INT-014` CI and the deployment target · `INT-017` the cost model · `INT-018` the support matrix and the numeric targets · `INT-023` one state model, one error taxonomy, enforced import bans · `INT-024` the change-control mechanism |
| **Security & quality** | `INT-011` the security baseline · `INT-016` the dependency manifest · `INT-019` the licence and advisory record · `INT-025` the duplication and the copy-externalisation rule · `INT-026` the duplicate login route and the e-mail-only decision · `INT-027` the unused second font |
| **Design system** | `INT-012` radius tokens, a spacing scale, safe-area insets · `INT-015` the type-scale generator · `INT-021` folder naming and feature flags |
| **Standing decision** | `INT-001` — this plan documents the existing implementation and specifies the backend on top of it |

---

## 7. The three things worth knowing before reading the phase documents

1. **The implementation is complete; the evidence is not.** Every feature in Phase 1 is
   built and every story in Phase 2 describes real behaviour. **56 of 75 stories have
   no test**, the one visual suite is **red** (baselines were never committed), and
   **nothing runs on a merge**.

2. **The frontend has no server to trust — and the plan now specifies one.** Today there
   is nowhere to hold a secure session, rate-limit a form, set a security header, or
   deliver an enquiry. **This revision adds FEAT-11** (`REQ-070`…`REQ-087`, 17 backend
   requirements, 19 backend stories, SPEC-11) and a third persona — the operator — so
   requirements and user stories cover **frontend and backend**. The approach is
   **decided**: a separate Spring Boot application in its own repository, sharing only an
   OpenAPI contract (`DEC-007`, `DEC-009`, `DEC-010`). And by `DEC-008` there is **no
   entitlement at all** — every lesson is public, so the backend's job is identity and
   records, not access.

3. **Two defects will bite before anything else.** `zod` is imported but undeclared —
   it survives only because a dead dependency happens to pull it in, so removing
   `aioli-design` without declaring `zod` **breaks auth and contact validation at build
   time**. And `verify:typescale` fails while `gen:typescale` would **destroy** the
   Tailwind v4 `@utility` type-scale layer. Both are in Phase 5 §21's first four steps.
