# Development Plan — Gheras Academy · FEAT-11 Platform, security & data (the backend) (Next.js 16 App Router)

> **Scope.** `FEAT-11` only: the server layer the frontend depends on, plus the product-wide inventory rows and decisions that home here by default (INVENTORY §0, §10, §11.3–§11.5, §12.10). Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §11.2 and the rows named above. PLANS = `plans/old-old-docs/`, current generation.
> **As-built basis.** The working tree on 2026-12-13: HEAD `2115212` plus **uncommitted changes** that change this feature's starting point — `next.config.ts`, `.github/workflows/deploy-pages.yml`, `src/app/shop/orders/page.tsx`, `.gitignore`, `next-env.d.ts`.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US | `plans/old-old-docs/{REQUIREMENTS,SPECIFICATION,USER-STORIES}.md 16-50-00-431.md` |
| F-DESIGN | `plans/old-old-docs/DESIGN.md 16-50-00-428.md` |

**Interpretation / assumptions (confirm before execution):** None of this feature exists. There is no server, no session, no database, no enforcement and no operator surface, in this repository or anywhere referenced from it. The uncommitted working tree goes further than the plan's baseline: it turns the application into a static export for GitHub Pages, which makes server code impossible inside this app. Nothing here is built, and whether to build it is itself an open decision (`INT-069`).

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- The browser is never trusted: every request is validated and authorised on the server (`REQ-084`).
- A second set of validation rules on the server is forbidden — the handlers reuse the same rules (F-SPEC L59).
- The backend is a separate application in its own repository (`DEC-007`, `DEC-010`); the catalogue stays in this one (`DEC-006`).
- No access rule on content (`DEC-008`); nothing is authorised beyond authentication and the operator's role.

**ID conventions** — PH1 L101–113. Next free when written: `INT-069`. This document raises `INT-069`…`INT-073` and homes three product-wide items raised earlier — `INT-033` (`FEAT-01`), `INT-038` (`FEAT-02`), `INT-066` (`FEAT-09`). No `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** This feature is the platform under every other one: real accounts and sessions, persisted orders, progress and enquiries, the security baseline, and the one surface the academy's staff need to run the shop. It is the critical path for every `Planned` requirement in the plan (F-REQ L78–79).
- **Success criterion:** `REQ-079`, `REQ-080`, `REQ-083`…`REQ-087` pass, and the eleven backend requirements owned by other features become buildable. None can be tested today — nothing is built.
- **Out of scope until decided:** payment (`INT-004`); the operator surface's route and fields (`INT-029`); a second language (`INT-013`).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory.* None today. There is no `middleware.ts`, no `route.ts`, no server action and no `error.tsx` anywhere in `src/app/` (F-SPEC L11–13; confirmed against the tree: the only files at the root of `src/app/` are `globals.css`, `page.tsx`, `typescale.css`, `fonts.ts`, `favicon.ico`, `layout.tsx`). The operator surface — `/admin/orders`, scoped by `INT-029` — is not designed and not requested as an entry point yet.

*Feature inventory* — the INVENTORY rows that home here, with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 11.2 | FEAT-11 — platform, security and data (backend) | **Draft** — nothing built | `REQ-070`…`REQ-087` → `INT-069` | none |
| 11.3 | Phone / Telegram login | Draft — homed in `FEAT-04` | `INT-026` | `src/features/auth/config/loginMethods.ts` L4 |
| 11.4 | Root `not-found.tsx` / `error.tsx` | **Draft** — absent | `REQ-086` (web half) → `INT-071` | `src/app/` |
| 11.5 | `sitemap`, `robots`, `manifest`, OpenGraph images, JSON-LD, `metadataBase` | **Draft** — absent | `INT-072` | `src/app/` |
| 10.1 | Feature-based architecture | Implemented | none | `src/features/**`, `src/app/**` |
| 10.2 | Unit testing (Vitest + Testing Library) | Implemented — **two test files** | `US-X-013` | `tests/unit/Button.test.tsx`, `tests/unit/ButtonLink.test.tsx` |
| 10.3 | Visual regression (Playwright) | Implemented — **one spec, Button only** | `INT-066` | `tests/visual/button.spec.ts` + 15 local snapshots |
| 10.4 | Dev-only component showcases | Implemented | none | `src/app/dev/{buttons,inputs}/page.tsx` |
| 10.5 | Type-scale generator and drift check | Implemented — **the check fails** | `REQ-066`; `INT-015` | `scripts/generate-typescale.mjs` |
| 10.6 | Strict TypeScript + ESLint | Implemented | `REQ-064` | `eslint.config.js` L20–34 |
| 10.7 | Same-tab storage event bus | Implemented | `REQ-031` | `src/lib/storageEvents.ts` |
| 10.8 | Route inventory documentation | **Displaced and stale** | `INT-070` | was `documentation/routing.md`; survives only as `plans/old-old-docs/routing.md` |
| 0.1 | Arabic-first RTL application | Implemented | none | `src/app/layout.tsx` |
| 0.2 | Dual Arabic typefaces | Implemented; second font never applied | `INT-027` | `src/app/fonts.ts` |
| 0.3 | M3 type scale as tokens | Implemented; regeneration broken | `REQ-066` | `src/app/typescale.css` |
| 0.4 | Typography primitives | Implemented | none | `src/components/typography.tsx` |
| 0.5 | Design token layer | Implemented; gaps | `INT-012` | `src/app/globals.css` |
| 0.6 | Academy identity module | Implemented; broken on `/supervisor` | `REQ-061`; `INT-062` | `src/lib/academy.ts` |
| 0.7 | Social-channel registry | Implemented; community links outside it | `REQ-067`; `INT-067` | `src/lib/academySocial.ts` |
| 0.8 | Storage event bus | Implemented | `REQ-031` | `src/lib/storageEvents.ts` |
| 0.9 | Reduced-motion support | Implemented; not in the hero | `INT-035` | `src/features/landing/hooks/usePrefersReducedMotion.ts` |
| 0.10 | Responsive layout switching | Implemented | none | `src/features/landing/hooks/useMediaQuery.ts` |
| 0.11 | Latin-digit number localisation | Implemented | none | `src/features/profile/utils/format.ts` |
| 0.12 | Reveal-on-scroll animation | Implemented | none | `src/features/landing/hooks/useReveal.ts` |
| 0.13 | SEO metadata on routes | Implemented — 11 of 21 addresses | `INT-072` | `src/app/**/page.tsx` |
| 0.14 | 404 boundaries | Implemented — two segment boundaries; root absent | `INT-071` | `src/app/programs/not-found.tsx`, `src/app/shop/product/[id]/not-found.tsx` |

Rows from §12: 12.10 (test coverage thin) → `INT-009`, `INT-014`. The other §12 rows are homed in the feature each defect belongs to.

*The uncommitted working tree, as it bears on this feature* (all unstaged; HEAD is still `2115212`):

| Change | Where | Consequence |
|---|---|---|
| `output: "export"` | `next.config.ts` L20 | the app is a static site; no middleware, route handler or server action can exist in it |
| `trailingSlash: true` | `next.config.ts` L24 | deep links resolve to directory indexes |
| `basePath = "/gears-new-front-website"` in production | `next.config.ts` L13 | the site is served from `https://mostafaamer-dev.github.io/gears-new-front-website/` |
| `images.unoptimized: true` | `next.config.ts` L31 | the image optimizer is off; every image ships as the original file |
| Deploy workflow | `.github/workflows/deploy-pages.yml` | on push to `master`: `npm ci`, `npm run build`, deploy `./out` — **no lint, typecheck or test step** |
| `/shop/orders` | `src/app/shop/orders/page.tsx` L13–17 | a client `router.replace('/profile?tab=orders')` instead of a server `redirect()` |
| `.gitignore` | — | gains `out`; still no `.env*` rule (`REQ-080`) |

