# Decision Intake & Routing — `intake/INTAKE-LOG.md`

**Project:** أكاديمية غراس العلم (Gheras Academy) — `gears-new-front-website`
**Authority:** every decision that changes a requirement, a story, a specification, a
token, or a dependency passes through this log. The default destination is the
backlog; a "yes" must state what slips.

**Goal.** Own every decision that is still open and route it — so that no decision is
made twice, and none is made silently.

**Outputs — the targeted documents this phase produces:**

| Output | Path | Contents |
|---|---|---|
| The decision log | `plans/intake/INTAKE-LOG.md` (this file) | 28 open items with type, destination, rationale and a blocked-by map, plus the decision register (`DEC-001`…`010`) |
| The phase documents it updates | `phase-1` … `phase-5`, and `requirements/<unit>/` | every closed item updates the phase document that referenced it, **in the same change** — no drift |
| The gaps it blocks | — | an item that stays open **blocks** the phase criterion it appears against, and Phase 5 reports it as `Blocked`, not as a failure |

**Downstream.** Every phase reads this log; nothing else records a decision.

---

## Purpose

This log is the single place where a change of direction is recorded. It exists so that
the six phase documents stay true, and so that no decision is made twice in two places.

It is **not** a task tracker, and it is **not** a backlog. Items that need work but no
decision are tracked elsewhere; items here are decisions that are **waiting**.

---

## Closed-set routing

Every request that touches the product is routed to exactly one destination. The
request type determines the destination; the destination determines who decides.

| Type | What it is | Destination | Decision-maker |
|---|---|---|---|
| **A** | A new capability or a change to a requirement | Backlog → Phase 1 requirements | PO |
| **B** | A change to a user-visible behaviour | Backlog → Phase 2 stories | PO + TL |
| **C** | A change to the architecture, a contract, or the mandated stack | Phase 3 technical specification | TL |
| **D** | A visual or interaction change | Phase 4 design system | Designer |
| **E** | A new verification gate, or a change to what "done" means | Phase 5 verification report | QA + TL |
| **F** | A new dependency, a version change, or a licence question | Phase 3 §3.1 + licence register | TL |
| **G** | A change to official copy or to the content pipeline | Content pipeline (`FEAT-10`) | Content owner |

---

## Log line format

```
INT-xxx | date | requester | type (A–G) | destination | approver | rationale | cost
```

| Field | Meaning |
|---|---|
| `INT-xxx` | Sequential identifier. **Never reused.** |
| `date` | The day the request entered the log |
| `requester` | Who asked |
| `type` | A–G, from the routing table above |
| `destination` | Where the decision lands |
| `approver` | Who decides; `-` while open |
| `rationale` | Why the decision is needed, in one sentence |
| `cost` | What it displaces or delays; `-` while open |

**Closed items** additionally record the **outcome** and the **date**, and every phase
document that referenced the `INT-xxx` is updated in the same change.

---

## Freeze gates

| Gate | When | Rule |
|---|---|---|
| **G1 — Phase 1 freeze** | After the Phase 1 scope baseline is signed | A new requirement may be added only if it displaces an existing one, stated in the log |
| **G2 — Phase 4 design proof** | After the design proof is recorded | Only forced changes (a defect, a security fix, an accessibility blocker) may enter the plan |
| **G3 — Release freeze** | Before a production wave | Only a release blocker may enter; everything else waits |

**Current state:** no gate is closed. The Phase 1 baseline is recorded but unsigned
(`INT-016`, `INT-017`).

---

## Question trees

Every request is routed by **asking one question first**. The tree stops at the first
"yes".

