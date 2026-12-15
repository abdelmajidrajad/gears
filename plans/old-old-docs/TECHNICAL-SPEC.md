# Phase 3 — Specification (the HOW): technical + UI/UX

**Project:** أكاديمية غراس العلم (Gheras Academy) — `gears-new-front-website`
**Upstream:** `phase-1/REQUIREMENTS.md`, `phase-2/USER-STORIES.md`
**Authority:** this document specifies the implementation **as it is built**. Where the
implementation diverges from the template's target architecture, the divergence is
recorded with the file that proves it, and the gap is carried to `intake/INTAKE-LOG.md`.
No section below invents code.

**Goal.** Turn the approved requirements and stories into **buildable specifications**:
*how each feature is constructed* (technical) and *how each feature looks and behaves*
(UI/UX). A feature is ready to build when both halves exist and agree.

**Outputs — the targeted documents this phase produces:**

| Output | Path | Contents |
|---|---|---|
| **The phase specification** | `plans/phase-3/TECHNICAL-SPEC.md` (this file) | the mandated stack, the architecture, the technical specification per feature (§3.3), the **UI/UX design specification** (§3.4), the **database design** (§3.5), the exit criteria |
| **Per-unit technical specification** | `plans/phase-N/SPEC-<unit>.md` (11 files, beside this phase document) | data and domain model, state model, server contracts, integration contracts, copy sources, gaps |
| **Per-unit UI/UX design specification** | `plans/phase-N/DESIGN-<unit>.md` (11 files) | screens and layout, component map, the required logic as interaction, the four error places, persona behaviour, accessibility checklist, motion and theming, copy, edge cases |
| **The database design** | `plans/phase-3/DATABASE-DESIGN.md` | the schema, the per-requirement data-ownership map, the migration off `localStorage`, retention, and the security rules — derived from each requirement, its specification and its story |
| **The gaps it surfaces** | `plans/intake/INTAKE-LOG.md` | every missing capability, unenforced rule and undefined decision this phase finds |

**Downstream.** Phase 5 verifies against these documents — a requirement is only
conformant if its technical specification, its design specification and (where it
stores data) its database design are all satisfied. The intake log owns every gap they
record.

**Constraint — this plan changes no implementation.** Nothing in Phase 3 is a change
order. Every specification here describes what the product *is* (the frontend, as built)
or what it *would be* (the backend, specified but not built). **No line of `src/`,
`tests/`, `scripts/` or any config file is modified by this plan.** A `Planned (BE)`
requirement is a **specification of intended behaviour**, not an instruction to build
it. Turning any of them into code is a separate, explicitly authorised task.

---

## 3.1 Stack, dependencies & licensing

### 3.1.1 Mandated stack

Every row is a decision, not an observation. Versions are the **locked** versions in
`package-lock.json`; the manifest's range is shown separately.

| # | Capability | Decision | Manifest range | Locked | Licence | Status |
|---|---|---|---|---|---|---|
| 1 | Framework & navigation | **Next.js 16.3.3, App Router** | `16.3.3` (exact) | 16.3.3 | MIT | ✅ Active |
| 2 | Language | **TypeScript 5.9.3, `strict: true`** | `^5` | 5.9.3 | Apache-2.0 | ✅ Active |
| 3 | Styling | **Tailwind CSS v4.3.3, CSS-first** (`@theme` in `src/app/globals.css`; no `tailwind.config.ts`) | `^4.3.3` | 4.3.3 | MIT | ✅ Active |
| 4 | Server-state / data fetching | **TanStack Query 5.104.1, feature-local provider** | `^5.104.1` | 5.104.1 | MIT | ✅ Active — **not global**; only `features/programs` mounts a provider |
| 5 | Validation | **Zod 4.5.4** | ⚠️ **not declared** | 4.5.4 | MIT | ⚠️ Active but **undeclared** — it resolves only as a peer of the dead `aioli-design` (`package-lock.json:11563`) → `INT-016` |
| 6 | Unit / component testing | **Vitest 2.1.9 + Testing Library 16.3.3 + jest-dom 6.9.1 + user-event 14.6.7 + axe-core 4.13.0** | `^2.1.8` etc. | as listed | MIT | ✅ Active |
| 7 | E2E / visual / accessibility | **Playwright 1.64.0 (chromium only)** + `@axe-core/playwright` 4.13.0 (**installed, never imported**) | `^1.50.0`, `^4.13.0` | 1.64.0, 4.13.0 | Apache-2.0 | ⚠️ Active; the a11y tool is **not wired** → `INT-009` |
| 8 | Icons | **lucide-react 1.38.0** | `^1.33.0` | 1.38.0 | ISC | ✅ Active — brand icons are **not** in lucide, so the footer ships hand-inlined brand SVGs |
| 9 | Animation | **Three libraries, all mounted**: `motion` 13.5.1 (SlideBar, PlaylistPanel, WatchPage, Dock) · `gsap` 3.15.0 (AccordionGallery) · `ogl` 1.0.11 (GradientWaves) | `^13.5.1`, `^3.15.0`, `^1.0.11` | as listed | MIT | ⚠️ **Deviates from "one mandated animation technology"** → `DEC-003`, `INT-021` |
| 10 | Media playback | **@vidstack/react 1.15.6** | `^1.15.6` | 1.15.6 | MPL-2.0 | ✅ Active |
| — | Class-name merging | `clsx` 2.1.1 + `tailwind-merge` 2.6.1 | `^2.1.1`, `^2.6.0` | as listed | MIT | ✅ Active — **the `cn()` helper is duplicated** in `Button/buttonStyles.tsx` and `Input/inputStyles.tsx` → `INT-025` |
| — | Unused | `aioli-design` 0.7.0 — **zero imports in `src/`**; `vidstack` 1.15.6 — peer of `@vidstack/react`, no direct import | `^0.7.0`, `^1.15.6` | 0.7.0, 1.15.6 | MIT | ❌ **Dead** → `INT-016` |

### 3.1.1b The backend stack — `DEC-007` (a separate application)

These are **not** in this repository. They are the mandated stack of
`gears-academy-api` — the second application.

| # | Capability | Decision | Licence | Status |
|---|---|---|---|---|
| 11 | Backend framework | **Spring Boot 3.x on Java 21 LTS** | Apache-2.0 | ✅ Mandated — `DEC-007` |
| 12 | Web layer | Spring MVC (`@RestController`), OpenAPI via springdoc | Apache-2.0 | ✅ Mandated |
| 13 | Persistence | Spring Data JPA + Hibernate · PostgreSQL · Flyway | Apache-2.0 / PostgreSQL | ✅ Mandated |
| 14 | Security | Spring Security · BCrypt (or Argon2) · httpOnly cookie sessions · CSRF double-submit | Apache-2.0 | ✅ Mandated — `DEC-007`, `DEC-009` |
| 15 | Validation | Jakarta Bean Validation on the API; zod stays client-side | Apache-2.0 | ✅ Mandated |
| 16 | Backend testing | JUnit 5 · Spring Boot Test · Testcontainers (Postgres) · MockMvc | Apache-2.0 | ✅ Mandated |
| 17 | Build | Gradle | Apache-2.0 | ✅ Mandated — the exact patch versions are pinned when the API repository is created |

### 3.1.2 Compliance check — every entry

| Check | Result |
|---|---|
| Licence permits commercial use | ✅ 26/26 — MIT, ISC, Apache-2.0, MPL-2.0 only. No copyleft, no paid, no free-tier-limited dependency |
| Maintained / not abandoned | ✅ 26/26 — every package released within the last 12 months at the locked version |
| No known security advisory at the locked version | ⚠️ **No advisory record exists in the repo** → `INT-019` |
| Licence is compatible with the project's own licence | ⚠️ The project's own licence is not recorded → `INT-019` |
| No duplicate capability across dependencies | ❌ `cn()` is implemented twice; `useTheme`/`useThemeMode` are two stores over one key → `INT-025` |
| No dead dependency | ❌ `aioli-design` and `vidstack` are dead → `INT-016` |
| Version pinning in the manifest | ⚠️ Only `next` and `eslint-config-next` are pinned exactly; the other 24 use caret ranges. The lockfile pins every transitive version → `DEC-002` |
| Dependency additions go through intake | ❌ No mechanism → `INT-024` |

### 3.1.3 Platform configuration parity

The rule: **one place** decides each behaviour, and every surface inherits it.

