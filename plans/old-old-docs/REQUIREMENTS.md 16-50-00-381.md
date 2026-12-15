# Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY)

**Project:** أكاديمية غراس العلم (Gheras Academy) — `gheras-academy` / `gears-new-front-website`
**Source of truth:** the existing front-end implementation, at commit `2115212`
**Authority:** this document describes **what the implementation does** on the
frontend, and specifies **what the backend must do**. Behaviour the implementation does
not have is never written as if it were implemented: frontend behaviour that exists is
`Approved`; behaviour that is specified here but not yet built — which is now
**every backend capability** — is `Planned`; anything still needing a product decision
is `Deferred` with an `INT-xxx`.

**Scope of this revision:** the catalogue now covers **frontend and backend**. Every
requirement carries a **Layer** marker (`FE` = exists in the browser today, `BE` = must
exist on the server), so the two halves of the product can be built and verified
separately.

**Constraint — this plan changes no implementation.** A `Planned (BE)` requirement is a
**specification of intended behaviour**, not an instruction to build it. Nothing in this
document, or in any other phase document, modifies `src/`, `tests/`, `scripts/` or any
configuration file. The current code is the **read-only input** this catalogue is
derived from.

**Goal.** Decide **what** the product must do, and for whom: the personas, the access
and access model, the non-functional targets, and the requirement catalogue — so
that nothing is built that was not agreed.

**Outputs — the targeted documents this phase produces:**

| Output | Path | Contents |
|---|---|---|
| The phase document | `plans/phase-1/REQUIREMENTS.md` (this file) | the personas, the starting point, the support matrix, the constraints, the integration classification, the scope baseline, the requirement catalogue, the access model, the NFRs, the glossary |
| Per-unit requirement files | `plans/requirements/<unit>/REQUIREMENTS.md` | each unit's requirement rows, the pages it owns, and its requirement → story mapping — **11 files** |
| The decisions it defers | `plans/intake/INTAKE-LOG.md` | every `Needs confirmation` becomes an `INT-xxx` with a destination — **29 items** |

**Downstream.** Phase 2 writes a story per requirement; Phase 3 specifies each story
technically and visually; Phase 5 verifies each requirement and reports the gaps.

> **How to read this document.** Every requirement is traceable to a file path. The
> `Status` column is the honest state of the code today: `Approved` = the behaviour is
> implemented and verifiable in this repo; `Deferred` = the template expects it, the
> implementation does not have it, and it needs a decision. No requirement describes an
> aspiration.

---

## Interpretation / assumptions (confirmed for this codebase)

The product ships **what the approved user stories describe, and nothing else**. No
unapproved features, no redesign, no copy rewrites. All defined personas are in scope
from the first wave.

**This codebase differs from the template's founding assumption in one way, and it
changes how every phase reads:** the product is **not** "not yet built". It is a
shipped, 21-route, Arabic-first RTL learning/marketing site with a complete in-repository
data layer and **no server, no API, no session backend**. So:

- **Phase 1 §2** records the **as-built** starting point, not an empty one. The
  "target-state inventory" is therefore split into **already exists** and **not built**.
- **Phase 2** stories describe behaviour that is **actually implemented**, so that
  acceptance criteria are executable against this repo.
- **Phase 3** specifications describe the **actual** implementation of each feature —
  including where it is client-side, mock-backed, or incomplete.
- **Phase 4** documents the token system and component map **as they are**, not as a
  proposal.
- **Phase 5** verifies against the implementation and reports the real gaps.

---

## Guardrails (non-negotiable, apply to every phase)

- **Conformance is the definition of done** — an approved requirement passes for every
  persona it names, on every configuration in the support matrix (§4). Not "it renders".
- **Preserve business rules, validations, error messages, copy, navigation, permissions,
  and data models verbatim.** In this codebase that means: the Arabic strings in
  `src/features/*/labels.ts` and the feature components are the copy of record;
  `src/features/auth/schema/index.ts` and `src/features/contact/schema/index.ts` are the
  validation of record; `src/lib/academy.ts` and `src/lib/academySocial.ts` are the
  official-statement sources of record.
- **Ambiguity → logged as `Needs confirmation` and escalated.** Engineers do not decide
  product behaviour. 28 open items are logged in `intake/INTAKE-LOG.md`.
- **Licensing:** every dependency must satisfy **the project's licensing rule**
  (**free for commercial use, permissive preferred** — `DEC-001`). All 26 installed
  packages carry MIT/Apache-2.0-class licences (`package-lock.json` `license` fields);
  no copyleft, paid, or free-tier-limited dependency is present. The **content**
  (33-page profile PDF, published books, course video) is proprietary and governed
  separately — `INT-019`.
- **The mandated stack recorded in Phase 3 is fixed.** No substitution without a
  recorded change-control decision (`DEC-002`).
- **Every artifact is traceable:** `REQ-xxx` → `US-P1-xxx`/`US-P2-xxx`/`US-X-xxx` →
  `FEAT-xxx` → `SPEC-xxx` → dependency → token → module → test. §12 defines the rules.
- **Keep it simple:** plain functions and components, no dependency-injection container,
  no state library beyond the mandated one, no speculative abstraction layer. This
  codebase already meets this — no DI container, no Redux/Zustand/Jotai, no global store.
- **Every persona, always.** Every capability decision states what each persona gets.
  A capability with no decided behaviour for a persona is a gap, not an accident.
- **Every addition, modification, retirement, or improvement passes through Decision
  Intake & Routing.** The default destination is the backlog.

---

## ID conventions

| Prefix | Meaning | Example | Count in this plan |
|---|---|---|---|
| `REQ-xxx` | Requirement (capability or rule), tagged `FE` (frontend) or `BE` (backend) | `REQ-014` | 86 (`REQ-001` … `REQ-087`, less the void `REQ-074`) — 63 `Approved`, 21 `Planned`, 2 `Deferred` |
| `US-P1-xxx` | User story — **persona 1** (زائر / guest) | `US-P1-005` | 33 (`US-P1-001` … `US-P1-033`) |
| `US-P2-xxx` | User story — **persona 2** (مسجّل الدخول / registered student) | `US-P2-004` | 20 (`US-P2-001` … `US-P2-020`) |
| `US-X-xxx` | User story — **cross-persona** | `US-X-002` | 19 (`US-X-001` … `US-X-019`) |
| `US-O-xxx` | User story — **persona 3** (المشغّل / operator) | `US-O-001` | 4 (`US-O-001` … `US-O-004`) |
| `FEAT-xxx` | Feature (a coherent slice of the product) | `FEAT-07` | 11 |
| `SPEC-xxx` | Technical specification for a feature | `SPEC-07` | 11 |
| `INT-xxx` | Intake request (Decision Intake log) | `INT-003` | 28 open (`INT-001` … `INT-029`, less the closed `INT-002`) |
| `DEC-xxx` | Recorded decision (baseline, access, exception) | `DEC-004` | 10 |

---

## 1. Project overview

**What it is.** A single-page-application-style marketing and learning portal for
أكاديمية غراس العلم لدراسة العلوم الشَّرعيَّة — "Gheras Academy for the Study of the
Shari'i Sciences" (`src/lib/academy.ts:15`). It presents the academy's identity,
programme catalogue and video lessons, runs a small book-and-kit e-shop, and provides a
student profile, all in one Next.js 16 App Router application.

**What it is for.** To let a prospective student understand what the academy offers and
to let a registered student find their way back to what they were studying, and to let a
visitor buy books and study kits.

**Who it serves.** Three personas, all named in §3 — the visitor, the registered
student, and (new in this revision, because the shop cannot function without one) the
**operator** who fulfils orders.

**Success criterion.** Every requirement in §9 passes its stated acceptance criteria in
Phase 5 for every persona it names, on the support matrix in §4 — `Approved`
requirements on the frontend as it stands, `Planned` requirements once the backend is
built. Today **61 of the 63 `Approved` requirements cannot be shown to pass**, because
no test exists for them — the support matrix is also unfixed (`INT-018`, `INT-014`).

**Explicit out-of-scope list.**

| # | Out of scope | Why |
|---|---|---|
| 1 | A second language | `<html lang="ar" dir="rtl">` is hardcoded (`src/app/layout.tsx:17`); `*En` data fields exist but are never rendered — `INT-013` |
| 2 | Redesigning what already works | This plan documents and extends; removals and cleanups are tracked, not redesigned — `INT-022`, `INT-023` |
| 3 | Refactoring the feature folder naming (`pages/` vs `screens/`, `hooks/` vs `state/`) | Convention is consistent enough; changing it is churn, not value — `INT-021` |
| 4 | A backend **inside** this Next.js app | The backend is a **separate Spring Boot application** in its own repository (`DEC-007`, `DEC-010`). This repo is a pure frontend |
| 5 | Native mobile apps | Web only |

**Moved into scope by this revision** (previously recorded as gaps, now `Planned`
requirements with backend coverage): the server layer and secure session (`REQ-070`,
`REQ-084`), password hashing (`REQ-071`), OTP delivery (`REQ-072`), rate limiting
(`REQ-073`), order persistence
(`REQ-075`), account-scoped progress (`REQ-076`), enquiry delivery and acknowledgement
(`REQ-077`), payment capture (`REQ-078`), security headers (`REQ-079`), secrets
management (`REQ-080`), cart merge on sign-in (`REQ-081`), account export and deletion
(`REQ-082`), CSRF protection (`REQ-083`), backups (`REQ-085`), error monitoring
(`REQ-086`), and operator order management (`REQ-087`).

---

## 2. Starting point — the product as built

> The template's §2 assumes "no codebase, no users, no data". That is false here. What
> exists is the code, mock users, and mock data. This section records the **as-built**
> inventory, then states what is **not** built.

### 2.1 Entry-point inventory