| Tree | Question | If yes | If no |
|---|---|---|---|
| **A** | Does this change what a user can *do*? | → Type A, Phase 1 requirements | Continue to B |
| **B** | Does it change what a user *sees or reads*? | → Type B, Phase 2 stories | Continue to C |
| **C** | Does it change how the system is *built*? | → Type C, Phase 3 | Continue to D |
| **D** | Does it change how something *looks or moves*? | → Type D, Phase 4 | Continue to E |
| **E** | Does it change how we *know it works*? | → Type E, Phase 5 | Continue to F |
| **F** | Does it add or change a *dependency or licence*? | → Type F | Continue to G |
| **G** | Does it change an *official statement*? | → Type G, content pipeline | → Backlog, no decision needed |

---

## Review cadence and roles

| Role | Who | Responsibility |
|---|---|---|
| PO | The human owner (`INT-016`) | Types A and B; signs the Phase 1 scope baseline |
| TL | The human owner (`INT-016`) | Types C and F; signs the Phase 3 stack and the freeze gates |
| Security owner | **Unassigned** (`INT-016`) | Type C decisions with a security dimension; `INT-011` |
| Content owner | The human owner (`INT-016`) | Type G; the PDF register is the record |
| Designer | The human owner (`INT-016`) | Type D; Phase 4 |
| QA | The human owner (`INT-016`) | Type E; Phase 5 |
| Operator owner | The academy staff (`INT-029`) | `US-O-001`…`004`; order fulfilment and platform health |

**Cadence:** the template proposes a 30-minute weekly intake review (PO + TL +
requester). **This repository has no such meeting and no backlog.** The log below is
therefore the *complete* record of the decisions the plan needed, and it doubles as the
proposed backlog for the first review → `INT-024`.

---

## The log — 28 open items

Ordered by the phase they block. **28 are open**; `INT-002` is closed by `DEC-008`. Each
links to the requirement,
story or specification it affects.