| Behaviour | Where it is decided | Parity |
|---|---|---|
| Security headers and policies | — | ❌ **Not implemented.** `next.config.ts` sets only `images.remotePatterns`. No CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`, no `headers()`, no `middleware.ts` → `INT-011` |
| Crawler rules and sitemap | — | ❌ **Not implemented.** No `robots.ts`, no `sitemap.ts`. Two routes set `robots: { index: true, follow: true }` inline, the rest inherit the default → `INT-011` |
| Link-preview defaults | — | ❌ **Not implemented.** No `metadataBase`, no OG/Twitter tags, no OG image |
| Environment variables and secrets | `next.config.ts` (`NEXT_ALLOWED_DEV_ORIGINS`), `playwright.config.ts` (`CI`), `NODE_ENV` | ⚠️ **3 variables only.** No `.env*` file exists and **`.gitignore` has no `.env*` rule** → `INT-011` |
| Analytics / consent configuration | — | ❌ **Not implemented** → `INT-009` |
| Localisation / layout-direction root | `src/app/layout.tsx:17` — `<html lang="ar" dir="rtl">` | ✅ Single decision, inherited by every route. No i18n framework, no locale routing |
| Error / loading / empty states | per feature | ⚠️ **Not centralised.** 8 different status vocabularies (see §3.2.6) |
| Authentication / session behaviour | `auth/data/mockData.ts` + `auth/pages/LoginPage.tsx:139` | ✅ One writer (`mock.session.v1`), two readers (`useAuthState`, `useCurrentUser`) |
| Payment and access behaviour | — | ❌ Payment does not exist (`INT-004`); **access is public by decision** (`DEC-008`) |

### 3.1.4 Behavioural conformance requirements

Captured **once** so that every surface behaves identically.

| # | Requirement | Status |
|---|---|---|
| B1 | **Session semantics** — the session is `{ email, userId, firstname, lastname }` in `localStorage['mock.session.v1']`; written only by a successful sign-in; read through `useAuthState()` (coarse: guest/authenticated) and `useCurrentUser()` (fine: the user's fields); a same-tab write notifies every subscriber through `onStorageWrite` | ✅ Implemented — **except** `useTheme`-style duplication elsewhere and the absence of a destroy operation |
| B2 | **Access semantics** — there is no gate: every lesson is playable by every visitor | ✅ **Decided** (`DEC-008`) — no entitlement layer, no server-side stream check, no `enrollments` table |
| B3 | **Payment semantics** | ❌ **Not implemented** |
| B4 | **Analytics event names** | ❌ **Not implemented** — no SDK, no taxonomy |
| B5 | **Error-monitoring equivalence** | ❌ **Not implemented** — no SDK, no `error.tsx` boundary |
| B6 | **Data-service seam** — `eshop/services/eshopApi.ts` exposes `fetchProducts`, `fetchProductById`, `fetchReviewsByProduct`, `fetchOrders` (all resolving mocks) and `submitOrderRequest` (throws `'Order submission API not implemented'`). **The checkout does not use it** — it calls `useOrders().submitOrder` instead | ⚠️ The seam exists but is bypassed on the one write path → `INT-007` |

### 3.1.5 Selection process for capabilities **not** covered by the mandated stack

For each, three candidates were evaluated. **The code column states what the
implementation actually does today** — where it is a mock, the candidate list is still
recorded so the decision can be taken later.

| Capability | Candidate 1 | Candidate 2 | Candidate 3 | Decision |
|---|---|---|---|---|
| Internationalisation | `next-intl` (routing + messages) | `react-i18next` | **Keep Arabic-only; drop the unused `*En` data fields** | **Keep Arabic-only** (`DEC-005`). `<html lang="ar" dir="rtl">` is hardcoded and no surface renders an English string. The `*En` fields are the residue of an abandoned bilingual model → `INT-013` |
| Authentication / session | **Spring Security (in `gears-academy-api`)** | Supabase Auth | Clerk | **Spring Security + an httpOnly cookie session**, in the separate backend app — `DEC-007`, `DEC-009`. Today it is an in-repo mock (`auth/data/mockData.ts`); the providers are open → `INT-005` |
| OTP / messaging | **An e-mail provider, called by the Spring Boot API** | Twilio Verify | Supabase Auth | **Server-generated, e-mailed, expiring, single-use code** in the backend app — `DEC-007`. Today it is the in-repo constant `MOCK_OTP = '123456'`; the provider is open → `INT-005` |
| Transactional email | Resend | Postmark | **`mailto:` handoff** | **`mailto:`** (as built) — the enquiry reaches the visitor's own mail client, not the academy's inbox → `INT-005` |
| Payment | Stripe Checkout | Tap | **No payment step** | **No payment step** (as built). Decision pending → `INT-004` |
| Media hosting | Cloudflare Stream | Bunny Stream | **External MP4/HLS origins + YouTube** | **External origins** (as built); ownership and cost undecided → `INT-003` |
| Analytics | GA4 via `@next/third-parties` | Plausible (self-hosted, no cookies) | **No analytics** | **No analytics** (as built) → `INT-009` |
| Error monitoring | Sentry | **Next.js `error.tsx` boundary + a console reporter** | **Neither** | **Neither** (as built) → `INT-009` |
| Content source | Sanity | Payload (in-repo CMS) | **In-repo TypeScript data modules** | **In-repo modules** (as built) — `DEC-006`. The academy's content is small, static and PDF-traced; a CMS would add a deployment and an editorial role for no gain |
| Support channel | Intercom | **Public e-mail / phone / Telegram / map embed** | **In-app support form** | **Public channels** (as built) |
| Form / anti-spam | Cloudflare Turnstile | hCaptcha | **Honeypot** | **Honeypot** (as built) — `contact/schema/index.ts:28` |
| Client-side persistence | IndexedDB | Zustand persist | **`localStorage` + Cache API** | **`localStorage`** (as built) — 9 keys, no schema versioning, no cross-tab write-through except the theme bus |
| Certificate delivery | Server-generated PDF | **Static file** (`public/profile/sample-certificate.pdf`) | External issuer | **Static file** (as built) |
| Search | Algolia / Meilisearch | Server-side index | **In-memory filter over the loaded array** | **In-memory** (as built) — the catalogue is 11 programmes and 12 products; a search engine is not justified |

### 3.1.6 Backend approach — `DEC-007` (recorded) and `DEC-010`

**The backend is a separate Spring Boot application.** The Next.js app in this repository
becomes a **pure frontend** that calls the API over HTTP.

```
┌────────────────────────────┐        HTTPS / JSON        ┌────────────────────────────┐
│  gears-academy-web         │  ───────────────────────▶  │  gears-academy-api        │
│  Next.js 16 (this repo)    │  ◀───────────────────────  │  Spring Boot 3.x / Java 21 │
│                            │   X-Request-Id, errors     │                            │
│  app.gheras.academy        │   Set-Cookie: session      │  api.gheras.academy        │
│                            │                            │                            │
│  zod (client convenience)  │                            │  Spring Security           │
│  React Query (cache)       │                            │  Spring Data JPA + Postgres│
│  Tailwind + token layer    │                            │  Flyway (schema)           │
│  localStorage (device prefs)│                           │  OpenAPI (the contract)    │
└────────────────────────────┘                            └────────────────────────────┘
         own repo · own CI                                     own repo · own CI