**Baseline: 21 addressable addresses under `src/app/`.** A new entry point enters only
via Decision Intake.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 1 | `/` | Landing: identity, stats, goals, navigation | Public | `landing/data/{metrics,courses,landingSections,footer}.ts`; session via `mock.session.v1` | client (`src/app/page.tsx`) |
| 2 | `/about-us` | Academy story, goals, founding | Public | `src/lib/academy.ts`; `landing/components/Dock` | server shell → client page |
| 3 | `/all-programs` | Programme catalogue with filter/sort/search | Public | `programs/data/{programs,courses,categories}.ts` | server → `<Suspense>` → client |
| 4 | `/programs/[programSlug]` | Programme detail | Public | `programs/data/{programs,programDetails,courses}.ts` | **async server**, `generateStaticParams` |
| 5 | `/programs/[programSlug]/[courseSlug]` | Course watch page | Public | `programs/data/{courses,lessons}.ts` | **async server** → `<Suspense>` → client |
| 6 | `/login` | Sign-in | Public | `auth/data/mockData.ts` | server shell → client |
| 7 | `/auth/login` | Sign-in (canonical) | Public | same | server shell → client |
| 8 | `/auth/signup` | Registration | Public | same | client |
| 9 | `/auth/otpverification` | OTP verification | Public | `?email=` query | client, `useSearchParams` in `<Suspense>` |
| 10 | `/auth/forgetpassword` | Password reset | Public | `auth/data/mockData.ts` | client |
| 11 | `/shop` | Product catalogue + filters | Public | `eshop/data/products.ts` | server shell → client; layout mounts providers |
| 12 | `/shop/product/[id]` | Product detail | Public | `eshop/data/{products,reviews}.ts` | **async server**, `generateStaticParams` |
| 13 | `/shop/checkout` | Delivery form + order placement | Public | cart from `gheras_cart` | server shell → client |
| 14 | `/shop/orders` | Order history redirect | Public | — | server, `redirect('/profile?tab=orders')` |
| 15 | `/profile` | Student dashboard (5 tabs) | **Public today** (no guard) | `profile/data/mockProfile.ts` | server → `<Suspense>` → client |
| 16 | `/privacy-policy` | Privacy policy + TOC | Public | `privacy/data/privacyPolicy.ts` | server shell → client |
| 17 | `/contact-us` | Channels, hours, map, enquiry form | Public | `contact/data/contact.ts` | server shell → client |
| 18 | `/supervisor` | General supervisor's biography | Public | `src/lib/academy.ts` | server shell → client |
| 19 | `/programs` | 404 for the segment (no index page) | Public | — | `not-found.tsx` |
| 20 | `/shop/product/[id]` (404) | Branded product 404 | Public | — | `not-found.tsx` |
| 21 | `/dev/buttons`, `/dev/inputs` | Prop matrices; Playwright targets | Public in dev, `notFound()` in production | — | client, `NODE_ENV` gate |

**Not present:** `middleware.ts`, `route.ts`, `loading.tsx`, `error.tsx`, `global-error.tsx`,
`template.tsx`, root `not-found.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`,
`opengraph-image.tsx`.

### 2.2 Requirement units — the categorisation

**11 requirement units.** Every one of the 21 addresses belongs to **exactly one** unit.
A unit groups the pages that share one area of behaviour, so — as the authentication
case makes plain — **all five authentication operations live in one requirement unit and
one directory**: `/login`, `/auth/login`, `/auth/signup`, `/auth/otpverification` and
`/auth/forgetpassword` are one unit, not five.

Each unit has its own directory under `plans/requirements/`, with four files:

| File | What it holds |
|---|---|
| `REQUIREMENTS.md` | the unit's requirement rows, the pages it owns, and its requirement → story mapping |
| `SPECIFICATION.md` | the technical specification — data, state, server and integration contracts, gaps — **plus the UML class diagram (§9), the sequence diagram (§10) and the Postgres ERD (§11)** |
| `USER-STORIES.md` | the unit's stories in the canonical block format, plus its cross-feature awareness table |
| `DESIGN.md` | the UI/UX design — screens and layout, the component map, the required logic as interaction, the four error places, persona behaviour, an accessibility checklist, motion, theming, copy, edge cases |

| Unit | Directory | Pages (addresses) | Requirements | Stories |
|---|---|---|---|---|
| `FEAT-01` Landing & marketing | `requirements/FEAT-01-landing-marketing/` | `/` | `REQ-001`…`008` | `US-P1-001`…`005`, `US-P2-005`, `US-X-001`…`003` || `FEAT-02` Programmes | `requirements/FEAT-02-programmes/` | `/all-programs`, `/programs/[programSlug]`, `/programs` (404) | `REQ-009`…`013` | `US-P1-006`…`009`, `US-X-004` |
| `FEAT-03` Learning | `requirements/FEAT-03-learning/` | `/programs/[programSlug]/[courseSlug]` | `REQ-014`…`020`, `REQ-076` | `US-P1-010`…`012`, `US-P2-001`, `002`, `016`, `US-X-005`…`007` || `FEAT-04` **Authentication** | `requirements/FEAT-04-authentication/` | **`/login`, `/auth/login`, `/auth/signup`, `/auth/otpverification`, `/auth/forgetpassword`** | `REQ-021`…`033`, `REQ-070`…`073` | `US-P1-013`…`021`, `US-P2-003`, `004`, `015`, `US-X-008`, `015`, `016`, `018` |
| `FEAT-05` Profile | `requirements/FEAT-05-profile/` | `/profile` | `REQ-034`…`042`, `REQ-082` | `US-P2-006`…`012`, `017`…`020` |
| `FEAT-06` E-shop | `requirements/FEAT-06-eshop/` | `/shop`, `/shop/product/[id]` (+404), `/shop/checkout`, `/shop/orders` | `REQ-043`…`052`, `REQ-075`, `REQ-078`, `REQ-081` | `US-P1-022`…`024`, `US-P2-013`, `014`, `US-X-009`…`011`, `014`, `US-P1-032` |
| `FEAT-07` Contact & enquiry | `requirements/FEAT-07-contact/` | `/contact-us` | `REQ-053`…`057`, `REQ-077` | `US-P1-025`…`027`, `033` |
| `FEAT-08` Institutional & legal | `requirements/FEAT-08-institutional/` | `/about-us`, `/privacy-policy`, `/supervisor` | `REQ-058`…`061` | `US-P1-028`…`030` |
| `FEAT-09` Theming & design system | `requirements/FEAT-09-theming/` | `/dev/buttons`, `/dev/inputs` (showcases) | `REQ-062`…`066` | `US-X-013` |
| `FEAT-10` Content pipeline | `requirements/FEAT-10-content-pipeline/` | cross-cutting | `REQ-067`…`069` | `US-X-012` |
| `FEAT-11` Platform, security & data | `requirements/FEAT-11-platform-backend/` | cross-cutting + operator surface (`INT-029`) | `REQ-079`, `080`, `083`…`087` | `US-X-017`, `019`, `US-O-001`…`004` |

**86 requirements, allocated once each:** 8 + 5 + 8 + 17 + 10 + 13 + 6 + 4 + 5 + 3 + 7 = 86.
**75 stories, owned once each:** 9 + 5 + 9 + 16 + 11 + 10 + 4 + 3 + 1 + 1 + 6 = 75.

**Ownership rule.** The unit that owns a requirement is the one that owns the
*capability* — not the one that owns the plumbing. The same applies to `REQ-070`…`073`
(FEAT-04), `REQ-075`/`078`/`081` (FEAT-06), `REQ-076` (FEAT-03), `REQ-077` (FEAT-07) and
`REQ-082` (FEAT-05). FEAT-11 keeps only the requirements that are *purely* platform:
security headers, secrets, CSRF, server-side validation, backups, error monitoring and
operator order management.

**Every unit file links both ways** — to its sibling units, to the global requirement
catalogue (§9), to the global story index (Phase 2 §2.5.1) and to the verification
matrix (Phase 5 §2), so a reader entering any directory can reach the whole plan and
a reader in the phase documents can reach the drill-down.

### 2.3 Data & content inventory

Every entity the product stores, its fields, its owner, and its source of truth.

| Entity | Key fields | Owner | Source of truth | Persisted where |
|---|---|---|---|---|
| `User` | `id`, `firstname`, `lastname`, `username`, `email`, `phone`, `password`, `telegramName`, `nameAr?`, `nameEn?`, `avatarUrl?`, `dateOfBirth?`, `gender?`, `nationality?`, `residence?`, `education?`, `participated?`, `participatedDetails?`, `howKnew?`, `howKnewOther?`, `registrationDate`, `lastSignIn?` | auth | `src/types/user.ts` | `localStorage` `mock.users.v1` (`auth/data/mockData.ts`) — **password stored in cleartext** |
| `Session` | `email`, `userId`, `firstname`, `lastname` | auth | `auth/pages/LoginPage.tsx:139` | `localStorage` `mock.session.v1` |
| `Program` | `id`, `slug`, `titleAr`, `titleEn`, `descriptionAr`, `descriptionEn`, `status`, `categoryId`, `instructorAr`, `studentsCount`, `rating?`, `durationWeeks?`, `thumb`, `icon`, `image`, `imageAlt`, `enrollmentUrl?`, `featured?`, `createdAt` | content | `programs/data/programs.ts` (11 records) | in-repo module |
| `ProgramDetails` | `brief?` + `infoSections[]` (`specs`/`list`/`table`/`levels`/`series`/`links`) | content | `programs/data/programDetails.ts` | in-repo module |
| `Course` | `id`, `slug`, `programId`, `titleAr`, `titleEn`, `descriptionAr`, `descriptionEn`, `instructorAr`, `level?`, `thumb`, `createdAt` | content | `programs/data/courses.ts` (25 records) | in-repo module |
| `Lesson` | `id`, `courseId`, `order`, `titleAr`, `descriptionAr`, `durationSec`, `source` (`mp4`/`hls`/`youtube`), `thumb`, `createdAt`, `status` (`available`/`locked`) | content | `programs/data/lessons.ts` (51 records) | in-repo module |
| `LessonProgress` | `lessonId` → `{ currentTime, duration, watched }` | learner | `programs/hooks/useLessonProgress.ts` | `localStorage` `gheras:watch:<lessonId>` (throttled 1500 ms) |
| `Product` | `id`, `titleAr`, `titleEn`, `category` (`books`/`kits`), `price`, `oldPrice`, `discountPercent`, `discountBadge`, `rating`, `views`, `date`, `isFree`, `keywords`, `image`, `descAr`, `descEn`, `featuresAr?`, `featuresEn?` | commerce | `eshop/data/products.ts` (12 records) | in-repo module |
| `CartItem` | `id`, `titleAr`, `titleEn`, `price`, `qty`, `image` | commerce | `eshop/context/EshopContext.tsx` | `localStorage` `gheras_cart` |
| `Wishlist` (products) | `string[]` of product ids | commerce | `eshop/context/EshopContext.tsx` | `localStorage` `gheras_wishlist` |
| `Order` | `id`, `clientName`, `phone`, `telegramUsername?`, `city`, `date`, `total`, `status` (`pending`/`processing`/`shipped`/`delivered`), `items[]` | commerce | `eshop/hooks/useOrders.ts` | **in-memory `useState` only** — lost on reload |
| `Review` | `id`, `productId`, `author`, `date`, `rating`, `text`, `votes`, `replies[]` | commerce | `eshop/data/reviews.ts` (12 + 2 replies) | in-repo module |
| `ProfileData` | `student`, `currentCourse`, `enrolled[]`, `completed[]`, `wishlist[]` | learner | `profile/data/mockProfile.ts` | `localStorage` `mock.profile.v1` (wishlist override only) |
| `CurrentCourse` | `id`, `titleAr`, `instructorAr?`, `progressPct`, `attendancePct`, `nextMilestone`, `lastAccessedAt`, `resumeUrl`, `thumb?` | learner | `profile/data/mockProfile.ts` | in-repo module |
| `EnrolledCourse` / `CompletedCourse` / `Certificate` | `id`, `titleAr`, `instructorAr?`, `progressPct`, `resumeUrl`, `thumb?` / `completedAt`, `certificate?{previewUrl,downloadUrl,fileName}` | learner | `profile/data/mockProfile.ts` | in-repo module |
| `WishlistItem` (courses) | `id`, `titleAr`, `descriptionAr?`, `status` (`open`/`coming_soon`/`fully_booked`), `catalogUrl` | learner | `profile/data/mockProfile.ts` | `localStorage` `mock.profile.v1` |
| `Country` | `code`, `name`, `nameAr`, `dial`, `flagCode` (44 records) + per-dial length + mobile regex | auth | `auth/data/authOptions.ts` | in-repo module |
| `Enquiry` | `fullName`, `email`, `phone?`, `subject`, `message` (≤2000), `honeypot` | contact | `contact/schema/index.ts` | **not persisted** — handed to the visitor's mail client |
| `AcademyIdentity` | `ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION`, `SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY` | content | **`src/lib/academy.ts` — the single source of truth** | in-repo module |
| `AcademySocialChannel` | `id`, `label`, `href`, `placeholder?` | content | **`src/lib/academySocial.ts` — the single source of truth** | in-repo module |
| `PrivacyPolicy` | 9 sections + contact email | legal | `privacy/data/privacyPolicy.ts` | in-repo module |