| INT | Phase | Type | Request | Rationale | Affects | Destination | Status |
|---|---|---|---|---|---|---|---|
| `INT-001` | — | A | **Record the standing decision: this plan documents the existing implementation.** Every phase describes the code as built; anything the code lacks is recorded as `Deferred`, never written as if implemented. | The template assumes a greenfield product. This repository is a shipped 21-route site with no backend. Without this decision, "done" is ambiguous in all six documents. | All six documents | Phase 1 interpretation | **Open — decided in principle 2026-11-26; confirm at intake** |
| `INT-002` | 1, 3 | C | **Define the entitlement model.** | **CLOSED by `DEC-008`** — there is no entitlement. The lock concept, the `enrollments` table and the server-side stream check are all dropped. `REQ-074` and `US-P1-031` are void; `LessonStatus` is retired. The 8 lessons that carry `status: 'locked'` become playable. | — | — | ✅ **Closed** — `DEC-008` |
| `INT-003` | 1, 3 | C | **Decide who hosts the lesson video.** | 35 MP4 + 9 HLS + 7 YouTube sources live outside the repository; thumbnails are hot-linked from `i.ytimg.com`. Ownership, cost, and DRM are undecided. | Phase 1 §6, SPEC-03 | Phase 1 §6 | Open |
| `INT-004` | 1 | A | **Decide whether payment is in scope.** | The shop has no payment step. The template treats a `none` payment provider on a selling product as a Phase 1 exit blocker; the answer decides whether it is a blocker or a deliberate design. | Phase 1 §6, §10 row 11, SPEC-06 | Phase 1 §6 | Open |
| `INT-005` | 1, 3, 5 | C | **Choose the remaining providers: the database host, the transactional-email provider, and the session lifetime.** | **The approach is decided** — `DEC-007`: a separate Spring Boot application owns the session and the records. What remains is *which* Postgres host, *which* e-mail provider, and *how long* a session lives. | `REQ-027`, `REQ-030`, `REQ-057`, `REQ-070`, Phase 1 §6, Phase 3 §3.1.6 | Phase 1 §6 + Phase 3 §3.1.6 | Open — **approach decided** |
| `INT-006` | 1, 2, 3 | B | **Decide whether `/profile` is bound to the session or stays a public demo.** | `/profile` renders a fixed mock student to every visitor, signed in or not, and has no guard. The profile edit modal also does not persist its edits. | `REQ-042`, `US-P2-006`…`012`, SPEC-05 | Phase 1 §3 + Phase 2 | Open |
| `INT-007` | 2, 3 | B | **Decide whether a placed order must survive a reload.** | Orders live in component `useState` and vanish on refresh. `eshopApi.submitOrderRequest()` throws and is bypassed, so the service seam is unused on the only write path. | `REQ-052`, `US-P2-014`, `US-X-010`, SPEC-06 | Phase 2 + Phase 3 | Open |
| `INT-008` | 1, 3 | C | **Decide whether progress and collections are account-scoped.** | The watch position, the cart and the wishlist are browser-scoped. A signed-in student and a guest on one machine share them, and nothing follows the student across devices. The template's "what do I own?" question cannot be answered. | `REQ-016`, Phase 1 §3, SPEC-03, SPEC-05 | Phase 1 §10 + Phase 3 §3.2.5 | Open |
| `INT-009` | 1, 5 | E | **Decide the verification gates for analytics, error monitoring and accessibility scanning.** | There is no analytics SDK or event taxonomy, no error monitoring, and no `error.tsx` boundary. `@axe-core/playwright` is installed and never imported, so no page is scanned. | Phase 1 §11.1, §11.4, Phase 5 | Phase 5 | Open |
| `INT-010` | 2, 3 | A | **Add sign-out.** | No sign-out control exists anywhere in the app. Without it a session cannot be ended, and the template's session contract cannot be completed. | `REQ-032`, SPEC-04, Phase 3 §3.2.3 | Phase 1 §9 + Phase 2 | Open |
| `INT-011` | 1, 5 | C | **Set the security baseline.** | No security headers; cleartext passwords in `mock.users.v1`; the demo credential list shipped in the client bundle; no account deletion or export; no consent gate; and no `.env*` rule in `.gitignore`, while `STITCH_API_KEY` sits in tracked `.kilocode/mcp.json`. | Phase 1 §11.5, Phase 5 §12 | Phase 1 §11.5 + Phase 5 | Open |
| `INT-012` | 4 | D | **Close the design-system gaps: radius tokens, a spacing scale, safe-area insets.** | The token layer defines colour, elevation and one spacing token, but **no radius tokens** and no spacing scale. `env(safe-area-inset-*)` appears in one place only. | Phase 4 §1, §4, §6 | Phase 4 | Open |
| `INT-013` | 1 | A | **Decide the language scope.** | Arabic-only today, but `titleEn`/`descriptionEn`/`nameEn` exist across the data model and are never rendered — a half-built bilingual model. | Phase 1 §1 out-of-scope, Phase 3 §3.1.5 | Phase 1 §1 | Open |
| `INT-014` | 1, 5 | E | **Choose the deployment target and stand up CI.** | No `vercel.json`/`netlify.toml`/`Dockerfile`, no `.github/workflows/`, no environment split. Nothing runs lint, typecheck, unit or visual tests on a merge, and `npm run test:visual` fails today because no baselines are committed. | Phase 1 §5, §7, Phase 3 §3.2.8, Phase 5 | Phase 3 §3.2.8 + Phase 5 | Open |
| `INT-015` | 3, 4 | C | **Repair the type-scale generator.** | `scripts/generate-typescale.mjs` emits `.md-typescale-*` while the committed `src/app/typescale.css` uses Tailwind v4 `@utility md-typescale-*`. `verify:typescale` fails and `gen:typescale` would destroy the utility layer. The type scale therefore cannot be regenerated safely. | `REQ-066`, Phase 3 §3.2.8, Phase 4 §1 | Phase 4 §1 | Open |
| `INT-016` | 1, 3 | F | **Clean the dependency manifest.** | `zod` is imported by two modules and is **not declared** — it resolves only as a peer of the dead `aioli-design`. `aioli-design` has zero imports in `src/`, and `vidstack` is declared directly but never imported. | Phase 3 §3.1.1, Phase 5 §11 | Phase 3 §3.1 | Open |
| `INT-017` | 1 | A | **Approve a cost model.** | No numeric targets exist for infrastructure, media delivery, or transaction costs. The template requires an approved cost model before the scope baseline is signed. | Phase 1 §7 | Phase 1 §7 | Open |
| `INT-018` | 1, 5 | E | **Fix the support matrix and the numeric accessibility and performance targets.** | The matrix is unapproved: the Node version is unpinned, the minimum viewport and the non-WebGL fallback are undefined, no WCAG level is declared, and no performance budget exists. Without it, no Phase 5 check can honestly claim conformance. | Phase 1 §4, §11.1, §11.2, Phase 5 | Phase 1 §4 | Open |
| `INT-019` | 1, 3, 5 | F | **Record the licence and advisory position.** | All 26 dependencies are permissive, but no licence record exists for the **project's own content** (the 33-page PDF, the published books, the course video), no advisory scan is recorded, and the project's own licence is unstated. | Phase 1 §5, §11.5, Phase 3 §3.1.2 | Phase 1 §5 | Open |
| `INT-020` | 1 | G | **Trace or retire the untraced catalogue content.** | The 25 courses and 51 lessons have no counterpart in the PDF, and `landing/data/courses.ts` is untraced. The PDF register records this but no decision has been taken. | Phase 1 §2.4, SPEC-02, SPEC-10 | Phase 1 §2.4 | Open |
| `INT-021` | 3 | C | **Decide the folder-naming and feature-flag questions.** | The convention is `pages/` and `hooks/`, not `screens/` and `state/`; `auth` uses `type/` (singular); `landing` keeps types in `schema/`. Consistent enough to keep, but the plan must say so. There is also no feature-flag mechanism. | Phase 3 §3.2.6 | Phase 3 §3.2.6 | Open |
| `INT-022` | 1, 3, 4 | A | **Decide the fate of the unreachable landing surfaces.** | Nine components (`CategoriesSection`, `CategoryCard`, `OffersSection`, `OfferCard`, `MostEnrolled`, `Testimonials`, `OptionWheel`, `glassSurface`, `BorderGlow`) and three data modules (`categories.ts`, `offers.ts`, `Testimonials.ts`) exist, type-check, lint, and are **never rendered**. Deleting them also settles the "untraced landing copy" cleanup as a deletion rather than an authoring task. | `REQ-069`, Phase 1 §2.4, SPEC-01, SPEC-10 | Phase 1 §2.4 + Phase 4 | Open |
| `INT-023` | 3, 5 | E | **Adopt one shared state model and one error taxonomy, and enforce the import bans.** | Eight status vocabularies exist; `empty` and `offline` exist nowhere. Only `RegisterResult` is a closed error type. Three of the seven import-ban rules are unenforced, and ESLint bans `text-[Npx]` but not hex literals. | Phase 3 §3.2.6, §3.2.11, §3.2.12 | Phase 3 §3.2 | Open |
| `INT-024` | 1 | A | **Decide the change-control mechanism.** | The only mechanisms that exist are this log and the agent git read-only policy. There is no branch policy, no PR template, no dependency-intake rule, and no backlog. | Phase 1 §8 | Phase 1 §8 | Open |
| `INT-025` | 3, 4 | C | **Remove the duplication and decide the copy-externalisation rule.** | `cn()` is implemented twice; `useTheme` and `useThemeMode` are two stores over one key (`useTheme` misses same-tab writes); `SOCIAL_LINKS` is exported twice under one name with two shapes and two memberships (5 vs 4 channels); `LoginMethod` is declared three times; and most feature copy is inline rather than in a constants module. | `REQ-061`, `REQ-067`, Phase 2 rule 4, Phase 3 §3.2.10, Phase 4 §8 | Phase 3 §3.2.10 | Open |
| `INT-026` | 2, 3 | B | **Resolve the duplicate login route and the e-mail-only login decision.** | `/login` and `/auth/login` render the same `LoginPage`; the landing page pushes one and the auth pages push the other. Separately, `LoginMethod` is narrowed to `'email'` while the country picker, phone input and Telegram field all remain. | SPEC-04, Phase 2 §2.1 rule 7 | Phase 2 + Phase 3 | Open |
| `INT-027` | 4 | D | **Remove or wire the unused second font.** | `IBM_Plex_Sans_Arabic` is loaded by `src/app/fonts.ts` and never applied — a wasted download on every page. | Phase 4 §7 | Phase 4 §7 | Open |
| `INT-028` | 1, 4 | G | **Reconcile the two contact e-mail addresses.** | The privacy policy publishes `privacy@gheras.academy`; the contact page publishes `info@gheras-3elm.com`. Two addresses for one organisation, and the official-statement rule does not cover either. | SPEC-07, SPEC-08, Phase 4 §8 | Phase 4 §8 | Open |
| `INT-029` | 1, 3 | A | **Scope the operator surface (`/admin`).** | The shop cannot function without a human advancing order statuses (`REQ-087`), and the operator persona is now part of Phase 1 §3. The route group, the `staff` role check, and the minimum fields (list, detail, status control) need a decision. | `REQ-087`, `US-O-001`, Phase 1 §3, SPEC-11 | Phase 1 §3 + Phase 3 SPEC-11 | Open |