```

| Decision | Value | Why |
|---|---|---|
| **Language / framework** | Java 21 LTS · Spring Boot 3.x | the team's choice, and the strongest option for a transactional, JPA-shaped domain |
| **Persistence** | Spring Data JPA + Hibernate · PostgreSQL · Flyway for the schema | the five tables in `DATABASE-DESIGN.md` map directly onto entities; Flyway makes the migration history reviewable |
| **Security** | Spring Security · httpOnly cookie sessions · BCrypt/Argon2 | `REQ-070`, `REQ-071` |
| **Validation** | Jakarta Bean Validation on the API; **the zod schemas stay client-side** | the two sides enforce the *same rules*, specified once in Phase 1 §9 and implemented twice. A shared schema file across a Java and a TypeScript build is not worth it |
| **Contract** | springdoc-openapi → an OpenAPI document → a typed client in the web app | the boundary is a document, not a convention |
| **Session transport** | `HttpOnly; Secure; SameSite=Lax` cookie, sent with `credentials: 'include'`; CORS allows **only** the frontend origin | `DEC-009` — the apps share one registrable domain, so the cookie is same-site |
| **CSRF** | double-submit token — the cookie is sent automatically, so the origin must be proven | `REQ-083` |
| **Repository layout** | **two repositories** — `gears-academy-web` (this one) and `gears-academy-api` | `DEC-010` — a monorepo would put a Gradle build beside an npm build and erase the boundary |
| **Testing** | JUnit 5 + Spring Boot Test + Testcontainers (Postgres) + MockMvc; the web app keeps Vitest + Playwright; contract tests replay the API's recorded fixtures | Phase 5's "contract replay" clause finally becomes applicable |

**What this changes in the rest of the plan:**

| Was | Now |
|---|---|
| "route handlers inside the Next.js app" | endpoints on the **Spring Boot API** — see each unit's `SPECIFICATION.md` §3 |
| "the same zod schemas, reused server-side" | **equivalent rules**, specified in Phase 1 §9 and implemented in both stacks |
| "middleware sets the headers" | the API's Spring Security filter chain sets them, **and** the Next app sets its own for its static responses |
| "a route-level `error.tsx` boundary" | still the web app's, plus the API's `@RestControllerAdvice` for typed error bodies |
| one database, one CI | **two** applications, **two** CIs, one contract between them |

**Rejected alternatives:** route handlers inside the Next app (one deployable, but the
template's server/domain/view separation collapses); a BaaS (vendor-shaped data, and the
domain layer cannot be unit-tested in the codebase).

---

## 3.2 Architecture & codebase design

### 3.2.1 Execution model

**As built: a client-rendered application with three server-rendered dynamic routes.**

```
src/app/layout.tsx          — no cookies() ⇒ every route can render statically
src/app/page.tsx            — 'use client' shell → features/landing
src/app/about-us/page.tsx   — server shell → features/about (client)
src/app/all-programs/page.tsx — server → <Suspense> → features/programs (client)
src/app/contact-us/page.tsx — server shell → features/contact (client)
src/app/privacy-policy/page.tsx — server shell → features/privacy (client)
src/app/supervisor/page.tsx  — server shell → features/supervisor (client)
src/app/profile/page.tsx    — server → <Suspense> → features/profile (client)
src/app/shop/layout.tsx     — EshopProvider → CartDrawerProvider
src/app/shop/page.tsx       — server shell → features/eshop (client)
src/app/shop/checkout/page.tsx — server shell → features/eshop (client)
src/app/shop/orders/page.tsx  — server: redirect('/profile?tab=orders')
src/app/auth/signup|otpverification|forgetpassword/page.tsx — 'use client'
src/app/login/page.tsx, src/app/auth/login/page.tsx — server shell → features/auth (client)
src/app/dev/*/page.tsx      — 'use client', NODE_ENV-gated
```

- **3** route files are async server components
  (`programs/[programSlug]`, `programs/[programSlug]/[courseSlug]`,
  `shop/product/[id]`) — all three call `generateStaticParams` over an in-repository
  array, so they **pre-render**.
- **81** files carry an explicit `'use client'` directive.
- **No** `middleware.ts`, **no** `route.ts`, **no** server actions, **no** API layer.
- The root layout deliberately avoids `cookies()` so the whole site stays statically
  renderable and the session is a client concern.

**After the backend lands (`DEC-007`):** this application becomes a **pure frontend**.
It keeps its static rendering and its client components, and gains exactly one new
concern — a **typed API client** that talks to `gears-academy-api`:

```
src/lib/api/
  client.ts        — fetch wrapper: base URL, credentials: 'include', X-Request-Id,
                     the typed-error mapping, the session-expiry signal
  errors.ts        — the closed error taxonomy (validation | authorisation | notFound |
                     rateLimited | provider | unknown) → the four client error places
  types.ts         — the request/response types generated from the API's OpenAPI document
```

**Divergence from the template's "server-side by default":** the template assumes one
application in which the server owns authorisation and validation. Here
**two applications** split the work: the API owns state and validation;
this app owns rendering, interaction and the design system. The template's intent —
never trust the client — is preserved; only the packaging changes.

**The consequence that must not be forgotten:** with the API on another origin, **every
request is cross-origin**. That makes CORS, the cookie policy (`DEC-009`) and CSRF
(`REQ-083`) first-class design constraints rather than configuration details.

### 3.2.2 Layers

| Layer | What it is | Where | State |
|---|---|---|---|
| **Content / Data** | Pure, server-safe lookup modules returning in-repository records | `features/*/data/*.ts` | ✅ Present — `programs/data/lookup.ts`, `eshop/data/lookup.ts` |
| **Domain** | Pure business rules | `auth/logic/passwordStrength.ts`, `programs/data/lookup.ts` (`isLessonPlayable`, `getPlayableLessons`), `eshop/lib/format.ts` (`SHIPPING_FEE`, `FREE_SHIPPING_THRESHOLD`, `generateOrderId`), `profile/utils/*` | ⚠️ **Thin and uneven.** No progress rules module, no shared error taxonomy |
| **Server** | Server operations, server-side authorisation | — | 🔴 **Absent as built — specified as `Planned` in the separate Spring Boot app (FEAT-11, SPEC-11)** |
| **View** | Presentational components | `features/*/components/**`, `components/**` | ✅ Present |

**The missing Domain module is the structural gap.** Today "may this learner watch this
lesson?" is answered by a boolean on the record, in the view layer.

### 3.2.3 Session & auth

| Element | Implementation |
|---|---|
| Principal | `{ email, userId, firstname, lastname }` — no role, no expiry |
| Storage | `localStorage['mock.session.v1']`, plaintext JSON |
| Writer | `auth/pages/LoginPage.tsx:139` — the only writer |
| Readers | `useAuthState()` → `'guest' \| 'authenticated'`; `useCurrentUser()` → the fields or `null` |
| Cross-tab | The `storage` event; same-tab writes via `onStorageWrite` (`lib/storageEvents.ts`) |
| Destroy | ❌ **No sign-out anywhere** → `INT-010` |
| Expiry | ❌ None |
| Secure / non-client-readable | ❌ The opposite: it is fully client-readable and writable |

The template's default recommendation — *a secure, non-client-readable session carried on
the server side* — is **contradicted by the implementation**, and the report says so
rather than describing a session that does not exist.

**After the backend lands (`DEC-007`, `DEC-009`):**

| Property | Implementation |
|---|---|
| Carriage | An `httpOnly; Secure; SameSite=Lax` cookie set by the **Spring Boot API** on `api.gheras.academy`, sent on every API call with `credentials: 'include'` |
| Why `Lax` works | The web app and the API share one registrable domain (`gheras.academy`), so the cookie is **same-site** — it is sent on XHR but not on a cross-site navigation |
| If the domains ever diverge | the cookie must become `SameSite=None; Secure`, and the CSRF defence becomes mandatory rather than advisable |
| Creation / destruction | Server-side at sign-in / sign-out, in the API (`REQ-030`, `REQ-032`) |
| Reader | The web app's `useAuthState()` / `useCurrentUser()` keep their **shape** — only their implementation changes to a call through `src/lib/api/client.ts` |
| Cross-tab | Automatic — the cookie is shared by the browser; no `storage` event needed |
| Expiry | `sessions.expires_at` in the API, swept daily; the lifetime is the open half of `INT-005` |
| Secure / non-client-readable | ✅ the cookie is unreadable by JavaScript — the opposite of today's `localStorage` blob |

### 3.2.4 Access enforcement — there is none

**`DEC-008` removed the gate entirely.** Every lesson is playable by every visitor.

| Question the template asks | Answer here |
|---|---|
| Who may access what? | **Everyone, everything.** There is no access rule |
| Where is the decision made? | **Nowhere** — there is no decision to make |
| What does the lock do? | **Nothing.** The `status: 'locked'` flag, the lock icon, the `مقفلة` label, the tooltip, the `aria-disabled` treatment and `onBlockedSelect` are all **removed** from `PlaylistPanel` |
| Is the principal ever consulted? | ❌ Never, and never will be. `useCurrentUser()` is not called anywhere in the learning path |
| What happens to the server? | **Nothing to enforce.** There is no stream check, no signed ticket and no `enrollments` table |
| What is left gated? | Only **authentication** (`FEAT-04`) and the **operator surface** (`FEAT-11`) — both are identity checks, not entitlement |

**What this removes from the plan:** `REQ-074` (void), `US-P1-031` (void),
`LessonStatus` (retired), the `enrollments` table, and `EntitlementService`. What it
keeps: `REQ-036` becomes a **progress**-derived list of started and completed courses,
and `REQ-076` becomes the only thing the learning path needs from the server.

### 3.2.5 Data access

**No data store and no server operations.** The three access patterns in use:

| Pattern | Where | Mechanism |
|---|---|---|
| Static lookup | `programs/data/lookup.ts`, `eshop/data/lookup.ts` | In-memory `Array.find` / `filter` over module-level constants |
| Browser-persisted state | `auth/data/mockData.ts`, `eshop/context/EshopContext.tsx`, `programs/hooks/useLessonProgress.ts`, `profile/data/mockProfile.ts`, `features/theme/*` | `localStorage`, read through `useSyncExternalStore` so React stays in sync across tabs |
| Remote fetch | `programs/lib/thumbnails.ts` — **the only outbound request in the codebase** | `fetch` → YouTube poster → `canvas` → `toDataURL` → Cache API bucket `gheras:thumbs:v1` |

**The store is the browser.** There is no account-scoped collection, so the cart, the
wishlist and the watch position belong to the *browser*, not to the *user* — a signed-in
student and a guest on the same machine share them.

**After the backend lands (`DEC-007`):** the third pattern is replaced. The frontend
keeps two patterns and gains one:

| Pattern | Where | Mechanism |
|---|---|---|
| Static lookup | `programs/data/lookup.ts`, `eshop/data/lookup.ts` | in-memory `Array.find` / `filter` over module-level constants — **unchanged**; the catalogue stays in the repository (`DEC-006`) |
| Device preference | `features/theme/*` | `localStorage` — **unchanged**; a theme is not data (`DATABASE-DESIGN.md` §5) |
| **Remote API** | **new** — `src/lib/api/client.ts` | HTTPS + JSON to `gears-academy-api`, with `credentials: 'include'` and the typed-error mapping. This is what replaces the account-scoped state |

The account-scoped state — the watch position, the cart, the wishlist, the orders, the
enrolments — moves to the API's Postgres. The frontend keeps a **cache** of it (React
Query), never the **source of truth**.

### 3.2.6 Structure and cross-cutting specifications

**Feature folder convention as built:**

```
src/features/<feature>/
  pages/       ← the screen(s)          (not `screens/`)
  components/  ← presentational parts
  hooks/       ← reusable stateful logic (not `state/`)
  data/        ← content records + pure lookups
  schema/      ← zod schemas + types     (auth, contact, privacy, landing)
  types/       ← TypeScript types        (not `auth/type/` — singular, an outlier)
  logic/       ← pure business rules     (auth only)
  utils/       ← formatters              (profile only)
  lib/         ← feature-local helpers   (programs, eshop, landing)
  config/      ← static configuration    (contact, auth)
  labels.ts    ← centralised copy        (profile, programs)
```

Deviations from the template's naming (`screens/`, `state/`): **cosmetic, consistent
within the codebase, and not worth the churn** → `INT-021`.

**Cross-cutting specifications as built:**

| Concern | Implementation | State |
|---|---|---|
| Error / loading / empty per entry point | Per feature: `ProfileSkeleton`, `AllProgramsLoadingSkeleton`, `WatchPageSkeleton`, `CourseCardSkeleton`, `ProgramCardSkeleton`, `SkeletonGrid`, `EmptyState`, `ProgramNotFoundScreen`, `ProductNotFound` | ⚠️ **No entry point has a documented state matrix.** No `error.tsx` boundary anywhere → an uncaught render error falls through to Next's default error screen |
| Offline behaviour | — | ❌ No connectivity service, no offline message, no service worker. The product degrades to static content only |
| Analytics / error monitoring | — | ❌ Absent |
| Environment configuration | 3 variables; one effective environment | ⚠️ No preview/staging/production split → `INT-014` |
| Feature flags | — | ❌ Absent → `INT-021` |
| Forms and validation | zod, per feature, in the browser | ✅ Present |
| Accessibility | Per component | ⚠️ Good practice, no standard and no page-level gate |

**State vocabularies — eight, not one:**

| Vocabulary | Where | Values |
|---|---|---|
| `AuthState` | `landing/schema/index.ts:83` | `guest \| authenticated` |
| `FetchStatus` | `profile/types/index.ts:74` | `loading \| error \| ready` |
| `LoadStatus` | `profile/hooks/useProfileData.ts` | `loading \| ready \| error` |
| `SubmitState` | `contact/components/ContactForm.tsx:14` | `idle \| submitting \| submitted \| error` |
| `RegisterResult` | `auth/data/mockData.ts:137` | `{ok:true} \| {ok:false, reason}` |
| `LessonStatus` | **Retired** by `DEC-008` — every lesson is playable |
| `CourseStatus` | `landing/schema/index.ts:3` | `upcoming \| open \| featured \| new` |
| `OrderStatus` | `eshop/types/index.ts` | `pending \| processing \| shipped \| delivered` |

The template's single content status (`idle, loading, success, empty, error, offline`)
and action status (`idle, busy, failed`) do not exist. `empty` and `offline` are absent
everywhere → `INT-023`.

### 3.2.7 Content seeding workstream

**The template's premise is inverted here.** The product does not start empty and the
content is not seeded — it is **compiled into the source tree**:

| | Template's model | This codebase |
|---|---|---|
| Content lives | In a data store, seeded by a script | In `src/features/*/data/*.ts` and `src/lib/*.ts`, versioned with the code |
| Seeding script | Required | ❌ None — and none is needed |
| Rehearsal harness in the test suite | Required | ❌ None |
| Execution before the first production wave | Required | n/a — content ships with the code |
| CI gate forbidding destructive operations on seeded data | Required | ❌ No CI at all |

**What the template's intent maps onto here:** the risk the seeding workstream exists to
prevent — *content not ready, or lost* — is structurally prevented by compiling the
content in. The residual risk is the opposite: **content drifts from its source**. The
content register (`docs/content/ghiras-academy-content-categorization.md`) is the
existing control for that, and it currently records untraced copy in
`landing/data/{courses,categories,offers,Testimonials}.ts` plus 3 landing components and
3 data modules that are never rendered → `INT-020`, `INT-022`.

### 3.2.8 Quality baseline

| Gate | Tool | Wired into a merge? |
|---|---|---|
| Lint | ESLint 9.39.5, flat config, `eslint-config-next/core-web-vitals` + `/typescript`, plus 2 custom bans (`text-[Npx]` in a className literal; inline `style={{ fontSize }}`) | ❌ No CI |
| Types | `tsc --noEmit`, `strict: true` | ❌ No CI |
| Unit | Vitest 2.1.9 — **2 files** (`Button`, `ButtonLink`) | ❌ No CI |
| Visual | Playwright 1.64.0 — **1 spec** (`/dev/buttons`), **12 assertions**, **baselines not committed** → `npm run test:visual` **fails today** | ❌ No CI |
| Accessibility | axe-core, **one pass on the Button component** with the `region` rule disabled. `@axe-core/playwright` installed, never imported | ❌ No CI |
| Type-scale drift | `npm run verify:typescale` — **fails today** (the generator emits `.md-typescale-*`; the committed file uses `@utility md-typescale-*`) | ❌ No CI |
| E2E | `tests/e2e/` is **empty**; Playwright's `testDir` points at `./tests/visual` | ❌ No CI |

**Baseline quality is therefore: strong conventions, weak enforcement.** The rules are
written down (the vault's rules, the ESLint config, the token layer) and largely
respected, but nothing runs automatically → `INT-014`.

### 3.2.9 "Prove the pattern" — one vertical slice

The template requires a single slice that proves the architecture across every persona:
*anonymous browse → gated content → register → consume → progress recorded → sign out →
sign in → progress intact.*

**Step-by-step against this codebase:**

| Step | Exists? | Evidence |
|---|---|---|
| Anonymous browse | ✅ | All 21 addresses are public |
| Hit gated content | ✅ **There is no gated content** (`DEC-008`) — every lesson plays |
| Register | ✅ | `auth/pages/SignUp.tsx` → `mock.users.v1` |
| Consume | ✅ | `programs/pages/WatchPage.tsx` |
| Progress recorded | ✅ | `gheras:watch:<lessonId>` — **browser-scoped** |
| Sign out | ❌ | No sign-out control anywhere |
| Sign in | ✅ | `mock.session.v1` |
| Progress intact | ⚠️ **In the same browser only.** The progress key is not account-scoped, so it survives a sign-out/sign-in cycle — but only because it was never tied to the account in the first place. A different browser has no progress |

**5 of the 8 steps are real; the slice cannot be completed as written.** The nearest
existing end-to-end path is: browse → `/auth/signup` → a user is created in
`mock.users.v1` → sign in → `mock.session.v1` is written → `/profile` renders a **fixed
student unrelated to the signed-in user** (`profile/data/mockProfile.ts`).

### 3.2.10 Design principles — conformance

| # | Principle | State | Evidence |
|---|---|---|---|
| P1 | View components render; they do not compute | ✅ | `PlaylistPanel` receives its lesson list; `lookup.ts` computes |
| P2 | Data modules never import a provider SDK | ✅ | No `data/` module imports `motion`, `gsap`, `ogl` or `vidstack` |
| P3 | Every cross-feature contract is narrow and explicit | ❌ | No `auth` / `session` / `progress` / `collection` contract exists. The shared surface is two React hooks |
| P4 | Server operations live in a server layer | ❌ | There is no server layer |
| P5 | One feature = one folder, one clear entry point | ✅ | 10 folders under `src/features/`, one per concern |
| P6 | Business logic is not duplicated | ⚠️ | `cn()` × 2; `useTheme`/`useThemeMode` over one key; `SOCIAL_LINKS` exported twice → `INT-025` |
| P7 | Uniform structure; per-page configuration stays at the page edge | ✅ | `data/` + `components/` + `pages/` per feature; `AuthState` passed in as a prop to `Hero`, `FooterCta`, `RecentlyAdded`, `ContinueLearning` |
| P8 | Official copy has one home; no hardcoded second copy | ⚠️ | `src/lib/academy.ts` and `src/lib/academySocial.ts` work and are honoured; but feature copy is largely inline → `INT-025` |
| P9 | No speculative abstraction | ✅ | No DI container, no global store, no repository pattern over the data modules |
| P10 | Security is enforced server-side | ❌ | The session is a plaintext `localStorage` blob → `INT-005`, `INT-011` |

**6 of 10 principles hold. The 4 that do not (P3, P4, P10, and partly P8) are all the
same gap wearing different hats: there is no server, so there is nowhere to put a
contract, an authorisation decision, or a secure session.**

### 3.2.11 Module & package structure and import-ban rules

**As built:**

```
src/
  app/           — routing, layouts, metadata, fonts, global CSS
  components/    — the shared kit: Button/, Input/, PageHero/, typography.tsx
  features/      — 10 feature folders (see §3.2.6)
  lib/           — academy.ts, academySocial.ts, storageEvents.ts
  public/        — imagery (programme artwork, supervisor, landing)
  types/         — user.ts
  utils/         — digits.ts
tests/           — unit/, e2e/ (empty), visual/
scripts/         — generate-typescale.mjs, migrate-typography.mjs
docs/            — programme specs, content registers, design reports
obsidian-vault/  — the agent knowledge base (advisory)
```

**Import-ban table — the rules the codebase should enforce, and whether it does:**

| From | Must never import | Enforced? |
|---|---|---|
| `features/<f>/components/` | `features/<g>/components/` for `g ≠ f` | ❌ — `programs/components/ProgramsGrid.tsx` imports `landing/components/EmptyState`; `profile/components/*` import it too; `about/pages/AboutPage.tsx` imports `landing/components/Dock` |
| `features/<f>/components/` | `features/<f>/data/` **only** through `lookup.ts` | ❌ — components import the raw arrays directly (`ContinueLearning` imports `COURSES`) |
| `features/*/data/` | any provider SDK | ✅ — holds |
| `features/*/data/` | `'use client'` | ✅ — holds; every data module is a plain module |
| `components/` (shared) | `features/**` | ✅ — holds |
| `features/<f>/pages/` | `features/<g>/pages/` | ❌ — the eshop providers are mounted by `ProfilePage` (`FEAT-05` → `FEAT-06` dependency) |
| anywhere | a hardcoded colour hex or a `text-[Npx]` size | ⚠️ partially — ESLint bans `text-[Npx]` and inline `fontSize`; it does **not** ban hex literals in class strings → `INT-023` |
| **anything in this repo** | **a dependency on the API's internals** — its entities, its packages, its database | ➕ the two applications share **only** the OpenAPI contract. The web app may not import a JPA class, and must not reach into the API's database |
| **anything in the API repo** | **anything from this repo** | ➕ the dependency runs one way only (`DEC-010`) |

**Three of seven rules hold** (and the count rises to four once the two boundary rules
are enforced). The three failures are all in the same family: cross-feature imports that
make the dependency graph implicit → `INT-023`.

### 3.2.12 Key abstractions

| Abstraction | As built | Gap |
|---|---|---|
| **Content status model** | Eight per-feature vocabularies (§3.2.6) | One shared model — `idle, loading, success, empty, error, offline` + `idle, busy, failed` → `INT-023` |
| **Access contract** | ❌ None — **not needed** (`DEC-008`) | There is no gate to contract. The principal is still resolved (`FEAT-04`) and the operator surface is still authorised (`REQ-084`, `REQ-087`) |
| **Session contract** | `useAuthState` (coarse) + `useCurrentUser` (fine) + one writer | The contract has **current session** and **create from credentials**; it has **no destroy** and **no expiry** → `INT-010` |
| **Progress contract** | `useLessonProgress` — read position + record progress, per lesson, throttled 1500 ms | **No "list completed items"** — the completed list on the profile is fixed mock data, not derived from progress → `INT-008` |
| **Pending-collection contract** | ❌ None | The cart is browser-scoped and never merges into an account → `INT-008` |
| **Error taxonomy** | `RegisterResult` is the closest thing (a closed `{ok, reason}` union). `FetchStatus` and `SubmitState` are ad hoc | A closed domain error set, mapped per entry point → `INT-023` |

### 3.2.13 Diagrams to produce — technical and design

**Every feature draws its own three diagrams, in its own specification file.** This table
is the register; the drawings live with the feature that owns them.

| # | Diagram | Kind | Where it lives | Available? |
|---|---|---|---|---|
| 1 | **Package structure** — `src/app` → `src/features/<f>/{pages,components,hooks,data,logic,schema,types}` → `src/components`, `src/lib` | technical | this section | ✅ derivable from the folder tree |
| 2 | **Contract diagram** — the contracts that exist (`EshopContext`, `CartDrawerContext`, `useAuthState`, `useCurrentUser`, `useLessonProgress`, `useProfileData`, `useThemeMode`, `useGenderMode`) | technical | this section | ✅ derivable — the session-destroy and progress-completed contracts do **not** exist, so the diagram documents what is missing |
| 3 | **Runtime interaction** — the current flows: sign-in → session write → header update; lesson play → progress write; cart → checkout → order | technical | this section | ⚠️ the template's slice — anonymous → gated → register → consume → progress → sign out → sign in → progress intact — **cannot be drawn**, because 3 of its 8 steps have no implementation |
| 4 | **State machine** — the lifecycle of a data surface | technical | this section | ✅ derivable — and it shows **two** machines today, not one |
| 5 | **Activity diagram** | — | — | ❌ omitted, per the template's explicit instruction |
| 6 | **UML class diagram** — the feature's own types and the components that use them | technical + design | `requirements/<FEAT>/SPECIFICATION.md` §9 | ✅ for all 11 features |
| 7 | **Sequence diagram** — the feature's primary flow, and its refusal path | technical + design | `requirements/<FEAT>/SPECIFICATION.md` §10 | ✅ for all 11 features |
| 8 | **Postgres ERD** — the tables the feature owns or reads | data | `requirements/<FEAT>/SPECIFICATION.md` §11 | ✅ for the 6 table-owning features; the read-only views are drawn for the other 5 |
| 9 | **The whole schema + the JPA class diagram + the migration sequence** | data | `phase-3/DATABASE-DESIGN.md` §10 | ✅ |
| 10 | **Screen layouts** — one per entry point, with its regions, its breakpoints and its RTL mapping | design | `requirements/<FEAT>/DESIGN.md` §1 | ✅ for all 11 features |
| 11 | **State matrix** — entry point × state × error place × persona | design | `phase-4/DESIGN-SYSTEM.md` §9.2 | ⚠️ partially — 13 of 21 addresses today; the states are per-feature and inconsistent (`INT-023`) |
| 12 | **Component map** — need → shared component → action (use / extend / **NEW**) | design | `requirements/<FEAT>/DESIGN.md` §2 | ✅ for all 11 features; the shared gaps are listed once in `FEAT-09` |

**Diagram format.** All diagrams are **Mermaid** — `classDiagram`, `sequenceDiagram` and
`erDiagram` — so they render in the Markdown viewer and stay diffable in review.

### 3.2.14 Traceability table — requirement → feature → spec → module → test

The full matrix is in `phase-2/USER-STORIES.md` §2.5.1. The 2 `Deferred` requirements
have **no** module and **no** test; the 22 `Planned (BE)` requirements have a module
specified but nothing built:

| REQ | FEAT | SPEC | Module | Test |
|---|---|---|---|---|
| REQ-001…069 (63 approved) | FEAT-01…10 | SPEC-01…10 | `src/features/**`, `src/components/**`, `src/lib/**` | 1 existing, 56 proposed |
| REQ-032, 042, 052, 057 (converted) | FEAT-04…07 | SPEC-04…07, 11 | **not built** — the session destroy, the account binding, the order store, the enquiry delivery | 0 |
| REQ-070…087 (17 planned, BE, less the void `REQ-074`) | FEAT-03…07, 11 | SPEC-03…07, 11 | **not built** — the server layer, the five tables, the handlers | 0 |
| REQ-066 | — | — | — | — |
| REQ-069 | — | — | — | — |

---

## 3.3 Feature specifications — technical

Eleven features. Each carries the template's eight items, and each is paired with a
**UI/UX design specification** (§3.4) and a **database design** (§3.5) for the same
unit.

> **Per-unit drill-down:** each unit's full specification lives in its own directory —
> `plans/requirements/<unit>/REQUIREMENTS.md` (every functional requirement the feature
> owns), `SPECIFICATION.md` (the technical specification **plus the UML class diagram, the
> sequence diagram and the Postgres ERD**), `USER-STORIES.md` (the stories and the
> cross-feature awareness table) and `DESIGN.md` (the UI/UX design).
>
> | Unit | Requirement file | Technical spec + diagrams | Stories | Design |
> |---|---|---|---|---|
> | `FEAT-01` | `requirements/FEAT-01-landing-marketing/REQUIREMENTS.md` | `…/SPECIFICATION.md` (§9 class · §10 sequence · §11 ERD) | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-02` | `requirements/FEAT-02-programmes/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-03` | `requirements/FEAT-03-learning/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-04` | `requirements/FEAT-04-authentication/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-05` | `requirements/FEAT-05-profile/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-06` | `requirements/FEAT-06-eshop/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-07` | `requirements/FEAT-07-contact/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-08` | `requirements/FEAT-08-institutional/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-09` | `requirements/FEAT-09-theming/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-10` | `requirements/FEAT-10-content-pipeline/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |
> | `FEAT-11` | `requirements/FEAT-11-platform-backend/REQUIREMENTS.md` | `…/SPECIFICATION.md` | `…/USER-STORIES.md` | `…/DESIGN.md` |

### SPEC-01 — FEAT-01 Landing & marketing surfaces

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | `/` — public. No guard, no middleware, no server action. Persona access is identical; the only delta is the header CTA |
| 2 | **Data & domain model** | `Course` (landing flavour: `id, slug, title, titleAr, description, descriptionAr, categoryId, instructor, studentsCount, rating?, durationWeeks?, level?, status[], startsAt?, thumb, icon`) · `Category` · `Offer` · `Testimonial` · `PlatformMetrics` · `ContinueLearningItem` · `AuthState` — all in `landing/schema/index.ts`. Records in `landing/data/{courses,categories,offers,Testimonials,metrics}.ts`; `LANDING_SECTIONS` in `landing/data/landingSections.ts` |
| 3 | **Server contracts** | ❌ None. The route is a client shell |
| 4 | **Session & access** | Session read only (`useAuthState`) to decide the header CTA. Access is public |
| 5 | **Integration contracts** | None — zero network calls on this route. `GradientWaves` is pure WebGL; `AccordionGallery` is pure gsap |
| 6 | **State model** | `AuthState` only. The hero slide index, the carousel index and the "show all" toggle are local `useState` |
| 7 | **Content & copy sources** | `src/lib/academy.ts` (identity, mission, vision) · `src/features/landing/data/metrics.ts` (statistics) · `VisionSection.tsx` (the seven goals, inline) · `landing/data/footer.ts` (`FOOTER_LINKS`, `SOCIAL_LINKS`) · `landing/components/NavBar.types.ts` (`DEFAULT_LINKS`) |
| 8 | **Gaps & conflicts** | 4 components + 2 data modules unreachable (`CategoriesSection`, `CategoryCard`, `OffersSection`, `OfferCard`, `MostEnrolled`, `Testimonials` → `categories.ts`, `offers.ts`, `Testimonials.ts`) → `INT-022`. `SOCIAL_LINKS` name reused across features → `INT-025`. `IBM_Plex_Sans_Arabic` is downloaded by `fonts.ts` and never used → `INT-027` |

### SPEC-02 — FEAT-02 Programme catalogue & detail

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | `/all-programs` (public) · `/programs/[programSlug]` (public, `generateStaticParams` over `PROGRAMS`) · `/programs` (404). `notFound()` for an unknown slug |
| 2 | **Data & domain model** | `Program` · `Course` · `ProgramDetails` · `ProgramInfoSection` (a closed union of six kinds) · `ProgramCategory`. Domain functions: `getProgramBySlug`, `getProgramDetails`, `getCoursesByProgram` (sorted by `createdAt`), `getCourseBySlugs` (accepts the slug **or** the numeric id) |
| 3 | **Server contracts** | ❌ None |
| 4 | **Session & access** | None |
| 5 | **Integration contracts** | None |
| 6 | **State model** | Filter query, selected status, sort order, "show all" — local `useState` in `AllProgramsPage`; `ProgramDetailPage` holds the info-dialog open/closed state |
| 7 | **Content & copy sources** | `programs/data/programs.ts` (11) · `courses.ts` (25) · `programDetails.ts` · `categories.ts` (`PROGRAM_CATEGORIES`) · `programs/labels.ts` |
| 8 | **Gaps & conflicts** | The 25 courses and 51 lessons have no counterpart in the PDF → `INT-020`. `enrollmentUrl` points at WordPress-style paths (`/gheras-sharia/`) that do not exist in this app → `INT-003` |

### SPEC-03 — FEAT-03 Course watch & video learning

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | `/programs/[programSlug]/[courseSlug]` — public, `generateStaticParams`, `<Suspense fallback={<WatchPageSkeleton/>}>`. **Every lesson is playable** (`DEC-008`) |
| 2 | **Data & domain model** | `Lesson` (`id, courseId, order, titleAr, descriptionAr, durationSec, source: 'mp4'\|'hls'\|'youtube', thumb, createdAt`). Domain: `getLessonsByCourse` (sorted by `order`), `getLessonById`, `getCourseTotalDuration`, `formatDuration`, `formatDurationLong` |
| 3 | **Server contracts** | ❌ None |
| 4 | **Session & access** | **There is no access rule** (`DEC-008`). The session is not consulted for the lesson list |
| 5 | **Integration contracts** | The video origin (MP4/HLS) and `i.ytimg.com` for YouTube posters. The thumbnail pipeline: `fetch` the poster → draw to a `canvas` → `toDataURL` → store in Cache API (`gheras:thumbs:v1`) → serve from the cache. React Query `staleTime: Infinity`, `retry: false` |
| 6 | **State model** | `useLessonProgress` — `{ currentTime, duration, watched }` per lesson id, throttled to 1500 ms, written to `gheras:watch:<lessonId>`. The playlist's window (`startIndex`, `endIndex`) and its orientation flip. `VideoPlayer` reports the effective duration upward |
| 7 | **Content & copy sources** | `programs/data/lessons.ts` · `programs/labels.ts` |
| 8 | **Gaps & conflicts** | No completion derivation (`INT-008`) · video hosting undecided (`INT-003`) · the player is `@vidstack/react` but `vidstack` is also declared as a direct dependency with no import (`INT-016`) |

### SPEC-04 — FEAT-04 Authentication

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | `/login` **and** `/auth/login` render the same `LoginPage` — **a duplicate route**; the landing page pushes `/login`, the auth pages push `/auth/login` → `INT-026`. Plus `/auth/signup`, `/auth/otpverification`, `/auth/forgetpassword` |
| 2 | **Data & domain model** | `User` / `UserCore` / `UserProfile` (`src/types/user.ts`). `Country` (44 records). Domain: `evaluatePassword` (5 levels), `phoneMaxLength`, `validatePhoneForDial`, `emailExists`, `phoneExists`, `telegramExists`, `findMockUser`, `verifyMockOtp`, `registerUser`, `resetMockUsers` |
| 3 | **Server contracts** | ❌ None |
| 4 | **Session & access** | `mock.session.v1` — see §3.2.3. No destroy, no expiry, no role check |
| 5 | **Integration contracts** | None. The OTP is a constant; the password is stored in cleartext |
| 6 | **State model** | `loginSchema` — a discriminated union with **one** member (`email`). `RegisterResult` = `{ok:true} \| {ok:false, reason:'duplicate_email'}`. The sign-up form keeps field values, touched flags and a per-field error map; the OTP screen keeps a 60 s resend cooldown |
| 7 | **Content & copy sources** | `auth/schema/index.ts` (validation + messages, inline) · `auth/config/loginMethods.ts` (the method list) · `auth/data/authOptions.ts` (countries, `flagcdn.com` URLs) |
| 8 | **Gaps & conflicts** | **`LoginMethod` is declared three times** (`auth/type/index.ts`, `auth/config/loginMethods.ts:4`, `auth/schema/index.ts:6`) and narrowed to `'email'` only, while the country picker, the phone input and the Telegram field remain → `INT-026`. The mock credential list is rendered in the client bundle (`LoginPage.tsx:270-289`) → `INT-011`. Passwords in cleartext → `INT-011`. No sign-out → `INT-010` |

### SPEC-05 — FEAT-05 Student profile

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | `/profile` — **public; no session guard.** Server → `<Suspense fallback={<ProfileSkeleton/>}>` → client. `?tab=` selects one of five tabs; `?variant=` selects one of six data shapes; `?mockFail=1` forces the error state |
| 2 | **Data & domain model** | `ProfileData` (`student`, `currentCourse`, `started[]`, `completed[]`, `wishlist[]`) · `CurrentCourse` · `EnrolledCourse` · `CompletedCourse` · `Certificate` · `WishlistItem`. Domain: `fetchProfile(variant, fail)` — 400 ms latency, `localStorage` wishlist override |
| 3 | **Server contracts** | ❌ None |
| 4 | **Session & access** | ❌ **The profile is not bound to the session.** It renders the same fixed student to a guest and to a signed-in student → `INT-006` |
| 5 | **Integration contracts** | None — but the page mounts the **e-shop providers a second time** (`ProfilePage.tsx:229-236`), so cart state can desync between `/shop` and `/profile` → `INT-008` |
| 6 | **State model** | `useProfileData` — `loading → ready \| error`, with a `reloadKey` retry counter, a cancellation flag on unmount, and an **optimistic wishlist removal with rollback** on persistence failure. The active tab is read from the URL and written back with `router.replace` |
| 7 | **Content & copy sources** | `profile/labels.ts` (the whole copy surface, incl. `PAGE_META`) · `profile/utils/{format,initials,relativeTime}.ts` (`ar-EG-u-nu-latn` — Western digits for a RTL layout) |
| 8 | **Gaps & conflicts** | Not session-bound (`INT-006`) · the orders tab reads e-shop order state that does not survive a reload (`INT-007`) · the profile edit modal does not persist its edits (`INT-006`) |

### SPEC-06 — FEAT-06 E-shop

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | `/shop` (public) · `/shop/product/[id]` (public, `generateStaticParams`, branded 404) · `/shop/checkout` (public — **no account required**) · `/shop/orders` → `redirect('/profile?tab=orders')`. The whole segment is wrapped by `EshopProvider` → `CartDrawerProvider` in `app/shop/layout.tsx` |
| 2 | **Data & domain model** | `Product` (`titleAr`/`titleEn`, `category: 'books'\|'kits'`, `price`, `oldPrice`, `discountPercent`, `discountBadge`, `rating`, `views`, `date`, `isFree`, `keywords`, `image`, `descAr`/`descEn`, `featuresAr?`/`featuresEn?`) · `CartItem` · `Order` · `Review` (with replies) · `OrderStatus`. Domain: `getProductById`, `getRelatedProducts`, `getReviewsByProduct`, `getAverageRating`, `SHIPPING_FEE = 5`, `FREE_SHIPPING_THRESHOLD = 50`, `generateOrderId`, `formatPrice` |
| 3 | **Server contracts** | ❌ None. `eshopApi.submitOrderRequest()` throws `'Order submission API not implemented'` and **is not on the checkout path** → `INT-007` |
| 4 | **Session & access** | None — the shop is entirely public |
| 5 | **Integration contracts** | `eshop/services/eshopApi.ts` is the seam: `fetchProducts`, `fetchProductById`, `fetchReviewsByProduct`, `fetchOrders` resolve mocks. The **write** path bypasses it |
| 6 | **State model** | `EshopContext` — `cart`, `wishlist`, `cartTotal`, `add/remove/update/clear`, persisted to `gheras_cart` / `gheras_wishlist`. `CartDrawerContext` — `open`/`close`. `useOrders` — `orders` in component `useState` seeded from `MOCK_ORDERS`; `submitOrder` prepends a `pending` order |
| 7 | **Content & copy sources** | `eshop/data/{products,reviews,mockOrders}.ts` · `eshop/lib/format.ts` |
| 8 | **Gaps & conflicts** | **Orders do not survive a reload** (`INT-007`) · no payment (`INT-004`) · `SOCIAL_LINKS` is exported a second time here with a different shape (`INT-025`) · the empty-cart and product-404 screens exist, but the **checkout error path has no state** — the form's own validation is the only failure mode |

### SPEC-07 — FEAT-07 Contact & enquiry

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | `/contact-us` — public. No account, no authentication |
| 2 | **Data & domain model** | `Enquiry` (`fullName`, `email`, `phone?`, `subject`, `message`, `honeypot`) · `ContactChannel` · `FatayatGheras`. Domain: `contactSchema` |
| 3 | **Server contracts** | ❌ None — the submission is handed to the visitor's mail client via `mailto:` (`ContactForm.tsx:88`) |
| 4 | **Session & access** | None |
| 5 | **Integration contracts** | `MAP_EMBED_URL` (a Google Maps embed) and `DIRECTIONS_URL`. The `mailto:` handoff is the delivery mechanism |
| 6 | **State model** | `SubmitState = 'idle' \| 'submitting' \| 'submitted' \| 'error'` plus a per-field error map and a `touched` set. A blocked submit sets an inline summary and never a toast |
| 7 | **Content & copy sources** | `contact/config/contact-config.ts` (the copy) · `contact/data/contact.ts` (the channels, the map URL, `SOCIAL_LINKS`) · `contact/schema/index.ts` (validation and messages, inline) |
| 8 | **Gaps & conflicts** | **The enquiry never reaches the academy's inbox** — `REQ-057` is deferred (`INT-005`) · no consent gate (`INT-012`) · `SOCIAL_LINKS` duplicates the landing export under the same name with a different shape and a 4-channel membership instead of 5 (`INT-025`) |

### SPEC-08 — FEAT-08 Institutional & legal content

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | `/about-us`, `/privacy-policy`, `/supervisor` — all public, all static |
| 2 | **Data & domain model** | `AcademyIdentity` (8 named strings) · `AcademySocialChannel` · `PrivacyPolicy` (9 sections + a contact address) |
| 3 | **Server contracts** | ❌ None |
| 4 | **Session & access** | None |
| 5 | **Integration contracts** | None |
| 6 | **State model** | `useActiveSection` on the privacy page — which section is in view. No other state |
| 7 | **Content & copy sources** | **`src/lib/academy.ts` — the single source of truth** for the academy's name, identity, tagline, mission, vision and the supervisor's biography; **`src/lib/academySocial.ts`** for the channel URLs; `privacy/data/privacyPolicy.ts` for the policy. Both `lib` modules carry a header comment stating the rule |
| 8 | **Gaps & conflicts** | `AboutPage.tsx` is a 596-line single file and imports `landing/components/Dock` — a cross-feature import (`INT-023`). The privacy policy states a `privacy@gheras.academy` address while the contact page uses `info@gheras-3elm.com` — **two different addresses for the same organisation** → `INT-028` |

### SPEC-09 — FEAT-09 Theming & design system

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | Cross-cutting. The toggles live in the header, on every route |
| 2 | **Data & domain model** | Two axes: `theme ∈ {light, dark}` (key `gheras_theme`) and `gender ∈ {female, male}` (key `gheras_gender`). Four combinations; `.male.dark` adds one extra flip |
| 3 | **Server contracts** | ❌ None — but `ThemeScript` is a server-rendered inline script in `<head>`, which is how the theme is applied **before first paint** |
| 4 | **Session & access** | None |
| 5 | **Integration contracts** | None |
| 6 | **State model** | `useThemeMode` and `useGenderMode` — `useSyncExternalStore` over three sources: a `MutationObserver` on `<html>`'s class attribute, the `storage` event, and `onStorageWrite` for same-tab writes. `useThemeMode` additionally follows `prefers-color-scheme` while there is no stored override. **`useTheme` is a second, older store over the same key that does not observe same-tab writes** → `INT-025` |
| 7 | **Content & copy sources** | `src/app/globals.css` (487 lines: `@theme` colour/shadow/spacing, `@theme inline` fonts, `:root` rings and gradients, `.dark`, `.male`, `.male.dark`, ~15 component classes) · `src/app/typescale.css` (190 lines, generated: **65** `--md-sys-typescale-*` tokens and 15 `@utility md-typescale-*` classes) · `src/app/fonts.ts` (Tajawal used; `IBM_Plex_Sans_Arabic` loaded but unused) |
| 8 | **Gaps & conflicts** | **No radius tokens and no spacing scale** — only `--spacing-nav`; radii are Tailwind defaults → `INT-012`. The type-scale generator and the committed file disagree, so `verify:typescale` fails and `gen:typescale` would destroy the `@utility` layer → `INT-015`. `useTheme` duplicates `useThemeMode` → `INT-025`. Safe-area insets appear once → `INT-012` |

### SPEC-10 — FEAT-10 Content pipeline

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | Cross-cutting |
| 2 | **Data & domain model** | The official-statement records (`AcademyIdentity`, `AcademySocialChannel`) plus every feature's content records |
| 3 | **Server contracts** | ❌ None |
| 4 | **Session & access** | None |
| 5 | **Integration contracts** | None |
| 6 | **State model** | None — content is read at module scope |
| 7 | **Content & copy sources** | `src/lib/academy.ts` · `src/lib/academySocial.ts` · `src/features/<f>/data/*.ts` · `src/features/<f>/labels.ts` (profile, programs) |
| 8 | **Gaps & conflicts** | **9 components and 3 data modules are unreachable** → `INT-022`. The official URLs are single-sourced but the `SOCIAL_LINKS` **export name** is used twice with two shapes and two memberships → `INT-025`. Feature copy is largely inline → `INT-025`. The PDF register records untraced copy in the landing data → `INT-020` |

### SPEC-11 — FEAT-11 Platform, security & data (the backend — all `Planned`)

| # | Item | Specification |
|---|---|---|
| 1 | **Entry points & access** | Route handlers / server actions behind the existing routes, plus the operator surface (`INT-029`). Every handler validates and authorises server-side (`REQ-084`); operator handlers additionally require the `staff` role |
| 2 | **Data & domain model** | Five tables: `users` (hashed credentials + profile) · `sessions` · `lesson_progress(user, lesson, position)` · `orders` + `order_items` · `enquiries`. Domain modules move server-side: progress (`REQ-076`), order totals (`REQ-075`, `REQ-078`), enquiry delivery (`REQ-077`) |
| 3 | **Server contracts** | `POST /api/auth/{register,login,logout,otp,request-reset,reset}` · `POST /api/orders` · `POST /api/orders/:id/pay` · `POST /api/enquiries` · `GET/PUT /api/progress/:lessonId` · `GET /api/orders` · `POST /api/cart/merge` · `POST /api/admin/orders/:id/status` (staff) · `GET/DELETE /api/account`. The same validation **rules** as the frontend, implemented with Bean Validation; there is **no** access rule (`DEC-008`) |
| 4 | **Session & access** | httpOnly cookie session (`REQ-070`); destroy on sign-out (`REQ-032`); no client-readable token. **No access rule** (`DEC-008`) |
| 5 | **Integration contracts** | E-mail provider (`REQ-072`, `REQ-077`) · payment provider (`REQ-078`, pending `INT-004`) · error monitoring (`REQ-086`, pending `INT-009`) — each with timeout, retry and idempotency rules at build time |
| 6 | **State model** | One shared backend lifecycle — `received → validated → authorised → committed → failed(validation \| authorisation \| provider)` — which is also the closed error taxonomy `INT-023` asks for |
| 7 | **Content & copy sources** | No content; the one new copy surface is the e-mail templates, which must use the approved Arabic strings |
| 8 | **Gaps & conflicts** | The approach is **decided** (`DEC-007`, `DEC-010`); what remains open is the operator surface (`INT-029`), the payment scope (`INT-004`) and the providers (`INT-005`); the five-table model serves `DEC-008` — **no access table, because there is no access rule** (Phase 1 §10.1) |

---

## 3.4 UI/UX design specification

The technical half says *how it is built*. This half says **how it looks and behaves**.
It is written as a **contract**: every unit's `DESIGN.md` must satisfy these rules, and
Phase 5 verifies against them.

### 3.4.1 What a unit's design specification must contain

The ten sections every `DESIGN.md` has, and the question each one answers:

| # | Section | The question it answers |
|---|---|---|
| 1 | Screens & layout | What is on the screen, in what order, at what breakpoint, and how does it mirror in RTL? |
| 2 | Component map | Which shared component serves each need — and which need has **no** component yet? |
| 3 | Interaction & state design | For each story: the trigger, the state, the UI, the exact copy |
| 4 | The four error places | Where each class of failure appears — field, form, section, page |
| 5 | Persona behaviour | What each persona gets, stated per story |
| 6 | Accessibility checklist | Every applicable rule, marked ✓ (already in the code) or ➕ (must be added) |
| 7 | Motion & theming | What animates, what stops under reduced motion, which tokens it consumes |
| 8 | Copy & content | The exact strings, and the single source each comes from |
| 9 | Edge cases & failure modes | What happens when the data is empty, huge, stale, missing or hostile |
| 10 | Open design questions | What is still undecided, and what it blocks |

### 3.4.2 The design-system contract — applies to every surface

| Rule | Contract | Source of truth |
|---|---|---|
| Colour | Semantic utilities only: `bg-surface-page`, `bg-surface-card`, `text-ink`, `text-secondary`, `text-muted`, `border-divider`, `bg-accent-green`, `text-accent-green` + `dark:text-green-leaf`. **No hex, ever** | `src/app/globals.css` |
| Fixed-contrast surfaces | The hero and the player sit on fixed dark backgrounds → their foreground uses the **fixed** tokens, never `text-ink` | `globals.css` |
| Text sizes | Only the 15 `md-typescale-*` roles. ESLint bans `text-[Npx]` and inline `fontSize`; ➕ **`text-sm` and friends are not banned** — the most likely way the rule erodes | `src/app/typescale.css`, `eslint.config.js` |
| Shape | The signature pill (`rounded-[20em]`) is a literal in ~10 files; ➕ it should become one token | `INT-012` |
| Elevation | `shadow-elevation-1` (card at rest) → `-2` (navbar, raised panel) → `-3` (drawer) → `-4` (modal). `shadow-card` is the legacy alias for `-2` — ➕ not for new code | `globals.css` |
| Motion | `transform` and `opacity` only; explicit property lists; every animation has a `prefers-reduced-motion: reduce` block; any autoplay loop over 5 s needs a pause control | `globals.css` |
| Density | Compact chrome (a 4 rem navbar), mobile-first content (mobile bottom nav, shop nav, hamburger panel) | `globals.css`, `MobileBottomNav` |

### 3.4.3 The state and error grammar

**One grammar, every surface.** Four places, plus one boundary:

| Place | Pattern | Rules |
|---|---|---|
| **Field** | the message directly under the field; `aria-invalid` + `aria-describedby` | appears only after the field is touched; **never** replaces a form error |
| **Form** | a summary above the fields; `role="alert"` | **focus moves to the first error** (➕ missing app-wide) |
| **Section** | the section's content is replaced by an error panel with a retry | a failure in one section must not blank the others |
| **Page** | the branded not-found screen | two exist — the programme and product 404s |
| **Route boundary** | `error.tsx` / `global-error.tsx` | ❌ **neither exists** → `REQ-086` |

**The shared status vocabulary.** Today the app has **eight** unrelated ones
(`AuthState`, `FetchStatus`, `LoadStatus`, `SubmitState`, `RegisterResult`,
`LessonStatus`, `CourseStatus`, `OrderStatus`). The target is one model —
`idle → loading → success → empty → error → offline` for content, `idle → busy →
failed` for actions — with a **typed server error** that maps one-to-one onto the four
places (`validation` · `authorisation` · `notFound` · `rateLimited` · `provider` ·
`unknown`) → `INT-023`.

**Empty is not an error.** "No programme matches" and "the catalogue could not load"
must not look the same — and neither is the same as a network failure, which needs its
own message.

### 3.4.4 The accessibility baseline — every surface

The rule set each unit's §6 checklist applies, drawn from the Web Interface Guidelines:

| Group | Rules |
|---|---|
| Accessibility | Icon-only buttons need `aria-label` · form controls need a label · decorative icons `aria-hidden="true"` · async updates need `aria-live="polite"` · semantic HTML before ARIA · one `<h1>` per page · a skip link · `scroll-margin-top` on anchors |
| Focus | Visible focus on everything interactive · `:focus-visible` over `:focus` · never `outline-none` without a replacement · a sticky header must not cover the focused element |
| Forms | `autocomplete` + a meaningful `name` · the correct `type`/`inputMode` · never block paste · clickable labels · focus the first error on submit · the submit stays enabled until the request starts · placeholders end with `…` and show the pattern |
| Animation | Honour `prefers-reduced-motion` · animate `transform`/`opacity` only · never `transition: all` · interruptible |
| Typography | `…` not `...` · `text-wrap: balance` on headings · `tabular-nums` for number columns · a reading measure |
| Content | Long text must truncate or clamp · flex children need `min-w-0` · empty states must be handled · user content is short, average **and** very long |
| Images | `alt` (or `alt=""` when decorative) · explicit dimensions · `loading="lazy"` below the fold · `priority` above it |
| Performance | Virtualise lists over 50 items · no layout reads during render · lazy-load below-the-fold media |
| Navigation & state | The URL reflects state — filters, tabs, pagination · deep-link every stateful surface · destructive actions need a confirmation or an undo |
| Touch | `touch-action: manipulation` · intentional `-webkit-tap-highlight-color` · `overscroll-behavior: contain` in overlays · drag gestures need a tap/keyboard equivalent |
| Safe areas | Full-bleed layouts use `env(safe-area-inset-*)` |
| Theming | `color-scheme` follows the theme · `<meta name="theme-color">` matches the surface |
| Locale | `Intl.DateTimeFormat` / `Intl.NumberFormat` / `Intl.PluralRules`, never hardcoded formats · brand names get `translate="no"` |
| Hydration | `value` needs `onChange` · guard date rendering · `suppressHydrationWarning` only where truly needed |
| Hover | Every button and link has a hover state that is more prominent than its rest state |

**The app's current conformance against this baseline:** the rules that are already met
are marked ✓ in each unit's §6; the ones that are not are the **additive design work**
this phase has produced. The largest gaps are shared across units and belong to
`FEAT-09`: a skip link, a toast/banner kit (or a rule that there is none), one
skeleton grammar, one dialog primitive, and radius/spacing/motion tokens.

### 3.4.5 The theming contract

| Rule | Contract |
|---|---|
| Two axes, four combinations | `light`/`dark` × `female`/`male`; the classes live on `<html>` |
| The switch is **token-level only** | `.dark` and `.male` re-declare token values; **no component branches on the theme** |
| No flash | the pre-paint inline script sets the classes before React hydrates; ➕ the CSP (`REQ-079`) must whitelist it |
| The system follows the OS | `prefers-color-scheme` is followed **only** while there is no stored override |
| The two axes are independent | the theme and the gender palette are separate stores over separate keys — and there must be **one** store per axis, not two (`INT-025`) |

### 3.4.6 The copy, locale and numeral contract

| Rule | Contract |
|---|---|
| The message lives in one place | the exact Arabic string is the contract; it is quoted in the acceptance criterion and lives in a `labels.ts` or a schema module — **never inline in a component** |
| Loading states end with `…` | `جارٍ المصادقة…` |
| Placeholders end with `…` and show the pattern | `name@example.com…` |
| Error messages state the fix | `بيانات الدخول غير صحيحة، يرجى التحقق وإعادة المحاولة` ✓ |
| Specific button labels | `إتمام الطلب`, not `متابعة` |
| Numerals follow the source | quotations keep the PDF's Arabic-Indic numerals (`١٤١١هـ — ١٩٩١م`); computed values use `Intl.NumberFormat`; Arabic plurals use `Intl.PluralRules` (`11 برنامجًا`) |
| One numeral system per view | ➕ the landing quotes Arabic-Indic statistics and computes Western counts — they must not sit in the same viewport without a reason |
| Brand names are not translated | `translate="no"` on the academy's name, the programme titles, the supervisor's name |
| Official statements have one home | `src/lib/academy.ts` and `src/lib/academySocial.ts`; ➕ the seven goals and the contact address are duplicated today (`INT-025`, `INT-028`) |

### 3.4.7 The per-unit design index — the required logic each design must express

This is the table that connects the requirements, the stories, the technical
specification and the design specification for each unit.

| Unit | The required logic its design must express | The states it must define | Design file |
|---|---|---|---|
| `FEAT-01` Landing | the session changes **only** the header CTA — one switch, two states, one layout | 4 theme combinations × 2 personas; the hero's autoplay and its pause; the WebGL fallback | `requirements/FEAT-01-landing-marketing/DESIGN.md` |
| `FEAT-02` Programmes | the filter state is **deep-linkable**; an unknown slug is a 404 | loading skeleton · no-match empty · load failure (distinct from empty) · the info dialog open | `requirements/FEAT-02-programmes/DESIGN.md` |
| `FEAT-03` Learning | every lesson plays for everyone (`DEC-008`); the progress a student records follows their account (`REQ-076`) | playing · buffered · error (missing) · progress saved | `requirements/FEAT-03-learning/DESIGN.md` |
| `FEAT-04` Authentication | validation on blur, submission at form level, the button owns the pending state, **no toast** | field invalid · form refused · submitting · verified · throttled · expired | `requirements/FEAT-04-authentication/DESIGN.md` |
| `FEAT-05` Profile | the dashboard shows **the signed-in student's own record**; the tab is the URL | loading skeleton · error + retry · empty per section · missing-field · optimistic removal with rollback | `requirements/FEAT-05-profile/DESIGN.md` |
| `FEAT-06` E-shop | the cart never loses an item; the quantity never silently reaches 0; the total is the **server's** figure | in cart · empty cart · quantity change · payment pending · payment failed · order placed | `requirements/FEAT-06-eshop/DESIGN.md` |
| `FEAT-07` Contact | the visitor always knows **whether the message was sent**; a bot submission is silently dropped | field invalid · form blocked · honeypot (looks like success) · sending · sent | `requirements/FEAT-07-contact/DESIGN.md` |
| `FEAT-08` Institutional | one statement, one rendering — the seven goals and the supervisor's biography are identical on every surface | static content · the TOC's active section | `requirements/FEAT-08-institutional/DESIGN.md` |
| `FEAT-09` Theming | the rules above are the design; the showcase pages are the proof | 4 theme combinations × every primitive | `requirements/FEAT-09-theming/DESIGN.md` |
| `FEAT-10` Content | official content renders identically wherever it appears; numerals follow the source | the record is missing → a placeholder, never a hole | `requirements/FEAT-10-content-pipeline/DESIGN.md` |
| `FEAT-11` Platform | the design is mostly **refusal**: session expired · rate limited · provider down | 401 + return-to · 429 with a retry-after · 5xx · the operator's order list | `requirements/FEAT-11-platform-backend/DESIGN.md` |

### 3.4.8 Diagrams to produce — technical and design

| # | Diagram | Kind | Available? |
|---|---|---|---|
| 1 | **Package structure** — `src/app` → `src/features/<f>/{pages,components,hooks,data,logic,schema,types}` → `src/components`, `src/lib` | technical | ✅ derivable from the folder tree |
| 2 | **Contract diagram** — the contracts that exist (`EshopContext`, `CartDrawerContext`, `useAuthState`, `useCurrentUser`, `useLessonProgress`, `useProfileData`, `useThemeMode`, `useGenderMode`) | technical | ✅ derivable — the session-destroy and progress-completed contracts do **not** exist, so the diagram documents what is missing |
| 3 | **Runtime interaction** — the current flows: sign-in → session write → header update; lesson play → progress write; cart → checkout → order | technical | ⚠️ the template's slice — anonymous → gated → register → consume → progress → sign out → sign in → progress intact — **cannot be drawn**; 3 of its 8 steps have no implementation |
| 4 | **State machine** — the lifecycle of a data surface | technical | ✅ derivable — and it shows **two** machines today, not one |
| 5 | **Activity diagram** | — | ❌ omitted, per the template |
| 6 | **Screen layouts** — one per entry point, with its regions, its breakpoints and its RTL mapping | design | ✅ each unit's `DESIGN.md` §1 |
| 7 | **State matrix** — entry point × state × error place × persona | design | ⚠️ partially — 13 of 21 addresses today; the states are per-feature and inconsistent (`INT-023`) |
| 8 | **Component map** — need → shared component → action (use / extend / **NEW**) | design | ✅ each unit's `DESIGN.md` §2; the shared gaps are listed once in `FEAT-09` |

### 3.4.9 What the design half cannot decide

The design specification records a design **decision** only where the requirement or
the story already fixes the behaviour. It does not decide:

| Decision | Why not | Owner |
|---|---|---|
| Whether payment exists | a business decision | `INT-004` |
| The operator surface's scope and fields | a product decision | `INT-029` |
| The support matrix and the numeric targets | a measurement decision | `INT-018` |
| Whether the catalogue grows | a content decision | `INT-020` |
| Whether the unreachable landing sections are mounted | a product decision | `INT-022` |
| Whether the learner can mark a lesson complete | a product decision | `INT-008` |
| The accent palette's second language | a content decision | `INT-013` |

Each appears in the unit's `DESIGN.md` §10 **Open design questions** with the
`INT-xxx` that blocks it — so the design half never silently invents an answer.

---

## 3.5 Database design — the data layer

**Goal.** Specify the data the backend must own, so that every requirement which stores
or reads data has a column, a constraint and a rule behind it — derived from **the
requirement, its specification and its story**, never invented independently.

**Output.** `plans/phase-3/DATABASE-DESIGN.md` — the full schema, the per-requirement
data-ownership map, the migration path off `localStorage`, retention and deletion, and
the security rules.

### 3.5.1 The rules that shape the schema

| # | Rule | Why it is in force |
|---|---|---|
| D1 | **Five tables. No more.** `users`, `sessions`, `lesson_progress`, `orders` + `order_items`, `enquiries` | Every `Planned (BE)` requirement in Phase 1 maps onto exactly one of them. A sixth table would mean a requirement nobody wrote |
| D2 | **Content is not data.** Programmes, courses, lessons and products stay in the repository (`DEC-006`) — there is **no** table for them | The catalogue is versioned with the code and is already the source of truth. Moving it to a database would add an editorial role and a migration for no gain |
| D3 | **Soft references to in-repo content.** `lesson_progress.lesson_id` and `order_items.product_id` are **strings**, not foreign keys | The referenced record lives in the bundle, not in the database. A real FK would be impossible; a string that is validated against the catalogue at write time is the honest model |
| D4 | **PII is isolated.** Name, e-mail, phone, Telegram handle, address and the free-text fields live in exactly two tables (`users`, `orders`/`enquiries`) | `REQ-082` (export and delete) can only be honoured if the PII surface is known |
| D5 | **No credential is stored.** `users.password_hash` holds a salted argon2id/bcrypt hash; there is no `password` column | `REQ-071`, `S3` in Phase 1 §11.5 |
| D6 | **The session is server-side.** `sessions` is the only place a session exists; the browser holds an opaque cookie | `REQ-070` |
| D7 | **Every table has an owner feature.** Each table names the `FEAT` that owns it and the requirements that read and write it | Traceability: a requirement must point at a table, and a table must point at requirements |
| D8 | **Progress is upserted, never appended.** `lesson_progress` is one row per (user, lesson) | `REQ-076` — a position is a value, not a history |
| D9 | **Order status is an enum.** `pending → processing → shipped → delivered`, with a timestamp per transition | `REQ-087` — the operator advances it; the buyer reads it |
| D10 | **Nothing is deleted silently.** Account deletion anonymises, it does not erase the rows other records reference | `REQ-082` |

### 3.5.2 The schema — summary

| Table | Rows | Key | Owned by | Requirement | Story | JPA entity |
|---|---|---|---|---|---|---|
| `users` | 1 per registered student | `id` (uuid) | FEAT-04 | `REQ-021`, `REQ-042`, `REQ-071`, `REQ-082` | `US-P1-013`, `US-P2-017`, `US-X-018` | `User` |
| `sessions` | 1 per signed-in device | `id` (opaque, 256-bit) | FEAT-04 | `REQ-030`, `REQ-032`, `REQ-070` | `US-P2-003`, `US-P2-015`, `US-X-015` | `Session` |
| `lesson_progress` | 1 per (user, lesson) | `(user_id, lesson_id)` | FEAT-03 | `REQ-016`, `REQ-076` | `US-P2-002`, `US-P2-016` | `LessonProgress` |
| `orders` | 1 per placed order | `id` (`GH-xxxxxx`) | FEAT-06 | `REQ-047`, `REQ-048`, `REQ-052`, `REQ-075`, `REQ-078` | `US-P2-013`, `US-P2-014`, `US-P2-019`, `US-P1-032` | `Order` + `OrderItem` |
| `enquiries` | 1 per submitted enquiry | `id` (uuid) | FEAT-07 | `REQ-054`, `REQ-057`, `REQ-077` | `US-P1-026`, `US-P1-033` | `Enquiry` |

**The JPA mapping, the soft references and the migration are specified in
`plans/phase-3/DATABASE-DESIGN.md`** — §9 (entities and relations), §5 (the migration off
`localStorage`) and §6 (security, retention and deletion). That document is written for
the Spring Boot application: the `users`/`sessions`/`lesson_progress`/`orders`
relations are real `@ManyToOne` foreign keys, while `lesson_id` and `product_id`
are **soft references** — validated against the catalogue in the API, not
stored as foreign keys, because the catalogue lives in the **frontend** repository
(`DEC-006`).

### 3.5.3 The migration off `localStorage`

The browser is the current de-facto database (§2.5). The design must not orphan the
data a visitor already has — that is the one place where a data store can lose
information.

| Today | Key | Becomes | Note |
|---|---|---|---|
| `mock.users.v1` | `mock.users.v1` | `users` | Passwords are re-hashed on first successful sign-in — the plaintext is discarded and never migrated |
| `mock.session.v1` | `mock.session.v1` | `sessions` | Migrated **on the next sign-in**; a stale session is simply re-issued |
| `mock.profile.v1` | `mock.profile.v1` | `lesson_progress` | The wishlist override has no table (`DEC-008` removed the enrolment concept); the rest of `ProfileData` was static mock and has nothing to migrate |
| `gheras_cart` | `gheras_cart` | — → `order_items` | The cart is **not** a table: it is a live, unsigned-in collection. It merges into the account at sign-in (`REQ-081`) and becomes `order_items` only when an order is placed |
| `gheras_wishlist` | `gheras_wishlist` | — | Same: a browser-scoped list until it merges into the account |
| `gheras:watch:<lessonId>` | `gheras:watch:<lessonId>` | `lesson_progress` | Migrated on sign-in, keyed by the account |
| `gheras_theme`, `gheras_gender` | — | — | **Stays in `localStorage`** — a theme preference is not data, it is a device preference |
| `gheras:thumbs:v1` | — | — | **Stays in the Cache API** — a derived artefact, reproducible on demand |

**Rule:** no `localStorage` key is versioned today, so no migration can be trusted. The
migration is therefore **best-effort and idempotent**, and every failure is silent —
a visitor whose browser data cannot be read simply starts clean. That is recorded
against `INT-008`.

### 3.5.4 What the database design does not decide

| Decision | Why not | Owner |
|---|---|---|
| The database host and the remaining providers | The engine is decided (PostgreSQL); the **host**, the e-mail provider and the payment provider are not | `INT-005`, `INT-004` |
| Whether the catalogue ever moves into the database | `DEC-006` keeps it in the repository | `INT-020` |
| Retention windows for enquiries and sessions | A policy decision, not a schema decision | `INT-011`, `INT-018` |
| Whether payment data is stored at all | `REQ-078` may be dropped entirely | `INT-004` |
| The operator surface's queries | The surface is not scoped yet | `INT-029` |

Each appears in `DATABASE-DESIGN.md` §7 with the `INT-xxx` that blocks it — the schema
never silently invents an answer.

---

## 3.6 Phase 3 exit criteria

| Criterion | State |
|---|---|
| Every feature has a technical specification with all eight items | ✅ 11/11 (SPEC-01…SPEC-10 for the frontend, SPEC-11 for the backend) |
| Every `REQ-xxx` maps to a `SPEC-xxx` and a module | ✅ 61/63 approved map to SPEC-01…10; the 21 `Planned (BE)` requirements map to SPEC-11 (and their domain SPEC); the 2 deferred have neither, by design |
| Every `SPEC-xxx` lists its integration contracts with request/response, timeouts, retries and failure behaviour | ⚠️ **There are almost no integrations to specify** — one outbound `fetch` (thumbnails) and one `mailto:` handoff. The rest of the app has no network surface at all |
| The server layer is specified | ✅ **Now specified** — SPEC-11 defines the handlers, the five tables, and the contracts; it is `Planned`, not built. §3.2.2 and §3.2.3 record the as-built absence |
| The access contract is specified | ✅ **Not needed** — `DEC-008` removed the gate entirely; the principal and the operator authorisation are specified (`REQ-070`, `REQ-084`, `REQ-087`) |
| The session contract is specified | ✅ **Now specified end-to-end** — create (`REQ-070`), destroy (`REQ-032`), httpOnly carriage; expiry remains open with `INT-005` |
| The progress contract is specified | ⚠️ Partial — read and record exist; "list completed" does not → `INT-008` |
| The pending-collection contract is specified | ❌ None → `INT-008` |
| **Every unit draws its UML class diagram, sequence diagram and Postgres ERD** | ✅ 11/11 — `plans/requirements/<unit>/SPECIFICATION.md` §9, §10, §11 (37 Mermaid blocks), plus the whole schema in `phase-3/DATABASE-DESIGN.md` §10 |
| The error taxonomy is specified | ⚠️ Partial — `RegisterResult` is closed; the rest is ad hoc → `INT-023` |
| The import-ban rules are specified **and enforced** | ⚠️ Specified in §3.2.11; **3 of 7 are not enforced** → `INT-023` |
| The diagrams exist | ⚠️ 3 of 4 technical producible from the code (package structure, contracts, state machine); the runtime-interaction diagram cannot be drawn for the template's slice (3 of 8 steps missing); activity is omitted by design |
| The quality baseline is specified **and runs on every merge** | ⚠️ Specified; **nothing runs on a merge** → `INT-014` |
| **Every unit has a UI/UX design specification with all ten sections** | ✅ 11/11 — `plans/requirements/<unit>/DESIGN.md` |
| **The design contract is specified** — tokens, type roles, shape, elevation, motion, the state and error grammar, the a11y baseline, the theming, locale and copy contracts | ✅ §3.4.2–§3.4.6 |
| **Every design links its requirement, its story and its sibling units** | ✅ §3.4.7 — the per-unit design index; each `DESIGN.md` carries the cross-feature awareness table |
| **The states each surface must define are specified** | ⚠️ **13 of 21** addresses have a state row; the vocabularies are per-feature and inconsistent → `INT-023` |
| **The component map names what is missing, not only what exists** | ✅ each `DESIGN.md` §2 marks every need that has **no** component yet — the shared gaps are listed once in `FEAT-09` |
| **The accessibility rules are applied per surface** | ⚠️ Every unit has the checklist, but **no page-level scan exists** and the shared items (a skip link, a toast/banner kit, one skeleton grammar, one dialog primitive) are unresolved → `INT-009`, `INT-023` |
| **The design half decides nothing that is not already decided** | ✅ every open design question names the `INT-xxx` that blocks it (§3.4.9) |

**Phase 3 is complete as a specification of the existing system — technical and
UI/UX.** The gaps are not documentation gaps: they are the absence of a server layer,
a CI gate, a fixed support matrix, and the shared design-system components (a skip
link, a toast/banner kit, one skeleton grammar, one dialog primitive), each recorded
with an `INT-xxx`.