**Where content lives:** in-repository TypeScript modules under `src/features/<feature>/data/`
and `src/lib/`. There is no external CMS, no headless content API, and no content
database. `src/lib/academy.ts` and `src/lib/academySocial.ts` hold the **official
statements** (identity, mission, vision, supervisor, social channels) and are the only
permitted home for them (`REQ-055`, `REQ-056`).

### 2.4 Content readiness

| Content | State | Owner | Note |
|---|---|---|---|
| Academy identity, mission, vision, supervisor bio | ✅ Ready — verbatim from the 33-page profile PDF (`docs/content/ghiras-academy-profile-transcription.md`) | content owner | `src/lib/academy.ts` |
| Official statistics (5 figures) and the 7 official goals | ✅ Ready — from PDF p.7 and p.4 | content owner | `landing/data/metrics.ts`, `landing/components/VisionSection.tsx` |
| Programme catalogue (11 programmes) | ✅ Ready — matches `docs/programs/00-overview.md` … `11-amsiya.md` | content owner | `programs/data/programs.ts` |
| Programme detail sections (brief + 6 section kinds) | ✅ Ready — authored for all 11 | content owner | `programs/data/programDetails.ts` |
| Course/lesson catalogue (25 courses, 51 lessons) | ⚠️ **Ready but untraced** — the PDF has no counterpart for these 25 courses / 51 lessons; the lesson titles are the academy's real lecture titles but the course structure is not PDF-derived | content owner | `INT-020` |
| Video sources (35 MP4, 9 HLS, 7 YouTube) | ⚠️ **Ready but unhosted** — hosted outside the repo; hot-linked `i.ytimg.com` thumbnails | content owner + ops | `INT-003` |
| Shop catalogue (12 products, 7 mock orders, 12 reviews) | ✅ Ready — real product data | content owner | `eshop/data/*` |
| Privacy policy | ✅ Ready | legal | `privacy/data/privacyPolicy.ts` |
| **Landing categories (6), offers (4), testimonials (4)** | ❌ **Not rendered** — the components that consume them (`CategoriesSection`, `OffersSection`, `MostEnrolled`, `Testimonials`) are never mounted; the copy is also untraced from the PDF | content owner | `INT-022` |
| Landing `courses.ts` (10 entries) | ⚠️ Ready but **untraced** from the PDF and partially unreachable (`MostEnrolled` is not mounted; only `ContinueLearning` consumes it) | content owner | `INT-020` |

### 2.5 Planning inputs

| Input | Location | Authority |
|---|---|---|
| The implementation itself | `src/**` | **Binding** |
| Academy profile PDF, verbatim transcription (33 pages) | `docs/content/ghiras-academy-profile-transcription.md` | **Binding** for official copy |
| Content categorisation + untraced-copy register | `docs/content/ghiras-academy-content-categorization.md` | **Binding** for which strings may appear |
| Section mapping of PDF → site | `docs/content/ghiras-academy-section-mapping.md` | Binding |
| Programme specifications (11 files) | `docs/programs/*.md` | Binding for programme facts |
| Agent knowledge base (22 notes) | `obsidian-vault/` | **Advisory** — it has drifted from the code in 8 places; the code wins (Phase 1 `INT-023`) |
| Prior implementation plans (6) | `.kilo/plans/` | Advisory (historical) |
| Typography migration report | `docs/typography-migration-report.md` | Advisory — **stale** (`+4px` claim vs the actual `+6px` bump) |
| `README.md` | repo root | **Advisory and materially stale** — claims `zod` as a dependency, an `i18n` `useTranslation()` API, a root `app/` folder, `THEME.md`, and `tailwind.config.ts`, none of which exist |
| Brand assets | `src/public/**` (logo, 11 programme images, 3 supervisor images, 5 landing images incl. Arabic filenames), `public/profile/sample-certificate.pdf`, `src/app/favicon.ico` | Binding for imagery |

### 2.6 The backend, as built — absent

| Capability a backend must provide | Exists today? | What the frontend does instead |
|---|---|---|
| Account store with hashed passwords | ❌ | `localStorage` `mock.users.v1`, **cleartext passwords** |
| Server-side session (cookie) | ❌ | `localStorage` `mock.session.v1`, readable by any script on the origin |
| OTP generation and delivery | ❌ | constant `123456`, never sent |
| Entitlement / enrolment records | ❌ **Void by `DEC-008`** — there is no entitlement and no `enrollments` table. Every lesson is public |
| Order store | ❌ | component `useState` seeded from `MOCK_ORDERS` — lost on reload |
| Account-scoped progress | ❌ | `localStorage` `gheras:watch:<lessonId>`, per browser |
| Enquiry inbox + acknowledgement | ❌ | `mailto:` handoff to the visitor's own mail client |
| Payment capture | ❌ | no payment step |
| Operator order fulfilment | ❌ | statuses are mock data nobody can advance |
| Rate limiting, CSRF, security headers | ❌ | nothing to protect yet — and nothing protecting it |
| Backups, error monitoring, alerting | ❌ | none |

Every row above is specified as a `Planned (BE)` requirement in §9 (FEAT-11 and the four
converted rows), with stories in Phase 2.

---

## 3. Audience & goal analysis — personas

The implementation's only persona distinction is a **session flag**
(`AuthState = 'guest' | 'authenticated'`, `src/features/landing/schema/index.ts:83`).
The table below therefore states the **as-built** behaviour, and marks the entitlement
gap explicitly rather than describing a model that does not exist.

| | **Persona 1** (`US-P1-xxx`) — زائر (guest / unauthenticated visitor) | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول (registered student) |
|---|---|---|
| Label | `زائر` / `guest` — UI string `تسجيل الدخول` | `مسجّل` / `authenticated` — UI string `لوحتي` ("my dashboard") |
| Who | A prospective student arriving from the academy's own channels, a shared link, or search. The site's documented upstream is `gheras-3elm.com` (`docs/programs/00-overview.md:3`) | A registered student with an account record in `mock.users.v1` and a session in `mock.session.v1` |
| Primary goal | Understand what the academy offers, watch a lesson, browse the catalogue, buy a book | Return to the dashboard and find what was being studied; buy a book |
| Capabilities | Browse every public surface (all 21 addresses); watch any `available` lesson; fill the cart; read reviews; submit an enquiry | **Exactly the same public surfaces.** The only difference is the header CTA label and that `useCurrentUser()` can read a name. `/profile` shows the **same fixed mock student** to both personas (`profile/pages/ProfilePage.tsx` has no session guard) |
| Restrictions | No personal data stored beyond what they explicitly submit — and the enquiry form stores nothing at all (it opens a `mailto:`) | Same as persona 1, **plus** their own `mock.users.v1` record and `mock.session.v1` blob, both readable by any script on the origin |
| Key question the design must answer | "What do I get before I register, and what is the next step?" — **answered**: everything is free and open; the CTA is `أنشئ حسابًا` | "Where was I, what did I finish, what do I own?" — **answered in form only**: `/profile` renders the dashboard, but its data is a fixed mock, not the session's user |

### Persona 3 — المشغّل (the operator) — added in this revision

The shop already models order statuses (`pending → processing → shipped → delivered`)
and the tracking modal shows them to the buyer — but **nobody can advance them**, so a
real order would sit at `pending` forever. Fulfilling orders is a job for a human at
the academy, which makes the operator a product persona whether or not a screen exists
for them yet.