### Blocked-by map

| Blocked | By |
|---|---|
| The Phase 1 access model (§10) | ✅ **Settled** — `DEC-008`, no entitlement |
| The Phase 1 integration row for payments | `INT-004` |
| The Phase 1 scope-baseline signature | `INT-016` (roles), `INT-017` (cost), `INT-024` (change control) |
| The Phase 1 exit criteria | `INT-018` |
| The Phase 3 server layer and session contract | `INT-005`, `INT-008` |
| The Phase 3 quality baseline | `INT-014` |
| The Phase 4 identity audit | `INT-012`, `INT-015`, `INT-022`, `INT-027` |
| The Phase 4 design proof | `INT-012`, `INT-018` |
| The Phase 5 gates | `INT-009`, `INT-014`, `INT-018` |
| The Phase 5 security verification | `INT-011` |
| The operator surface (`REQ-087`, `US-O-001`) | `INT-029` |
| The Phase 5 dependency verification | `INT-016`, `INT-019` |

### 28 items, grouped by what they would change

| Theme | Items | Count |
|---|---|---|
| **Backend & real services** | `INT-003`, `INT-004`, `INT-005`, `INT-008` | 4 |
| **Product behaviour** | `INT-006`, `INT-007`, `INT-010`, `INT-013`, `INT-020`, `INT-022`, `INT-028`, `INT-029` | 8 |
| **Verification & gates** | `INT-009`, `INT-014`, `INT-017`, `INT-018`, `INT-023`, `INT-024` | 6 |
| **Security & quality** | `INT-011`, `INT-016`, `INT-019`, `INT-025`, `INT-026`, `INT-027` | 6 |
| **Design system** | `INT-012`, `INT-015`, `INT-021` | 3 |
| **Standing decision** | `INT-001` | 1 |