`firebase.json` also remains in the repository root, so two deployment configurations coexist.

*Data & content inventory.* No table and no store exist. Browser state is the only persistence in the product: `mock.users.v1`, `mock.session.v1`, `mock.profile.v1`, `ghiras_cart`, `ghiras_wishlist`, `gheras:watch:*`, `gheras:watch:mode`, the Cache API bucket `gheras:thumbs:v1`, `gheras_theme`, `gheras_gender` — nine `localStorage` keys under three naming schemes (`mock.`, `gheras:`, `gheras_` / `ghiras_`), none versioned (F-SPEC L117). Planned tables — `users`, `sessions`, `lesson_progress`, `orders` + `order_items`, `enquiries` — are owned by their capability features (F-REQ L41–48).

*Content readiness* (PH1 L278–291): not applicable — the one new copy surface is the e-mail templates, which must use approved Arabic strings from one module (F-SPEC L104–108).

*Planning inputs* — PH1 L293–306.

**3. Audience & goal analysis — personas** (PH1 L329–376) — this is the only feature that serves all three.

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول | **Persona 3** (`US-O-xxx`) — operator |
|---|---|---|---|
| Who | A prospective student | A registered student | An academy employee who fulfils shop orders and keeps the platform healthy |
| Primary goal here | Be protected without noticing | Own their session, progress and orders | "What do I have to do today, and is the platform healthy?" |
| Capabilities | None visible | Planned: sign-out, cross-device progress, order history, account management | **All Planned**: advance order statuses (`REQ-087`), secrets (`REQ-080`), backups (`REQ-085`), alerting (`REQ-086`) |
| Key question | "Is my data safe here?" | "Is this really mine, and can I end it?" | — |

**Persona rules.** One persona tag per story ✅. No capability is gated (`DEC-008`). Entitlements are additive **only once the backend lands**; PH1 L371 says persona 2 gets nothing extra today, which the code contradicts — the landing hides its continue-learning rail from guests (`INT-032`, `FEAT-01`). Persona 3's surface is scoped by `INT-029`.