| | **Persona 3** (`US-O-xxx`) — المشغّل (operator / staff) |
|---|---|
| Label | `المشغّل` — the seeded `staff` role in `auth/data/mockData.ts:4` is its hook |
| Who | An academy employee who fulfils shop orders and keeps the platform healthy |
| Primary goal | See new orders, move them through fulfilment, and know when the platform is broken |
| Capabilities (all `Planned`) | View and advance order statuses (`REQ-087`) · manage secrets safely (`REQ-080`) · rely on backups and a tested restore (`REQ-085`) · be alerted when server errors occur (`REQ-086`) |
| Restrictions | No access to student passwords (hashed), no ability to alter catalogue content in v1 (the catalogue stays in-repo, `DEC-006`) |
| Key question | "What do I have to do today, and is the platform healthy?" |

The operator surface (an `/admin` route group, or a minimal table + status control) is
scoped by `INT-029`.

### Persona rules — and where the implementation breaks them

| Rule | State | Evidence |
|---|---|---|
| Every story carries **exactly one** persona tag | ✅ Enforced in Phase 2 (`US-X-*` stories state both behaviours explicitly) | `phase-2/USER-STORIES.md` |
| A capability is **public**, **gated**, or **partially gated**; every gated capability states persona 1's alternative behaviour | ✅ **Resolved by `DEC-008`** — there is **no gating**. Every lesson is public. The `locked` status, the lock treatment and the server-side stream check are retired | `DEC-008`; `programs/types/index.ts:139` |
| Entitlements are **additive**: persona 2's capability set is a superset of persona 1's | 🟡 **Planned.** Today persona 2 gets *nothing* extra. Once the backend lands (`REQ-070`, `REQ-076`), persona 2 gains sign-out, cross-device progress, order history and account management — a true superset. The seeded roles `student \| faculty \| staff` become the enforcement hook for the operator surface | `auth/data/mockData.ts:4,14-36`; `REQ-070`…`REQ-087` |
| `US-X-*` stories state the behaviour for **every** persona | ✅ Applied | `phase-2/USER-STORIES.md` |

**Recorded gaps:** `INT-003` (video hosting
undecided), `INT-006` (profile not bound to the session), `INT-008` (cross-device
continuity), `INT-010` (sign-out absent).

---

## 4. Support matrix

> The template requires this to be fixed and approved. **It is not fixed today.**
> This section records what the implementation and its tooling actually exercise; every
> cell that is not evidenced is `Needs confirmation` → `INT-018`. No Phase 5 check may
> claim conformance against an unfixed matrix.

| Dimension | Contract | Evidence | Status |
|---|---|---|---|
| Runtime | Node.js — **version unpinned** (no `engines` field, no `.nvmrc`) | `package.json`, `package-lock.json` | **Needs confirmation** — `INT-018` |
| Framework | Next.js **16.3.3** (pinned) | `package.json:21` | Approved |
| Language | TypeScript **5.9.3**, `strict: true` | `tsconfig.json:8`, `package-lock.json:10804` | Approved |
| Build target | `next build` — `target: ES2017`, `moduleResolution: bundler` | `tsconfig.json:5,10` | Approved |
| Browser (automated) | **Chromium only** — the single Playwright project | `playwright.config.ts:17-22` | Approved for CI; other browsers **Needs confirmation** |
| Layout direction | **RTL only**, hardcoded `<html lang="ar" dir="rtl">` | `src/app/layout.tsx:17` | Approved — LTR is a non-goal |
| Reference viewport (automated) | **1280 × 720**, `deviceScaleFactor` from `Desktop Chrome` | `playwright.config.ts:12,20` | Approved |
| Responsive breakpoints | Tailwind v4 defaults: `sm 40rem` · `md 48rem` · `lg 64rem` · `xl 80rem` · `2xl 96rem`; mobile behaviours keyed off `useMediaQuery` | `src/features/landing/hooks/useMediaQuery.ts` | Approved |
| Minimum viewport | **Not specified.** Mobile layout works from 0 px (single-column grids, bottom nav) | `src/features/landing/components/MobileBottomNav.tsx` | **Needs confirmation** — `INT-018` |
| Motion | `prefers-reduced-motion: reduce` is honoured in CSS keyframes and by `usePrefersReducedMotion`; Playwright runs with `reducedMotion: 'reduce'` | `src/app/globals.css`, `src/features/landing/hooks/usePrefersReducedMotion.ts`, `playwright.config.ts:13` | Approved |
| Fonts | Tajawal 400/500/700/800 only; `font-synthesis: none`; Arabic letter-spacing is zeroed for `:lang(ar)` | `src/app/fonts.ts:3-8`, `src/app/globals.css`, `src/app/typescale.css` | Approved |
| Safe area | **One** instance: `pb-[env(safe-area-inset-bottom)]` on the mobile shop nav. The mobile bottom nav and the fixed navbar have none | `src/features/eshop/components/shop/MobileShopNav.tsx:42` | Partial — `INT-012` |
| Browser storage | `localStorage` is the de-facto database; `Cache API` for thumbnails. A browser with storage disabled degrades to in-memory only | `src/features/*/context/*`, `src/features/programs/lib/thumbnails.ts` | Approved (with degradation) |
| Network | One outbound `fetch()` in the entire codebase (thumbnail capture). Everything else is local | `src/features/programs/lib/thumbnails.ts` | Approved |
| Fallback for older environments | **Not specified.** WebGL (`ogl`) hero has no documented non-WebGL fallback | `src/features/landing/components/GradientWaves/GradientWaves.tsx` | **Needs confirmation** — `INT-018` |

---

## 5. Constraints

| # | Constraint | Value | Evidence |
|---|---|---|---|
| 1 | Runtime version | **Unpinned** — `INT-018` | `package.json` (no `engines`) |
| 2 | Language | TypeScript 5.9.3, `strict: true`, path alias `@/*` → repo root (so imports read `@/src/...`) | `tsconfig.json:8,22` |
| 3 | Framework | Next.js 16.3.3 App Router — `params`/`searchParams` are **Promises**; `useSearchParams` requires `<Suspense>` | `src/app/programs/[programSlug]/page.tsx:13,28` |
| 4 | Styling | Tailwind CSS v4.3.3, **CSS-first** — no `tailwind.config.ts`; all tokens in `@theme` blocks of `src/app/globals.css` | `postcss.config.mjs`, `src/app/globals.css:7` |
| 5 | Type scale | Generated M3 scale, **+6 px** over M3 baseline on every size and line-height; 15 `@utility md-typescale-*` classes | `scripts/generate-typescale.mjs:1-2`, `src/app/typescale.css` |
| 6 | Licensing rule | **Free for commercial use, permissive preferred** (`DEC-001`) | all `package-lock.json` `license` fields are MIT/Apache-2.0 |
| 7 | Mandated stack | Recorded in Phase 3 §3.1 and fixed (`DEC-002`) | `phase-3/TECHNICAL-SPEC.md` |
| 8 | No-scope-change rule | Guardrail, above | — |
| 9 | Deployment target | **None configured** — no `vercel.json`, `netlify.toml`, `Dockerfile`, `Procfile`, `.github/workflows/`, `firebase.json`. Deployment is manual `npm run build && npm start` | repo root listing |
| 10 | Environment variables | Exactly three: `NODE_ENV`, `CI`, `NEXT_ALLOWED_DEV_ORIGINS`. **No `.env`, no `.env.example`, no `NEXT_PUBLIC_*`**, and **no `.env*` rule in `.gitignore`** | `next.config.ts:6`, `playwright.config.ts:6`, `.gitignore` |
| 11 | Secrets | **No secret in `src/`.** One plaintext secret exists outside it: `STITCH_API_KEY` in tracked `.kilocode/mcp.json` — rotate and remove (human action) | `obsidian-vault/05 Tooling/Environment & Config.md:36` |
| 12 | Layout direction | RTL only, hardcoded. Logical CSS properties (`ms-/me-/ps-/pe-`, `start/end`) are the convention | `src/app/layout.tsx:17`, `obsidian-vault/06 Agent/Rules.md:34` |
| 13 | Official copy | Lives **only** in `src/lib/academy.ts` and `src/lib/academySocial.ts`; each module's header comment states the rule | `src/lib/academy.ts:1-10`, `src/lib/academySocial.ts:1-8` |
| 14 | Personal data | `localStorage` only, per browser, **not transmitted anywhere**. The enquiry form hands the message to the visitor's own mail client via `mailto:` | `src/features/contact/components/ContactForm.tsx:88` |
| 15 | Legal notice | Privacy policy published at `/privacy-policy` with a contact address | `src/features/privacy/data/privacyPolicy.ts` |
| 16 | Agent/git constraint | Git is **read-only for agents** in this repo | `.kilo/rules/git-readonly.md` |
| 17 | Backend application | **A separate Spring Boot application** (`gears-academy-api`): Java 21 LTS, Spring Boot 3.x, Spring Data JPA, Spring Security, Bean Validation, Flyway, PostgreSQL, Gradle. It owns accounts, sessions, progress, orders and enquiries | `DEC-007`, `DEC-010` |
| 18 | Application boundary | The two applications share **only** an OpenAPI contract. This repo may not import the API's internals, and the API may not import anything from here. The catalogue stays in **this** repo and is read-only to the API | `DEC-010`, `DEC-006` |
| 19 | Session transport | An `httpOnly; Secure; SameSite=Lax` cookie on `api.gheras.academy`, sent with `credentials: 'include'`; CORS allows only the frontend origin; CSRF uses a double-submit token | `DEC-009`, `REQ-083` |

---

## 6. Integration path classification

The candidate list is fixed per the template, adjusted to this product. Every entry gets
exactly one path.