---

## Decision register

The `DEC-xxx` identifiers referenced across the phase documents, with their status.

| DEC | Decision | Status |
|---|---|---|
| `DEC-001` | Licensing rule: **free for commercial use, permissive preferred** | ✅ Recorded |
| `DEC-002` | The mandated stack (Phase 3 §3.1) is fixed; the lockfile pins every transitive version, and manifest pinning is settled with `INT-016` | ✅ Recorded (pinning policy open) |
| `DEC-003` | Animation: **`motion` is the standard**; `gsap` and `ogl` are grandfathered as recorded exceptions on two landing surfaces | ✅ Recorded |
| `DEC-004` | The type scale is **M3 +6 px**, generated by `scripts/generate-typescale.mjs`; the committed file is the source of truth until the generator is repaired (`INT-015`) | ✅ Recorded |
| `DEC-005` | **Arabic-only.** No second language; the unused `*En` data fields are retired with `INT-013` | ✅ Recorded |
| `DEC-006` | Content source: **in-repository TypeScript data modules**; no CMS | ✅ Recorded |
| `DEC-007` | **Backend approach: a SEPARATE Spring Boot application.** Java 21 LTS · Spring Boot 3.x · Spring Web · Spring Data JPA · Spring Security · Bean Validation · Flyway · PostgreSQL · Gradle · JUnit 5 + Testcontainers. It lives in its own repository, with its own CI, its own deployment and its own OpenAPI contract. The Next.js app becomes a **pure frontend** that calls it. **Rejected:** route handlers inside the Next.js app (keeps one deployable, but the template's separation of server/domain/view layers is lost) and a BaaS (Supabase/Firebase — the data model becomes vendor-shaped and the domain layer cannot be unit-tested). | ✅ **Recorded** — 2026-11-28 |
| `DEC-008` | **Entitlement: there is none. Every lesson is playable by every visitor.** The `locked` lesson status, the lock treatment, the enrolment records and the server-side stream check are **all dropped**. `REQ-074` is void, `US-P1-031` is void, `enrollments` is not a table, and `LessonStatus` is retired. The rationale: the academy's own `enrollable` / `followable` split is a **content** distinction, not an access rule — the content itself carries it, and a second mechanism enforcing it duplicated the truth. | ✅ **Recorded** — 2026-11-28 |
| `DEC-009` | **Session transport across the two applications.** The Next.js app (`app.gheras.academy`) and the Spring Boot API (`api.gheras.academy`) share one registrable domain, so the API's session cookie is **same-site**: `HttpOnly; Secure; SameSite=Lax`, sent on every API call with `credentials: 'include'`, and CORS allows only the exact frontend origin. If the two apps ever land on **different** registrable domains, the cookie must become `SameSite=None` — and CSRF defence (double-submit token) becomes mandatory. | ✅ **Recorded** — 2026-11-28 |
| `DEC-010` | **The two applications are separate repositories.** `gears-academy-web` (this repo, Next.js) and `gears-academy-api` (Spring Boot). The contract between them is the **OpenAPI document** generated by the API and consumed by the web app's typed client. A monorepo was rejected: it would put a Gradle build beside an npm build and erase the boundary the plan is built on. | ✅ **Recorded** — 2026-11-28 |

---

## Wiring into the other phases

| Phase | How this log is used |
|---|---|
| **Phase 1** | Every `Needs confirmation` in the requirements becomes an `INT-xxx` here. The Phase 1 exit criteria can only be claimed when the blocking items are closed. |
| **Phase 2** | A story whose acceptance criterion depends on an open `INT-xxx` is marked `Needs confirmation` in the story's **Links** line. The 6 deferred requirements have **no** story by design. |
| **Phase 3** | An `INT-xxx` that changes an architecture decision is answered by updating the Phase 3 specification **and** this log in the same change. The Phase 3 exit criteria list the open items that block each criterion. |
| **Phase 4** | A design decision that changes a token, a component, or a state pattern is recorded as type D. The freeze gate G2 applies after the design proof. |
| **Phase 5** | Every open `INT-xxx` that would change a verification result is listed in the conformance matrix as **Blocked**, not as a failure — the two are different things, and the matrix distinguishes them. |

## The intake check

> "No orphan requests: every request in the log has a destination, and every open item
> is referenced by at least one phase document."

**State:** ✅ **Satisfied** — all 29 logged items (28 open, 1 closed) have a destination, a
type, and a rationale,
and each is referenced from at least one phase document. **No orphans.**