**4. Support matrix** — by reference: PH1 L380–403. Unapproved (`INT-018`); the Node version is unpinned there, while the workflow uses Node 22 (`.github/workflows/deploy-pages.yml` L27).

**5. Constraints** — by reference: PH1 L407–429. New constraint, as built: **static export** — nothing that needs a server may be added to this app.

**6. Integration path classification** (PH1 L433–465; F-SPEC L80–90)

| Capability | Path | Provider | As built | Notes |
|---|---|---|---|---|
| Database | external API | PostgreSQL, host undecided | nothing | `DEC-007`; `INT-005` |
| E-mail (OTP, acknowledgements, order confirmation) | external API | undecided | nothing | `INT-005` |
| Payment | external API | undecided — may be dropped | nothing | `INT-004` |
| Error monitoring | external service | undecided | nothing | `INT-009` |
| Media hosting | external origins | undecided | 51 lessons on outside origins | `INT-003` |

**Five business-critical integrations with no provider.** This is the largest Phase 1 gap in the product.

**7. Scope baseline** — by reference: PH1 L469–482. Unsigned; blocked by `INT-016` (roles), `INT-017` (cost), `INT-024` (change control) (LOG L165).

**8. Change-control note** — by reference: PH1 L486–498. The only mechanisms are the log and the repository's git read-only rule (`INT-024`).

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — all 18 backend requirements are catalogued here because they are one platform; seven are owned by this feature (PH1 L638–651).