| Capability | Path | Provider | Support-matrix coverage | Notes |
|---|---|---|---|---|
| **Authentication & session** | **external API (in-repo mock today)** | `gears-academy-api` — Spring Boot + Spring Security; today `auth/data/mockData.ts` + `localStorage` | desktop Chromium exercised; other browsers `Needs confirmation` | No token, no cookie, no server session today. Passwords in cleartext in `mock.users.v1` → `INT-005`, `INT-011`. **Planned backend:** server session in an httpOnly cookie (`REQ-070`), hashed passwords (`REQ-071`), rate limiting (`REQ-073`) — in the **separate Spring Boot app** |
| **One-time code / messaging** | **external API (in-repo mock today)** | `gears-academy-api` + an e-mail provider; today `MOCK_OTP = '123456'` | as above | 60 s resend cooldown in the UI; the code is never sent anywhere → `INT-005`. **Planned backend:** server-generated, e-mailed, expiring, single-use code (`REQ-072`) |
| **Transactional email** | **external API → e-mail provider** | `gears-academy-api`; today **nothing** — the enquiry form opens a `mailto:` (`ContactForm.tsx:88`) | — | No email is ever sent by the site today → `INT-005`. **Planned backend:** an e-mail provider for OTP, enquiry acknowledgement and receipt (`REQ-072`, `REQ-077`) |
| **Payment provider** | **external API → payment provider** | `gears-academy-api`; today **none** — there is no payment step and the order is created in memory. `eshopApi.submitOrderRequest()` throws and is **not on the checkout path** → `INT-004`. **Planned backend:** provider capture before confirmation (`REQ-078`) |
| **Media hosting / delivery** | **embedded player + external CDN** | MP4/HLS origins in `programs/data/lessons.ts`; YouTube for 7 lessons; `i.ytimg.com` for posters | — | Ownership, cost, and DRM are undecided → `INT-003` |
| **Analytics** | **none → escalate** | — | — | No SDK, no taxonomy, no consent UI → `INT-009` |
| **Error monitoring** | **none → escalate** | — | — | No Sentry/Datadog; no `error.tsx` boundary → `INT-009`. **Planned backend:** capture + alerting and a designed route-level fallback (`REQ-086`) |
| **Content source / CMS** | **in-repository data files** | — | — | `src/features/*/data/*.ts` + `src/lib/*.ts`. `src/lib/academy.ts` is the official-statement home |
| **Customer-support channel** | **public contact channels** | e-mail `info@gheras-3elm.com`, `privacy@gheras.academy`, phone, Telegram, Google Maps embed | — | `contact/data/contact.ts`, `src/lib/academySocial.ts` |
| **Form / anti-spam** | **client library (in-repo)** | honeypot field | — | `contact/schema/index.ts:28` + `ContactForm.tsx:223-233` |
| **Client-side persistence** | **client library (platform)** | `localStorage` + Cache API | — | 9 keys; see §2.3 |
| **Internationalisation** | **none** | — | — | Arabic only; `*En` fields present but never rendered → `INT-013` |
| **Country flags** | **embedded external asset** | `flagcdn.com` | allowlisted in `images.remotePatterns` | `next.config.ts:14` |
| **Certificate delivery** | **static file** | `public/profile/sample-certificate.pdf` | — | `profile/data/mockProfile.ts:73` |
| **Search** | **client library (in-repo)** | in-memory filter over the loaded array | — | `eshop/hooks/useProducts.ts`, `programs` FilterBar — no index, no server query |

**Phase-1 exit blockers.** The template treats `none` on a business-critical integration
as an exit blocker. Applying that rule literally:

| Integration | `none`? | Business-critical? | Verdict |
|---|---|---|---|
| Authentication | No — it is a **mock**, not `none` | Yes | Classified. The **mock** is the gap, not the classification → `INT-005` |
| Payment | `none` by design | **Unknown — depends on the business model** | `INT-004` |
| Media delivery | No — external origins exist | Yes | Classified; **ownership/cost** unresolved → `INT-003` |
| Transactional email | `none` | Yes for OTP and order confirmation | **Escalated** → `INT-005` |
| Analytics / error monitoring | `none` | No (no current obligation) | Recorded → `INT-009` |

---

## 7. Scope baseline

Signed by PO + TL. In a single-maintainer repository the roles collapse onto the human
owner — recorded as `INT-016`.

| Element | Value |
|---|---|
| **Definition of done** | A `REQ-xxx` is done when its `US-xxx` acceptance criteria pass for every persona it names, on the support matrix (§4), with the accessibility check passing, the visual diff reviewed, and an evidence link recorded |
| **Delivery unit** | Continuous delivery in waves, not a single cutover. Waves are ordered by the Phase 3 feature index (§3.2.4) and the Phase 5 verification gate is per-feature |
| **Explicit non-goals** | The guardrail list above, plus §1's out-of-scope table |
| **Commercial constraints** (what must not ship broken) | **Authentication** (sign-in / sign-up / OTP / reset must never lock a user out), **the learning surface** (a lesson must never fail to play), **the shop** (cart and checkout must never lose items), **official statements** (identity/mission/vision must never render a second, divergent copy) |
| **Cost model** | **Not approved** — no numeric targets exist for infrastructure, media delivery, or transaction costs. Recorded → `INT-017` |

Every `FEAT-xxx` references this baseline. Changes only via Decision Intake.

---

## 8. Change-control note

New requests and dependency substitutions are diverted to the backlog/decision log via
**Decision Intake & Routing** (`intake/INTAKE-LOG.md`). The mechanics:

- The default destination is the **backlog**; a "yes" must state what slips.
- Every request is logged as one line:
  `INT-xxx | date | requester | type (A–G) | destination | approver | rationale | cost`
- The **only** change-control mechanisms that exist today are (a) this log and (b) the
  agent git read-only policy (`.kilo/rules/git-readonly.md`). There is no CI gate, no
  branch policy, and no PR template — recorded → `INT-024`.
- **Freeze gate:** after the Phase 4 design proof is recorded, only forced changes may
  enter.

---

## 9. Requirement catalogue (`REQ-xxx`)

**Source** values: `idea` (from the academy's stated intent or the PDF), `constraint`
(forced by the platform/tooling), `stakeholder decision` (recorded in `intake/`),
`as-built` (documents what the implementation does).
**Priority:** P0 must-ship · P1 should-ship · P2 nice-to-have.
**Status:** `Approved` = implemented in the frontend and verifiable in this repo ·
`Planned` = specified by this plan, **not yet built** (every backend requirement, and the
four frontend requirements the backend unlocks) · `Deferred` = needs a product decision
before it can be specified.
**Layer:** `FE` = lives in the browser today · `BE` = must exist on the server.
Every requirement in FEAT-01…FEAT-10 as originally catalogued is `FE`. The backend
additions are catalogued under **FEAT-11** (`BE`), and four frontend requirements are
re-marked `Planned (BE)` below because the browser alone cannot satisfy them.

### FEAT-01 — Landing & marketing surfaces

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-001 | The landing page states the academy's identity, mission and vision from the single-source module | as-built | P0 | P1, P2 | US-P1-001 | Approved |
| REQ-002 | The landing page publishes the academy's five official statistics from the profile document | as-built | P1 | P1, P2 | US-P1-002 | Approved |
| REQ-003 | The landing page publishes the academy's seven official goals | as-built | P1 | P1, P2 | US-P1-003 | Approved |
| REQ-004 | The header offers navigation to the shop and to the programme catalogue, and marks the active section | as-built | P0 | P1, P2 | US-X-001 | Approved |
| REQ-005 | The header's auth call to action reflects the session state, and offers registration only to a guest | as-built | P0 | P1, P2 | US-P1-004, US-P2-005 | Approved |
| REQ-006 | The landing page rotates hero content and publishes recently-added programmes | as-built | P1 | P1, P2 | US-P1-005 | Approved |
| REQ-007 | A mobile bottom navigation gives access to the landing sections | as-built | P1 | P1, P2 | US-X-002 | Approved |
| REQ-008 | The hero renders a WebGL gradient background | as-built | P2 | P1, P2 | US-X-003 | Approved |

### FEAT-02 — Programme catalogue & detail

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-009 | `/all-programs` lists every programme with status filter, free-text search and sort | as-built | P0 | P1, P2 | US-P1-006, US-P1-007 | Approved |
| REQ-010 | A programme card shows title, description, instructor, student count, rating, duration and artwork | as-built | P0 | P1, P2 | US-P1-007 | Approved |
| REQ-011 | A programme detail page shows the programme brief and its structured info sections | as-built | P0 | P1, P2 | US-P1-008 | Approved |
| REQ-012 | Programme pages publish per-programme title and description metadata | as-built | P1 | P1, P2 | US-X-004 | Approved |
| REQ-013 | An unknown programme slug renders the branded programme 404 | as-built | P0 | P1, P2 | US-P1-009 | Approved |

### FEAT-03 — Course watch & video learning

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-014 | A course watch page plays the lesson's video from its MP4, HLS or YouTube source | as-built | P0 | P1, P2 | US-P1-010, US-P2-001 | Approved |
| REQ-015 | The watch page lists the course's lessons with title, duration, thumbnail and watch progress | as-built | P0 | P1, P2 | US-P1-011 | Approved |
| REQ-016 | The watch position of a lesson is persisted in the browser and restored on return | as-built | P0 | P1, P2 | US-P2-002 | Approved |
| REQ-017 | Every lesson in the catalogue is playable; the playlist shows no lock state | as-built + `DEC-008` | P0 | P1, P2 | US-P1-012 | Approved |
| REQ-018 | A lesson thumbnail is captured once and cached for reuse | as-built | P2 | P1, P2 | US-X-006 | Approved |
| REQ-019 | Course watch pages publish per-course title and description metadata | as-built | P1 | P1, P2 | US-X-005 | Approved |
| REQ-020 | The lesson list renders only the items near the viewport | as-built | P2 | P1, P2 | US-X-007 | Approved |

### FEAT-04 — Authentication

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-021 | A visitor can register with first name, last name, e-mail, phone, optional Telegram handle and a password | as-built | P0 | P1 | US-P1-013 | Approved |
| REQ-022 | Registration rejects a password that fails the strength rule, and reports the failure on the password field | as-built | P0 | P1 | US-P1-014 | Approved |
| REQ-023 | Registration rejects an e-mail that already exists | as-built | P0 | P1 | US-P1-015 | Approved |
| REQ-024 | The phone number is validated against the selected country's length and mobile pattern | as-built | P0 | P1 | US-P1-016 | Approved |
| REQ-025 | A visitor signs in with e-mail and password | as-built | P0 | P1 | US-P1-017 | Approved |
| REQ-026 | Invalid credentials produce a form-level error, never a field-level one | as-built | P0 | P1 | US-P1-018 | Approved |
| REQ-027 | A visitor verifies a one-time code | as-built | P0 | P1 | US-P1-019 | Approved |
| REQ-028 | A visitor resets a forgotten password through e-mail and a one-time code | as-built | P0 | P1 | US-P1-020 | Approved |
| REQ-029 | The password strength meter reports five levels and its requirements | as-built | P1 | P1 | US-P1-021 | Approved |
| REQ-030 | A successful sign-in persists the session in the browser and the UI reflects it | as-built | P0 | P2 | US-P2-003 | Approved |
| REQ-031 | The session state is readable by any surface through one contract | as-built | P0 | P2 | US-P2-004 | Approved |
| REQ-032 | A user can end their session | stakeholder decision | P0 | P2 | US-P2-015 | **Planned (BE)** — no sign-out exists yet; it must destroy the server session and clear the cookie → `INT-010` |
| REQ-033 | The auth surface is operable by keyboard and screen reader | as-built | P0 | P1, P2 | US-X-008 | Approved |

### FEAT-05 — Student profile

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-034 | `/profile` shows the student's identity card and four quick statistics | as-built | P0 | P2 | US-P2-006 | Approved |
| REQ-035 | `/profile` shows the current course with progress, attendance and the next milestone | as-built | P0 | P2 | US-P2-007 | Approved |
| REQ-036 | `/profile` lists the courses the student has started and the courses they have finished, each with progress | as-built + `DEC-008` | P0 | P2 | US-P2-008 | Approved |
| REQ-037 | `/profile` shows certificates with preview and download | as-built | P1 | P2 | US-P2-009 | Approved |
| REQ-038 | `/profile` shows a course wishlist whose items can be removed, and a removal is rolled back if persistence fails | as-built | P0 | P2 | US-P2-010 | Approved |
| REQ-039 | `/profile` shows the order history | as-built | P1 | P2 | US-P2-011 | Approved |
| REQ-040 | `/profile` has five tabs, addressable by `?tab=`, with correct tab/panel ARIA wiring | as-built | P0 | P2 | US-P2-012 | Approved |
| REQ-041 | `/profile` shows loading, error and retry states for its data | as-built | P0 | P2 | US-P2-012 | Approved |
| REQ-042 | The profile's data is bound to the signed-in user | stakeholder decision | P0 | P2 | US-P2-017, US-P2-018 | **Planned (BE)** — a fixed mock student is rendered to everyone; the dashboard must read the session's own record → `INT-006` |

### FEAT-06 — E-shop

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-043 | `/shop` lists every product with category, price, rating and discount filters and a sort | as-built | P0 | P1, P2 | US-P1-022 | Approved |
| REQ-044 | A product page shows the product's images, description, features, rating and reviews | as-built | P0 | P1, P2 | US-P1-023 | Approved |
| REQ-045 | A visitor adds, removes, re-quantities and clears cart items, and the cart survives a reload | as-built | P0 | P1, P2 | US-X-009 | Approved |
| REQ-046 | A visitor adds and removes products from a wishlist that survives a reload | as-built | P1 | P1, P2 | US-P1-024 | Approved |
| REQ-047 | Checkout collects the delivery name, phone, optional Telegram handle, city, address and notes | as-built | P0 | P1, P2 | US-P2-013 | Approved |
| REQ-048 | Placing an order shows a confirmation with an order number | as-built | P0 | P1, P2 | US-P2-014 | Approved |
| REQ-049 | Order history lists orders with status, total and a tracking view | as-built | P0 | P1, P2 | US-X-010 | Approved |
| REQ-050 | Shipping is free above the threshold and costs a fixed fee below it | as-built | P1 | P1, P2 | US-X-010 | Approved |
| REQ-051 | A product page shows related products and the average rating | as-built | P2 | P1, P2 | US-X-011 | Approved |
| REQ-052 | A placed order survives a reload | stakeholder decision | P0 | P1, P2 | US-P2-019 | **Planned (BE)** — orders live in component state only; they must be persisted → `INT-007` |

### FEAT-07 — Contact & enquiry

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-053 | `/contact-us` publishes the academy's contact channels, working hours, address, map and social links | as-built | P0 | P1, P2 | US-P1-025 | Approved |
| REQ-054 | An enquiry validates name, e-mail, optional phone, subject and message before it is handed to the mail client | as-built | P0 | P1 | US-P1-026 | Approved |
| REQ-055 | A filled honeypot makes the enquiry succeed silently without handing anything to the mail client | as-built | P1 | P1 | US-P1-027 | Approved |
| REQ-056 | The contact page publishes the فتيات غراس community channels | as-built | P2 | P1, P2 | US-X-012 | Approved |
| REQ-057 | An enquiry is delivered to the academy's inbox and acknowledged to the sender | stakeholder decision | P0 | P1 | US-P1-033 | **Planned (BE)** — `mailto:` hands the message to the visitor's own client; nothing is stored or sent by the site → `INT-005` |

### FEAT-08 — Institutional & legal content

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-058 | `/about-us` tells the academy's founding story and publishes the seven official goals | as-built | P0 | P1, P2 | US-P1-028 | Approved |
| REQ-059 | `/privacy-policy` publishes the privacy policy with a navigable table of contents | as-built | P0 | P1, P2 | US-P1-029 | Approved |
| REQ-060 | `/supervisor` publishes the general supervisor's biography from the single-source module | as-built | P0 | P1, P2 | US-P1-030 | Approved |
| REQ-061 | The academy's official identity, mission, vision and supervisor strings exist in exactly one module | as-built | P0 | P1, P2 | US-X-013 | Approved |

### FEAT-09 — Theming & design system

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-062 | The light/dark theme is applied before first paint and persisted across reloads | as-built | P0 | P1, P2 | US-X-013 | Approved |
| REQ-063 | The female/male palette is applied before first paint and persisted across reloads | as-built | P0 | P1, P2 | US-X-013 | Approved |
| REQ-064 | Text sizes come only from the generated M3 type roles; arbitrary sizes are rejected by lint | constraint | P0 | P1, P2 | US-X-013 | Approved |
| REQ-065 | Colour, elevation and spacing come from design tokens, never from literals in components | constraint | P0 | P1, P2 | US-X-013 | Approved |
| REQ-066 | The generated type scale can be regenerated and diff-checked against the committed file | — | P0 | P1, P2 | — | **Deferred** — `verify:typescale` fails and `gen:typescale` would destroy the `@utility` layer → `INT-015` |

### FEAT-10 — Content pipeline

| ID | Statement | Source | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-067 | The academy's official social channels exist in exactly one module | as-built | P0 | P1, P2 | US-X-012 | Approved |
| REQ-068 | The programme, course and lesson catalogue is served from in-repository data modules | as-built | P0 | P1, P2 | US-P1-006 | Approved |
| REQ-069 | All content data is reachable from a rendered surface | — | P1 | P1, P2 | — | **Deferred** — 9 landing components and 3 data modules are never mounted → `INT-022` |

### FEAT-11 — Platform, security & data (the backend — all `BE`, all `Planned`)

> **Ownership.** This section catalogues **all 18 backend requirements** together, because
> they are one coherent platform. But only **7 of them** are owned by this unit
> (`REQ-079`, `080`, `083`…`087`); the other **11** belong to the unit that owns the
> capability, and their requirement files live there:
>
> | Requirement | Owned by | Requirement file |
> |---|---|---|
> | `REQ-070`…`073` (session, hashing, OTP delivery, rate limiting) | `FEAT-04` Authentication | `requirements/FEAT-04-authentication/REQUIREMENTS.md` |
> | `REQ-076` (account-scoped progress) | `FEAT-03` Learning | `requirements/FEAT-03-learning/REQUIREMENTS.md` |
> | `REQ-075`, `REQ-078`, `REQ-081` (order store, payment, cart merge) | `FEAT-06` E-shop | `requirements/FEAT-06-eshop/REQUIREMENTS.md` |
> | `REQ-077` (enquiry delivery) | `FEAT-07` Contact | `requirements/FEAT-07-contact/REQUIREMENTS.md` |
> | `REQ-082` (account export and deletion) | `FEAT-05` Profile | `requirements/FEAT-05-profile/REQUIREMENTS.md` |
>
> §2.2's allocation table is authoritative for file placement.

This feature does not exist in the repository today. It is the server layer the
frontend requirements depend on: one deployable Next.js application with route handlers
and server actions, a hosted Postgres database, an e-mail provider, and — if `INT-004`
lands — a payment provider. The approach and its three alternatives are evaluated in
Phase 3 §3.1.6 (`DEC-007`).

| ID | Statement | Serves | Pri | Personas | Stories | Status |
|---|---|---|---|---|---|---|
| REQ-070 | A session is created **server-side** on sign-in and carried in an `httpOnly`, `Secure`, `SameSite` cookie that client JavaScript cannot read | FEAT-01, FEAT-04, FEAT-05 | P0 | P1, P2 | US-X-015 | **Planned** |
| REQ-071 | Passwords are stored only as salted hashes (argon2id or bcrypt); plaintext or reversible storage is prohibited | FEAT-04 | P0 | P1, P2 | US-X-018 | **Planned** |
| REQ-072 | The one-time code is generated server-side, **delivered to the user's e-mail**, expires after a fixed window, and is single-use | FEAT-04 | P0 | P1 | US-P1-019 | **Planned** |
| REQ-073 | Registration, sign-in, OTP verification and password-reset attempts are rate-limited server-side per account and per IP | FEAT-04 | P0 | P1, P2 | US-X-016 | **Planned** |
| REQ-075 | A placed order is persisted in the database with its items, totals, delivery details and status history | FEAT-06 | P0 | P1, P2 | US-P2-019 | **Planned** |
| REQ-076 | Watch progress is stored **server-side against the account** and restored on any device the student signs in from | FEAT-03, FEAT-05 | P0 | P2 | US-P2-016 | **Planned** |
| REQ-077 | An enquiry is stored, delivered to the academy's inbox, and acknowledged to the sender by e-mail | FEAT-07 | P0 | P1 | US-P1-033 | **Planned** |
| REQ-078 | The order total is captured through a payment provider, and the order is confirmed only on a verified payment — provider undecided (`INT-004`) | FEAT-06 | P1 | P1, P2 | US-P1-032 | **Planned** |
| REQ-079 | Security headers (CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`) are applied to every response via middleware | FEAT-01…FEAT-10 | P0 | P1, P2 | US-X-019 | **Planned** |
| REQ-080 | Secrets are supplied by environment configuration that is never committed; `.gitignore` gains an `.env*` rule and the tracked key is rotated | FEAT-04, FEAT-07 | P0 | — (operator) | US-O-002 | **Planned** |
| REQ-081 | An anonymous visitor's cart and wishlist are **merged into their account** on sign-in, then keyed by account, not by browser | FEAT-06 | P1 | P1, P2 | US-X-014 | **Planned** |
| REQ-082 | A user can export their personal data and delete their account, which removes or anonymises their record | FEAT-05 | P1 | P2 | US-P2-020 | **Planned** |
| REQ-083 | Every state-changing request is protected against CSRF | FEAT-04, FEAT-06, FEAT-07 | P0 | P1, P2 | US-X-019 | **Planned** |
| REQ-084 | Every request is validated and authorised **on the server**; client-side validation remains a convenience, never the gate | FEAT-01…FEAT-10 | P0 | P1, P2 | US-X-017 | **Planned** |
| REQ-085 | The database has scheduled backups and a documented, tested restore procedure | FEAT-11 | P1 | — (operator) | US-O-003 | **Planned** |
| REQ-086 | Server errors are captured by an error-monitoring service with alerting; the route-level boundary (`error.tsx`) renders a designed fallback | FEAT-01…FEAT-10 | P1 | P1, P2 | US-O-004 | **Planned** |
| REQ-087 | An **operator** can view placed orders and advance a status (`pending → processing → shipped → delivered`), and the buyer sees the current status | FEAT-06 | P1 | — (operator) | US-O-001 | **Planned** |

### Glossary

| Term | Definition |
|---|---|
| الأكاديمية / الأكاديميَّة | The academy. The formal designation is `أكاديميَّة غراس العلم لدراسة العلوم الشَّرعيَّة` (`src/lib/academy.ts:15`) |
|Program / برنامج | A body of study offered by the academy. 11 exist; each has a slug, status, artwork and detail sections |
| Status — `enrollable` | The programme accepts enrolment and issues a certificate/ijaza |
| Status — `followable` | The programme can be followed or watched without formal enrolment |
| Status — `upcoming` | The programme is announced but not yet open |
| Course / مساق | A teachable unit inside a programme. 25 exist |
| Lesson / محاضرة | A single video lecture inside a course. 51 exist |
| Locked lesson | **Retired by `DEC-008`.** `LessonStatus` and the `status: 'locked'` flag are removed; every lesson in the catalogue is playable |
| `ijaza` / إجازة | A traditional authorisation to transmit a text; the academy's headline credential |
| `milestone` | The next unit a learner must reach in the current course (a lesson count, a module, or a quiz) |
| `gheras` / غراس | The academy's founding metaphor — planting knowledge; from the PDF, p.3 |
| Gender mode | The second theming axis: `.male` swaps the pink accent palette for the original green one. Distinct from the light/dark axis |
| Watch position | The last playback offset of a lesson, persisted per lesson id in the browser |
| `authOptions` | The 44-country table driving phone length and mobile-pattern validation |
| `MockVariant` | One of six profile data shapes used to demonstrate empty, missing and error states |
| Honeypot | A hidden field the enquiry form uses to reject bots |
| `FEAT` / `SPEC` / `REQ` / `US` / `INT` / `DEC` | The traceability identifiers defined in the ID conventions table |

---

## 10. Access model

**Every one of the 21 entry points is public.** Nothing is gated by session, role, or
purchase — and, by decision (`DEC-008`), **nothing will be**. §10.1 records the rule;
§10.2 is the honest as-built map.

### 10.1 The access model (`DEC-008` — there is no entitlement)

**Every lesson is playable by every visitor.** The lock concept is **retired**.

| Rule | Detail |
|---|---|
| **Who may watch what** | Everyone watches everything. There is no entitlement, no enrolment, and no gate |
| **What happens to `status: 'locked'`** | The 8 lessons that carry it become playable; `LessonStatus` is retired from the type |
| **What happens to the lock UI** | The lock icon, the `مقفلة` label, the tooltip and the `aria-disabled` treatment are **removed** from the playlist |
| **What happens to the server check** | `REQ-074` is **void** — there is no server-side stream check, no signed stream ticket and no `enrollments` table |
| **Why the academy's `enrollable` / `followable` split still matters** | It is a **content** distinction — the programme page says whether enrolment leads to a certificate — not an access rule. The content carries it; a second mechanism enforcing it only duplicated the truth |
| **What remains gated** | Nothing. The only access decision left in the product is **authentication** (`FEAT-04`) and **the operator surface** (`FEAT-11`) |

**Consequence for the plan:** the backend loses one requirement (`REQ-074`), one story
(`US-P1-031`), one table (`enrollments`) and one platform service
(`EntitlementService`). The **profile** loses the "enrolled courses" list as an
*entitlement* list — it becomes a **progress** list derived from `lesson_progress`
(`REQ-036` is re-scoped accordingly).

### 10.2 The as-built map (frontend only)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Landing, about, contact, privacy, supervisor | Full | Full | Public |
| 2 | Programme catalogue and detail | Full | Full | Public |
| 3 | Course watch — any lesson | Full | Full | Public — the lock concept is retired (`DEC-008`) |
| 4 | Course watch — a lesson that was `locked` in the data | **Playable** | **Playable** | **Public** — the `locked` status and its lock treatment are removed |
| 5 | Shop catalogue, product detail, cart, checkout | Full | Full | Public — **no account required to order** |
| 6 | Order history | Full (via `/profile?tab=orders`) | Full | Public — `/profile` has **no session guard** |
| 7 | Student profile tabs | Full (fixed mock student) | Full (fixed mock student) | Public — **not bound to the session** (`INT-006`) |
| 8 | Sign-in / sign-up / OTP / reset | Full | n/a | Public; the signed-in user is redirected away by the CTA only |
| 9 | Watch progress | Full, per browser | Full, per browser | Public — per-browser `localStorage`, no cross-device continuity (`INT-008`) |
| 10 | Wishlist (products / courses) | Full, per browser | Full, per browser | Public — two different stores, same word (`INT-022`) |
| 11 | Payment | **Not available** — no payment step exists | Not available | `none` by design (`INT-004`) |
| 12 | Entitlement to a specific course or programme | **Not available, and not planned** — `DEC-008` removed the concept | Not available | `none` — by decision |
| 13 | Session persistence across devices | **Not available** | Not available | `none` (`INT-008`) |
| 14 | Account data export or deletion | **Not available** | Not available | `none` (`INT-011`) |
| 15 | Enquiry acknowledgement to the sender | **Not available** — `mailto:` only | Not available | `none` (`INT-005`) |

**Sequencing / unlocking rules.** **None — by decision** (`DEC-008`). The `status` field
and the `locked` value are removed from `programs/data/lessons.ts`; the 8 lessons that
carried it become playable. The academy's `enrollable` / `followable` distinction lives
in the **programme content** (`Program.status`), which is a statement about certificates,
not about access.

**Progress and history.** Watch position per lesson (`gheras:watch:<lessonId>`), throttled
to 1500 ms. There is no completion history — the "completed courses" list on the profile
is fixed mock data, and `REQ-076` makes it derivable from the account's progress.

**Saved items.** Two distinct concepts share the word *wishlist*: shop product ids in
`gheras_wishlist`, and course items in `mock.profile.v1`. They are unrelated.

**Session persistence.** `mock.session.v1` holds `{ email, userId, firstname, lastname }`
as plaintext JSON. It survives reloads in one browser; it never leaves the browser; it
is readable by any script on the origin.

---

## 11. Non-functional requirements

### 11.1 Accessibility

**Target standard: WCAG 2.1 AA.** Not declared anywhere in the repository today — this
is the plan's first recorded target and it is `Needs confirmation` → `INT-018`.

| # | Requirement | Current state | Evidence |
|---|---|---|---|
| NFR-A1 | Every interactive element has an accessible name | ✅ Icon-only `Button` requires `aria-label` and **warns in the console** without it; the warning is asserted in a test | `src/components/Button/Button.tsx`, `tests/unit/Button.test.tsx:183-196` |
| NFR-A2 | Automated accessibility scanning is a **gate**, not decoration | ⚠️ **Partial.** One `axe-core` pass exists — on the `Button` component matrix, with the `region` rule disabled. `@axe-core/playwright` is installed and **never imported**. No page is scanned | `tests/unit/Button.test.tsx:282-303`, `package.json:36` |
| NFR-A3 | Manual checks cover focus order, keyboard traps, reduced motion and screen-reader announcement of dynamic content | ⚠️ **Partial.** Focus-visible rings, `aria-disabled`, `role="tabpanel"`/`aria-labelledby`, `role="alert"`, `role="status"`/`aria-live="polite"` and reduced-motion handling are all implemented. **No manual audit is recorded** | `src/features/profile/pages/ProfilePage.tsx:139-222`, `src/features/contact/components/ContactForm.tsx:106-164`, `src/app/globals.css` |
| NFR-A4 | Keyboard operability of custom popups | ✅ `CountrySelect` supports Arrow / Enter / Space / Escape / Tab; the OTP input auto-advances and accepts paste | `src/features/auth/components/CountrySelect.tsx`, `src/features/auth/components/OtpInput.tsx` |
| NFR-A5 | Contrast | ✅ Token pairs are annotated WCAG-AA in `globals.css` comments; the brand text token `#176E96` on white is documented at 5.5:1 | `src/app/globals.css:31-32`, `src/components/Button/README.md:100-102` |
| NFR-A6 | Text is legible in Arabic | ✅ Letter-spacing is zeroed for `:lang(ar)`; `font-synthesis: none`; `text-wrap: balance` on headings; `max-inline-size: 65ch` on reading copy | `src/app/typescale.css`, `src/app/globals.css` |
| NFR-A7 | Every entry point is scanned in CI | ❌ **Missing** — there is no CI at all | no `.github/` |

### 11.2 Performance

**No numeric budget is codified today.** The practices below are what the implementation
actually does; the numbers are `Needs confirmation` → `INT-018`.

| # | Requirement | Current state | Evidence |
|---|---|---|---|
| NFR-P1 | Route entries stay thin; data is resolved before render where possible | ✅ Three dynamic routes use `generateStaticParams` over local modules, so they pre-render; the root layout deliberately avoids `cookies()` so every route can render statically | `src/app/layout.tsx:12-15`, `src/app/programs/[programSlug]/page.tsx:9` |
| NFR-P2 | Images are served through `next/image` | ✅ All programme artwork and the logo are imported as modules and rendered with `next/image` | `src/features/programs/data/programs.ts:2-12`, `src/features/landing/components/NavBar.tsx:144` |
| NFR-P3 | Heavy effects stay on the landing surface | ✅ `ogl` (WebGL) and `gsap` are used only inside `landing`; `vidstack` only inside `programs` | `src/features/landing/components/GradientWaves/GradientWaves.tsx`, `src/features/landing/components/AccordionGallery.tsx`, `src/features/programs/components/VideoPlayer.tsx` |
| NFR-P4 | Expensive lists are windowed | ✅ The lesson playlist mounts only the items near the viewport and preserves the scroll offset across its orientation flip | `src/features/programs/components/PlaylistPanel.tsx:76-155` |
| NFR-P5 | Thumbnails are fetched once and cached | ✅ In-memory `Map` + Cache API bucket `gheras:thumbs:v1`; React Query `staleTime: Infinity` for the query | `src/features/programs/lib/thumbnails.ts`, `src/features/programs/components/ThumbnailProvider.tsx` |
| NFR-P6 | Slow surfaces show a skeleton | ✅ `AllProgramsLoadingSkeleton`, `WatchPageSkeleton`, `ProfileSkeleton`, `CourseCardSkeleton`, `ProgramCardSkeleton`, `SkeletonGrid` | `src/app/all-programs/page.tsx:10-26` and others |
| NFR-P7 | Numeric performance budgets are measured on built artefacts | ❌ **Missing** — no budget, no measurement | — |

### 11.3 Discoverability & content

| # | Requirement | Current state | Evidence |
|---|---|---|---|
| NFR-D1 | Every public entry point has unique metadata | ⚠️ **11 of 21** — 9 static `metadata` exports (8 route-level + root layout) and 3 `generateMetadata`. The 10 remaining addresses have none | `src/app/**/page.tsx` |
| NFR-D2 | A canonical address per entry point | ❌ **Missing** — no `alternates.canonical`, no `metadataBase` | `src/app/layout.tsx:7-10` |
| NFR-D3 | The platform's discovery artefacts are generated | ❌ **Missing** — no `sitemap.ts`, no `robots.ts`, no `manifest.ts`, no JSON-LD, no OG/Twitter tags | `src/app/` tree |
| NFR-D4 | Crawler rules | ⚠️ Two routes opt in explicitly (`robots: { index: true, follow: true }`); the rest fall back to the default | `src/app/contact-us/page.tsx`, `src/app/privacy-policy/page.tsx` |
| NFR-D5 | Link-preview defaults | ❌ **Missing** — no OG image, no `twitter` card | — |
| NFR-D6 | Official statements have exactly one home | ✅ `src/lib/academy.ts` and `src/lib/academySocial.ts`, each stating the rule in its header comment | `src/lib/academy.ts:1-10` |
| NFR-D7 | No duplicated copy of an official statement | ⚠️ The official URLs are single-sourced, but `SOCIAL_LINKS` is **exported twice under one name** with two different shapes and two different memberships (5 channels in the footer, 4 on the contact page — `x` is dropped) | `src/features/landing/data/footer.ts:12`, `src/features/contact/data/contact.ts:82` |
| NFR-D8 | User-facing strings are externalised | ❌ **Partial.** `profile/labels.ts` and `programs/labels.ts` centralise their copy; landing, contact, auth and eshop inline theirs | `src/features/profile/labels.ts`, `src/features/landing/components/NavBar.tsx:299-305` |

### 11.4 Release blockers

Broken registration, sign-in, OTP, password reset, or session handling · a lesson that
fails to play · a cart that loses items · an official statement rendering a second,
divergent copy · any accessibility non-conformance on a core journey · any data loss.

### 11.5 Security & privacy

**Personal data stored by this product, and where:**

| Field | Surface | Where it lives | Notes |
|---|---|---|---|
| `firstname`, `lastname`, `email`, `phone`, `telegramName` | registration | `localStorage` `mock.users.v1` | Never transmitted |
| `password` | registration / sign-in | `localStorage` `mock.users.v1` | **Stored in cleartext** — `INT-011` |
| `username` (derived), `id`, `registrationDate` | registration | `localStorage` `mock.users.v1` | Derived from name + random suffix |
| `email`, `userId`, `firstname`, `lastname` | session | `localStorage` `mock.session.v1` | Readable by any script on the origin |
| `dateOfBirth`, `gender`, `nationality`, `residence`, `education`, `participated`, `participatedDetails`, `howKnew`, `howKnewOther` | profile | `profile/data/mockProfile.ts` (static) + `localStorage` `mock.profile.v1` | The profile edit modal does not persist its edits |
| `fullName`, `email`, `phone`, `subject`, `message` | enquiry | **Nowhere** — handed to the visitor's own mail client | Not stored, not transmitted, not acknowledged |

**Never permitted — and the current state of each:**

| # | Rule | State |
|---|---|---|
| S1 | No plaintext secrets in the repository or the client bundle | ⚠️ No secret in `src/`, but the demo credential list **is** shipped in the client bundle (deliberately, in a `<details>` disclosure) and `STITCH_API_KEY` sits in tracked `.kilocode/mcp.json` → `INT-011` |
| S2 | No insecure token storage | 🔴 As built: the session is a plaintext `localStorage` blob → `INT-005`. **Planned (BE):** httpOnly cookie session — `REQ-070` |
| S3 | No plaintext password storage | 🔴 As built: `mock.users.v1` holds cleartext passwords → `INT-011`. **Planned (BE):** salted hashes — `REQ-071` |
| S4 | Rate limiting on sign-in / verification / public forms | 🔴 Not applicable as built (no server). **Planned (BE):** server-side limits — `REQ-073` |
| S5 | CSRF protection on state-changing operations | ❌ Not applicable as built (no server) |
| S6 | Security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy) | 🔴 **Missing** — `next.config.ts` sets only `images.remotePatterns`. **Planned (BE):** middleware headers — `REQ-079` |
| S7 | No unvalidated file uploads | ✅ No upload surface exists |
| S8 | No injection / XSS | ✅ React escapes by default; no `dangerouslySetInnerHTML` anywhere |
| S9 | Dependencies free of unresolved advisories | ✅ All installed licences are permissive; no advisory record exists → `INT-019` |
| S10 | Account deletion / export path | 🔴 **Missing** → `INT-011`. **Planned (BE):** export + delete/anonymise — `REQ-082` |
| S11 | Consent gate before first submission | ❌ **Missing** — the enquiry form has a honeypot but no consent checkbox, and the privacy policy is not linked from it → `INT-012` |

### 11.6 Content governance

Official statements — identity, mission, vision, the supervisor's biography, the official
statistics, the seven goals, and the social channels — live **only** in `src/lib/academy.ts`
and `src/lib/academySocial.ts`. The rule is written into each module's header comment
and is honoured today. The content owner approves any change; the change is recorded in
`intake/INTAKE-LOG.md` under type G.

Copy rules in force: terminology consistency across the Arabic strings; Arabic-Indic
numerals are preserved where the PDF prints them (`١٤١١هـ — ١٩٩١م`,
`src/lib/academy.ts:32`) and Western numerals where it prints them; no mixed-direction
artefacts (Arabic letter-spacing is zeroed, `src/app/typescale.css`).

Catalogue and structured content source of truth: in-repository data files, fixed per
feature, referenced by everything else.

---

## 12. Traceability rules

`REQ-xxx` → ≥1 `US-xxx` → ≥1 `FEAT-xxx` → ≥1 `SPEC-xxx` → ≥1 test.

**No orphans in either direction.** Every requirement has at least one planned story (or
an explicit deferral, with an `INT-xxx`); every story traces back to a requirement.

**Where a requirement has no test, it must say so.** The repository contains **2 unit test
files** (`Button`, `ButtonLink`) and **1 visual spec** (`/dev/buttons`). Only `REQ-064`
and `REQ-065` are exercised by them, and only partially. **61 of the 63 `Approved`
requirements have no automated test at all.** The full matrix, with the manual-check
requirements marked, is in `phase-5/VERIFICATION-REPORT.md` §2.

---

## Exit criteria

| Criterion | State |
|---|---|
| Every requirement is ID'd, prioritised, and either planned or explicitly deferred | ✅ **86 requirements** — 63 `Approved` (frontend, as built), 21 `Planned` (the backend and the four frontend requirements it unlocks), 2 `Deferred`, every deferral linked to an `INT-xxx`. `REQ-074` was voided by `DEC-008` |
| Personas and the access model are defined | ✅ **3 personas** (visitor, student, operator) and a **decided** access model — there is no entitlement (`DEC-008`) |
| The support matrix and non-functional targets are approved | ❌ **Not approved** — §4 is as-built evidence; the fixed matrix and the numeric targets are `INT-018` |
| Integration path classification is 100 % complete with no unresolved `none` on a business-critical integration | ✅ **Complete and resolved** — every previously escalated `none` now has a `Planned (BE)` requirement (`REQ-070`…`REQ-087`); only the **providers** remain open (`INT-003`, `INT-004`, `INT-005`, `INT-009`) |
| The scope baseline is signed | ⚠️ Recorded, unsigned; roles unresolved → `INT-016`, cost model → `INT-017` |

**Phase 1 is complete as a specification covering frontend and backend.** What remains
open is deliberately product-level: the payment scope (`INT-004`), the providers
(`INT-003`, `INT-005`), the support matrix (`INT-018`), and the operator surface
(`INT-029`).

---

## Open questions carried forward

All 28 are logged with a destination in `intake/INTAKE-LOG.md`. The five that change
Phase 1's own conclusions:

| INT | Question | Blocks |
|---|---|---|
| `INT-004` | Is payment in scope (and with which provider)? | §6, §10 row 11, `REQ-078` |
| `INT-005` | Choose the remaining providers — database host, e-mail provider, session lifetime (the approach is **decided**: `DEC-007`) | §6, §10, §11.5, `REQ-070`…`REQ-077` |
| `INT-018` | Fix the support matrix and the numeric performance/a11y targets | §4, §11.1, §11.2 |
| `INT-022` | Delete the 9 unreachable components and 3 data modules, or mount them? | §2.4, §9 (`REQ-069`) |
| `INT-029` | Scope the operator surface (`/admin`) | §3 persona 3, `REQ-087` |