| ID | Statement | Owner | Pri | Personas | Story | As-built status |
|---|---|---|---|---|---|---|
| REQ-079 | Security headers (CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`) are applied to every response via middleware | FEAT-11 | P0 | P1, P2 | US-X-019 | **Draft** — `INT-069`, `INT-073` |
| REQ-080 | Secrets are supplied by environment configuration that is never committed; `.gitignore` gains an `.env*` rule and the tracked key is rotated | FEAT-11 | P0 | operator | US-O-002 | **Draft** — `INT-069`, `INT-011` |
| REQ-083 | Every state-changing request is protected against CSRF | FEAT-11 | P0 | P1, P2 | US-X-019 | **Draft** — `INT-069` |
| REQ-084 | Every request is validated and authorised on the server; client-side validation remains a convenience, never the gate | FEAT-11 | P0 | P1, P2 | US-X-017 | **Draft** — `INT-069` |
| REQ-085 | The database has scheduled backups and a documented, tested restore procedure | FEAT-11 | P1 | operator | US-O-003 | **Draft** — `INT-069` |
| REQ-086 | Server errors are captured by an error-monitoring service with alerting; the route-level boundary (`error.tsx`) renders a designed fallback | FEAT-11 | P1 | P1, P2 | US-O-004 | **Draft** — `INT-069`, `INT-009`; the web half can be built now (`INT-071`) |
| REQ-087 | An operator can view placed orders and advance a status (`pending → processing → shipped → delivered`), and the buyer sees the current status | FEAT-11 | P1 | operator | US-O-001 | **Draft** — `INT-069`, `INT-029` |

Owned elsewhere, all **Draft**: `REQ-070`…`073` (`FEAT-04`), `REQ-076` (`FEAT-03`), `REQ-075`, `REQ-078`, `REQ-081` (`FEAT-06`), `REQ-077` (`FEAT-07`), `REQ-082` (`FEAT-05`). Each is carried in its own feature document with the intake item that blocks it.

*Glossary* (PH1 L679–699): **Principal** — `{ id, email, role }`, resolved from `users` + `sessions`. **Operator / staff role** — the seeded `staff` role that will gate the operator surface. **Static export** — `next build` writing a fully static site to `./out`, with no server at runtime. **`gears-academy-api`** — the planned Spring Boot application (`DEC-007`). **Typed API client** — the planned `src/lib/api/client.ts`; not built.

**10. Access & entitlement model** (PH1 L703–763)

| # | Capability | Persona 1 | Persona 2 | Operator | Gate |
|---|---|---|---|---|---|
| 1 | Every page and every lesson | Full | Full | Full | Public (`DEC-008`) |
| 2 | Account, progress, wishlist, orders | Not available | Not available | — | planned — session |
| 3 | Operator surface | Not available | Not available | Not available | planned — `staff` role (`REQ-087`) |

As built there is no gate at all: `/profile` renders the same mock student to everyone (`INT-006`).

**11. Non-functional requirements** — targets by reference PH1 L767–861. As built, the security and privacy targets are entirely unmet: no security headers, cleartext passwords, a client-readable session, credentials shipped in the bundle, no rate limiting, a tracked key and no `.env*` rule (LOG L139).

**12. Traceability rules** — PH1 L865–876. Here: 18 `REQ` → 20 `US` (6 of this feature's own, 14 shared with `FEAT-03`…`FEAT-07`) → `FEAT-11` → `SPEC-11` → tests (all 🔧 except one `manual:`); none written, because nothing is built.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 18 of 18 |
| Personas and access model defined | ✅ on paper |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` on a business-critical integration | ❌ **Unmet — five business-critical integrations have no provider** (`INT-003`, `INT-004`, `INT-005`, `INT-009`) |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
Six stories of this feature, verbatim from F-US. All are **Draft** — nothing is built — and each is carried under `INT-069`.

**Persona 1 — `US-P1-xxx`** — N/A — no persona-1 story of its own; `US-P1-032` and `US-P1-033` are shared with `FEAT-06` and `FEAT-07`.

**Persona 2 — `US-P2-xxx`** — N/A — no persona-2 story of its own; `US-P2-015`…`020` are shared with `FEAT-03`…`FEAT-06`.

**Cross-persona — `US-X-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-X-017 | As a user, I want every privileged action checked on the server, so that bypassing the interface does not bypass the rules. | G: a request for a privileged resource / W: it is sent directly, without the interface / T: the server still refuses it unless the principal is entitled; client-side gating alone never grants access; same for both personas | P0 | REQ-084 · FEAT-11 | 🔧 e2e serverAuthorisation | **Draft** — `INT-069` |
| US-X-019 | As a user, I want the platform's standard protections in place, so that the site is not trivially attackable. | G: any response / W: its headers are read / T: the security headers are present; and given a state-changing request without the session's proof / W: it is sent / T: it is refused as cross-site; same for both personas | P0 | REQ-079, REQ-083 · FEAT-11 | 🔧 e2e headersAndCsrf | **Draft** — `INT-069`, `INT-073` |

**Persona 3 — `US-O-xxx`** (operator)

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-O-001 | As an operator, I want to see new orders and advance their status, so that buyers receive what they paid for. | G: orders exist / W: I open the operator surface / T: I can list them and advance a status from pending through processing and shipped to delivered; and the buyer's tracking view then shows the new status | P1 | REQ-087 · FEAT-06, FEAT-11 | 🔧 e2e orderFulfilment | **Draft** — `INT-069`, `INT-029` |
| US-O-002 | As an operator, I want secrets to live in configuration that is never committed, so that credentials do not leak through the repository. | G: the platform needs a secret / W: the repository is inspected / T: no secret file is tracked — an `.env*` rule ignores it — and every secret is supplied by the environment | P0 | REQ-080 · FEAT-11 | 🔧 secrets | **Draft** — `INT-069`, `INT-011` |
| US-O-003 | As an operator, I want the data backed up on a schedule and restorable, so that a failure does not lose students' records. | G: the database holds account, progress and order data / W: a backup runs on its schedule / T: a restore procedure has been executed at least once and reproduced the data | P1 | REQ-085 · FEAT-11 | manual:<reason> | **Draft** — `INT-069` |
| US-O-004 | As an operator, I want server errors captured and alerted, so that I learn about a failure before a student reports it. | G: the server raises an error / W: it is handled / T: it is captured by the monitoring service with enough context to diagnose, and an alert reaches the operator | P1 | REQ-086 · FEAT-11 | 🔧 e2e errorCapture | **Draft** — `INT-069`, `INT-009` |

#### 2.3 Per-feature specification
- **Purpose.** Give the frontend a server to trust: real accounts, real sessions, real orders, real progress, and delivery for the enquiry form — with the security baseline the template demands (PH2 L1265–1267).
- **Related stories.** `US-P1-032`…`033`, `US-P2-015`…`020`, `US-X-014`…`019`, `US-O-001`…`004` (PH2 L1269–1270).
- **Business rules and validations.** Every request is validated and authorised server-side; passwords exist only as salted hashes; the session is an `httpOnly` cookie; auth attempts are rate-limited; orders, progress and enquiries are persisted; the cart and wishlist merge into the account at sign-in; **there is no access rule** (`DEC-008`) (PH2 L1272–1280).
- **Application flows.** *Main:* the client calls the API → validate → authorise → commit → respond. *Alternate:* an anonymous checkout is completed, then the cart merges at sign-in. *Exception:* validation, authorisation or provider failure → a typed error mapped to the frontend's field / form / section places (PH2 L1282–1287).
- **Interfaces and dependencies.** Entry points: the API's endpoints plus a minimal operator surface (`INT-029`). Data: five tables. Integrations: e-mail, payment, error monitoring. *Behaviour per persona:* the operator surface requires the `staff` role; every other endpoint behaves identically for a guest and a signed-in student (PH2 L1289–1297).
- **Non-functional notes.** Security headers via the API's filter chain; CSRF protection; scheduled backups with a tested restore; the shared lifecycle `received → validated → authorised → committed → failed(…)`.
- **Open questions.** `DEC-007` is decided; `INT-003`, `INT-004`, `INT-005`, `INT-009`, `INT-029` are open, and `INT-069`…`INT-073` are raised here.

#### 2.4 Feature index and sizing
`FEAT-11` — cross-cutting + operator surface · 3 personas · 3 integration buckets · 9 stories (+10 shared with `FEAT-03`…`FEAT-07`) · size **L** (PH2 L1328).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-079 | US-X-019 | FEAT-11 | SPEC-11 | every response | 🔧 e2e headersAndCsrf |
| REQ-080 | US-O-002 | FEAT-11 | SPEC-11 | — | 🔧 secrets |
| REQ-083 | US-X-019 | FEAT-11 | SPEC-11 | every write | 🔧 e2e headersAndCsrf |
| REQ-084 | US-X-017 | FEAT-11 | SPEC-11 | every endpoint | 🔧 e2e serverAuthorisation |
| REQ-085 | US-O-003 | FEAT-11 | SPEC-11 | — | manual |
| REQ-086 | US-O-004 | FEAT-11 | SPEC-11 | every route | 🔧 e2e errorCapture |
| REQ-087 | US-O-001 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | `/admin/orders` | 🔧 e2e orderFulfilment |

The eleven requirements owned elsewhere are traced in their own feature documents; each names `FEAT-11` as its second feature (PH2 L1398–1413). No orphan requirement, story or entry point on paper. The operator surface has no entry point until `INT-029` is decided.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ 18 of 18 |
| Every entry point covered | ⚠️ the operator surface is uncovered — `INT-029` |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test can be written against code that does not exist** |
| Every persona's behaviour stated for every capability | ✅ three personas stated |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
The frontend stack is shared by reference: PH3 L38–58. The backend stack is **specified, not built** — by reference: PH3 L60–73 (`DEC-007`: Java 21 LTS, Spring Boot 3.x, Spring Security, Spring Data JPA, Bean Validation, Flyway, PostgreSQL, Gradle, JUnit 5 + Testcontainers). Compliance for the frontend: `zod` is imported and undeclared (`INT-016`). Selection process: N/A for the frontend. Fallback rule invoked five times — database host, e-mail, payment, error monitoring and media hosting have no provider (`INT-005`, `INT-004`, `INT-009`, `INT-003`).

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548 and the data design PH3 L883–963. Feature delta — nothing is built; what the plan specifies:
- **Execution model.** Two applications in two repositories (`DEC-007`, `DEC-010`), joined by an OpenAPI document consumed by a typed client. **As built the web app is a static export**, which is consistent with `DEC-007` and contradicts PH1 L653–654, which still describes "route handlers and server actions" inside the Next.js app → `INT-070`.
- **Web-side obligations** (F-SPEC L26–28): the `error.tsx` / `global-error.tsx` boundaries and the typed API client `src/lib/api/client.ts`. **Neither exists**: `src/lib/` holds only `academy.ts`, `academySocial.ts` and `storageEvents.ts`.
- **Domain model this feature contributes** (F-SPEC L36–44): the principal, the absence of an access rule, the closed error taxonomy (`validation`, `authorisation`, `notFound`, `rateLimited`, `provider`, `unknown`), the shared status model that replaces the app's eight vocabularies (`INT-023`), and the operator role.
- **Cross-cutting handler rules** (F-SPEC L55–66): Bean Validation on the API; server-side authorisation; server-side totals; rate limiting per account and per IP; double-submit CSRF; security headers; typed errors; JSON against the OpenAPI document.
- **Session contract** (F-SPEC L68–78; `DEC-009`): an opaque 256-bit token in an `httpOnly; Secure; SameSite` cookie. `DEC-009` assumes both applications share one registrable domain (`app.gheras.academy` and `api.gheras.academy`). **The uncommitted deployment puts the frontend on `mostafaamer-dev.github.io`**, a different registrable domain — by `DEC-009`'s own clause the cookie would need `SameSite=None` and CSRF defence becomes mandatory → `INT-070`.
- **Diagrams.** By reference: F-SPEC L125–362 and the data design PH3 L883–963.

#### 3.3 Per-feature technical specification (SPEC-11 — PH3 L704–716, F-SPEC)

1. **Entry points & access.** None today. Specified: the API's security filter chain, every controller, `POST /api/admin/orders/:id/status` (staff only), the controller advice, the monitoring service, the backup schedule, the environment.
2. **Data & domain model.** No table owned; the six tables are owned by the capability features and specified in the data design.
3. **Server contracts.** None built. Per-unit handlers are specified in `FEAT-03`…`FEAT-07`.
4. **Session & entitlement model.** A `localStorage` blob that anyone can read and write; no expiry, no destruction. Specified: the cookie session above. No access rule (`DEC-008`). Enforcement point when built: the Spring Security filter chain.
5. **Integration contracts.** None. Five providers undecided.
6. **State model.** Eight ad-hoc vocabularies; `empty` and `offline` exist nowhere (`INT-023`). Specified: `received → validated → authorised → committed`, with `failed(validation | authorisation | provider)`.
7. **Content & copy sources.** None today; the e-mail templates are the one new copy surface.
8. **Gaps and conflicts.** The ten rows of F-SPEC L110–123 stand. New in this pass: the static export and its three consequences (`INT-070`), the missing web-side boundaries (`INT-071`), the missing typed client (carried under `INT-069`), and `REQ-079` as written being unsatisfiable for the static site (`INT-073`).

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-11 — a specification with no implementation |
| Entity and entry-point inventories reconcile with Phase 1 | ❌ Unmet — PH1 L653–654 describes a server inside this app; the app is a static export (`INT-070`) |
| Every gated capability has a server-side enforcement point | ⚠️ named on paper (the filter chain); none exists |
| Stack, licences and version pins recorded and compliance-checked | ⚠️ frontend only; `INT-016`, `INT-019` open; the backend stack is unverified because it is unbuilt |
| Zero unexplained gaps | ❌ Unmet — ten existing plus five new |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31: the default answer is "backlog"; a closed set of destinations; no decision without a cost; one intake, one log.
- **Intake form (every request).** what · why now · requester · cost of not doing it. Log line: `INT | phase | type (A–G) | request | rationale | affects | destination | status` (LOG L50–68, L127–128).
- **Question trees by request type.** LOG L85–98. The project's letters are **A** capability · **B** user-visible behaviour · **C** architecture · **D** visual · **E** verification · **F** dependency · **G** official copy (LOG L33–46). The template's trees use the same letters for different meanings; every new item in these eleven documents uses the project's → `INT-033`.
- **Routing destinations.** LOG L33–46 — a closed set of seven.
- **Governance rules.** Freeze gates G1–G3, none closed (LOG L72–81); one line per decision; the Phase 5 orphan check.
- **Wiring into the other phases.** LOG L208–216.

**Standing decision.** `INT-001` — "this plan documents the existing implementation… anything the code lacks is recorded as `Deferred`, never written as if implemented" — is what these eleven documents applied. Its status is "decided in principle; confirm at intake" (LOG L129).

**Intake table for FEAT-11 and the product-wide items.** Existing requests are quoted verbatim from LOG L129–157.

| INT | Origin | Type | Request | As built | Destination | Status |
|---|---|---|---|---|---|---|
| INT-001 | existing | A | Record the standing decision: this plan documents the existing implementation. | applied by this generation run | Phase 1 interpretation | Open — decided in principle; confirm at intake |
| INT-003 | existing | C | Decide who hosts the lesson video. | 51 lessons on outside origins | Phase 1 §6 | Open |
| INT-004 | existing | A | Decide whether payment is in scope. | the shop has no payment step | Phase 1 §6 | Open |
| INT-005 | existing | C | Choose the remaining providers: the database host, the transactional-email provider, and the session lifetime. | nothing chosen | Phase 1 §6 + Phase 3 §3.1.6 | Open — approach decided |
| INT-008 | existing | C | Decide whether progress and collections are account-scoped. | nine unversioned `localStorage` keys | Phase 1 §10 + Phase 3 §3.2.5 | Open |
| INT-009 | existing | E | Decide the verification gates for analytics, error monitoring and accessibility scanning. | no monitoring, no `error.tsx`, no scan | Phase 5 | Open |
| INT-010 | existing | A | Add sign-out. | none exists | Phase 1 §9 + Phase 2 | Open |
| INT-011 | existing | C | Set the security baseline. | cleartext passwords; credentials in the bundle; a tracked key; no `.env*` rule | Phase 1 §11.5 + Phase 5 | Open |
| INT-013 | existing | A | Decide the language scope. | unused `*En` fields remain | Phase 1 §1 | Open |
| INT-014 | existing | E | Choose the deployment target and stand up CI. | **target chosen in the working tree, uncommitted; no CI gates** | Phase 3 §3.2.8 + Phase 5 | Open — half addressed → `INT-070` |
| INT-016 | existing | F | Clean the dependency manifest. | `zod` undeclared | Phase 3 §3.1 | Open |
| INT-017 | existing | A | Approve a cost model. | none | Phase 1 §7 | Open |
| INT-018 | existing | E | Fix the support matrix and the numeric accessibility and performance targets. | unapproved | Phase 1 §4 | Open |
| INT-019 | existing | F | Record the licence and advisory position. | no record | Phase 1 §5 | Open |
| INT-023 | existing | E | Adopt one shared state model and one error taxonomy, and enforce the import bans. | eight vocabularies | Phase 3 §3.2 | Open |
| INT-024 | existing | A | Decide the change-control mechanism. | only this log and the git read-only rule | Phase 1 §8 | Open |
| INT-029 | existing | A | Scope the operator surface (`/admin`). | undesigned | Phase 1 §3 + Phase 3 SPEC-11 | Open |
| INT-033 | raised in `FEAT-01` | C | **Homed here.** Decide which A–G labelling governs new intake items: the template's question trees or the project log's. | every new item uses the log's | Phase 3 | Open — recommended default: the log's letters |
| INT-038 | raised in `FEAT-02` | C | **Homed here.** One canonical address per page: no address has `alternates.canonical` or `metadataBase`; the course route resolves two URL shapes. | confirmed: neither exists in `src` | Phase 3 | Open — recommended default: slug form canonical, numeric form redirected |
| INT-066 | raised in `FEAT-09` | E | **Homed here.** Correct the verification record and decide where baselines live: `tests/` is gitignored, so no snapshot is committed; 15 exist for Button; none for Input. | confirmed | Phase 5 | Open — recommended default: move the specs and snapshots out of the ignored path |
| INT-069 | **new** | A | Approve, defer or drop the build of this feature. Eighteen backend requirements and twenty stories depend on it; five providers are undecided; none of the code exists. | `REQ-070`…`REQ-087`; INVENTORY 11.2 | Phase 1 §7 — scope baseline | Open — recommended default: defer until `INT-004` and `INT-005` are decided; publish the site as the static demo it is, with its demo affordances labelled |
| INT-070 | **new** | C | Record the static-export decision and its consequences, and close the deployment half of `INT-014`. Uncommitted: `output: "export"`, `trailingSlash`, a production `basePath`, `images.unoptimized` (`next.config.ts` L13–31); a deploy workflow with no quality gates (`.github/workflows/deploy-pages.yml`); `/shop/orders` turned into a client redirect. PH1 L653–654 still describes a server inside this app; `DEC-009` assumes a shared registrable domain that GitHub Pages breaks; `documentation/routing.md` is displaced; `firebase.json` remains. | every feature; INVENTORY 10.8 | Phase 1 §5 + Phase 3 §3.1 | Open — recommended default: record a `DEC` for GitHub Pages, add lint / typecheck / test steps to the workflow, and re-verify `DEC-009` |
| INT-071 | **new** | A | Add the root `not-found.tsx`, `error.tsx` and `global-error.tsx` boundaries. They are absent, so an unknown address outside two segments shows the framework's default page and an uncaught render error shows the framework's default screen. This is the web half of `REQ-086` and needs no backend. | `REQ-086`; INVENTORY 11.4, 0.14 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: build them now, branded |
| INT-072 | **new** | E | Decide the discoverability package for a site served under a base path: `metadataBase`, `sitemap`, `robots`, `manifest`, preview images and structured data are all absent. | INVENTORY 11.5, 0.13; PH1 L799–810 | Phase 1 §11.3 + Phase 5 | Open — recommended default: `metadataBase` and `sitemap` first |
| INT-073 | **new** | B | Re-word `REQ-079` for the chosen host. It requires security headers "on every response via middleware"; the static site has no middleware and a static host sets no response headers. | `REQ-079`, `US-X-019`; F-SPEC L18 | Phase 1 §9 + Phase 2 | Open — recommended default: headers on the API's filter chain; a CSP via `<meta>` for the static pages |

All 28 open items of the log affect this feature; the ones not tabulated above are carried in the feature document that owns their subject.

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅ (no gate is closed); approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

Nothing in this feature has a surface today. The product-wide design-system verdict is in `FEAT-09`; PH4 owns the audit.

1. **Identity audit** — by reference: PH4 L55–159. The error pages do not exist to brand (`INT-071`); whether they should carry the academy's identity is open (F-DESIGN L231).
2. **Audience & goal alignment** — PH4 L161–173. A third persona arrives with this feature; the operator surface's density is undecided (`INT-029`).
3. **Theming strategy** — PH4 L177–205. The CSP that `REQ-079` introduces must whitelist the inline `ThemeScript` (F-SPEC L119).
4. **Design tokens** — PH4 L209–249; unchanged by this feature.
5. **Component mapping** — PH4 L253–295. The operator surface needs a table and a status control that do not exist; F-DESIGN L60–75 specifies them.
6. **Platform adaptation rules** — PH4 L299–313; unchanged.
7. **Assets & fonts** — PH4 L317–328. **The uncommitted export switches the image optimizer off** (`next.config.ts` L31): every image now ships unoptimised, with no size policy (`INT-012`) → `INT-070`.
8. **Accessibility & localisation** — PH4 L332–355. The operator surface's language is open (F-DESIGN L227 → `INT-013`).
9. **Surface states and how errors are shown** — PH4 L359–402. The server-driven states — session expiry, offline, a failed payment — have no design (F-DESIGN L44–58, L107–124).
10. **Design proof** — PH4 L405–424. No proof exists for any surface; the e-mail templates are not proven either (F-DESIGN L230 → `INT-009`).

F-DESIGN's seven open design questions (L225–231) route to `INT-029`, `INT-013`, `INT-005`, `INT-009` and `INT-012`.

**Exit criteria** (product level):

| Criterion | State |
|---|---|
| Token layer implemented | ⚠️ colour and elevation yes; spacing, radius, iconography and motion no (`INT-012`) |
| Proof surfaces correct in every theme and direction | ❌ Unmet — no proof exists |
| Tokens and component map approved | ❌ Unmet — `INT-012` |
| Every entry point has a state × error-place × persona row, every gap marked | ✅ on paper (PH4 L359–402); the server-driven states are undesigned |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; F-REQ, F-SPEC, F-US, F-DESIGN; the implementation; **the backend application does not exist**.
- **Conformance matrix** (PH5 §2.3): `REQ-079`, `080`, `083`, `084`, `085`, `086`, `087` — all 🔧 **Planned**; nothing to verify.

- **Machine-checked evidence in the whole product, as built** — correcting INVENTORY §10 and §12.10 (`INT-066`):

| Gate | As built |
|---|---|
| Unit | two files, `tests/unit/Button.test.tsx` and `tests/unit/ButtonLink.test.tsx`; `tests/unit/auth/` and `tests/unit/theme/` are empty directories |
| Story-driven E2E | none — `tests/e2e/` is an empty directory |
| Visual regression | one spec, `tests/visual/button.spec.ts`, with 15 snapshots that exist only on this machine; no `input.spec.ts`; `tests/visual/input.spec.ts-snapshots/` is empty |
| Accessibility | no scan; `@axe-core/playwright` is installed and never imported (PH4 L346) |
| Performance | no budget, no gate; images unoptimised (`INT-070`) |
| CI | a deploy workflow with no lint, typecheck or test step (`.github/workflows/deploy-pages.yml` L30–34) |
| Licence and advisory | no record (`INT-019`) |

- **Definition of Done** (PH5 §3): lint ✅ · typecheck ✅ · unit ❌ · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**, for this feature and for every other one.
- **Dependency verification.** `zod` undeclared (`INT-016`); no advisory record (`INT-019`).
- **Capability verification.** N/A — no integration is built.
- **State-transition verification.** N/A — the shared lifecycle is not implemented.
- **Security and privacy verification.** Entirely unmet (`INT-011`).
- **Discoverability verification.** No canonical address, no sitemap, no robots, no preview data, no structured data (`INT-038`, `INT-072`).
- **Content verification.** See `FEAT-08` and `FEAT-10`.
- **Accessibility conformance review.** Not performed.
- **Intake check.** Every `INT-xxx` raised or cited across the eleven documents has a destination: `INT-001`…`INT-029` in the log, `INT-030`…`INT-074` in these documents (`INT-074` was raised by the correction pass recorded in `FEAT-05`).

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 7; 2 of 86 requirements in the product partly verified, on one component |
| Traceability matrix has no orphans | ✅ on paper |
| Every release blocker clear | ❌ **Unmet — five blockers open:** accessibility, a lesson that fails to play, security on a core journey, a divergent official statement, an unresolved `none` on a business-critical integration |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** Technical lead, requirements analyst, product owner, security owner, content owner, designer, QA — all collapse onto the human owner in a single-maintainer repository (LOG L102–117). The operator is the academy's staff; whether that persona is approved is `INT-029`.
- **Risk register, product level** (the template's six categories):

| Risk | Where it is already realised | Routed |
|---|---|---|
| Building on an assumption | the plan states things the code contradicts in nine places: goals on the landing, the lock removal, the URL state, the contact channels, the supervisor's source, the cart key, the currency, the visual baselines, and this feature's own existence | `INT-031`, `INT-041`, `INT-042`, `INT-060`, `INT-062`, `INT-056`, `INT-057`, `INT-063`, `INT-066`, `INT-068` |
| Conformance verified by humans only | two unit tests on one component; no page scanned; no snapshot committed | `INT-009`, `INT-014`, `INT-066` |
| Cross-feature inconsistency | official strings re-typed; two stores over one key; two `SOCIAL_LINKS`; nine unversioned storage keys | `INT-062`, `INT-025`, `INT-056`, `INT-008` |
| Transaction or entitlement failure | an order lost on navigation; a reset that stores nothing; eight lessons locked against a recorded decision | `INT-007`, `INT-045`, `INT-041` |
| Security and privacy exposure | cleartext passwords, a client-readable session, credentials in the bundle, no rate limiting, a tracked key | `INT-011`, `INT-005` |
| A provider with no credible path found late | database, e-mail, payment, monitoring and media hosting all undecided | `INT-005`, `INT-004`, `INT-009`, `INT-003` |

- **Specific to this feature:** the backend is the critical path for twenty stories and nobody has decided to build it (`INT-069`); the deployment target was chosen without recording it, and it invalidates two recorded assumptions (`INT-070`, `INT-073`); and **`plans/` is untracked**, so the plan and these eleven documents are not committed anywhere.

**For FEAT-11 nothing is built: no server, no session, no store, no enforcement, no operator surface. The working tree has meanwhile made this app a static site on GitHub Pages, which settles where the server cannot live and leaves five providers, the operator surface and the decision to build at intake. Each is routed, with eighteen existing and five new intake items plus three homed here; none is decided here.**
