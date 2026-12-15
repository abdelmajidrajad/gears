# Development Plan — Gheras Academy · FEAT-05 Student profile (Next.js 16 App Router)

> **Scope.** `FEAT-05` only: the student dashboard `/profile` and what it mounts. Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §5, plus the §12 rows that touch this feature. PLANS = `plans/old-old-docs/`, current generation.
> **As-built basis.** The working tree on 2026-12-13: HEAD `2115212` plus uncommitted changes, listed in `FEAT-11`.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US | `plans/old-old-docs/{REQUIREMENTS,SPECIFICATION,USER-STORIES}.md 16-50-00-40{7,8,8}.md` |
| F-DESIGN | `plans/old-old-docs/DESIGN.md 16-50-00-407.md` |

**Interpretation / assumptions (confirm before execution):** The dashboard is built and mounted, and it is a labelled-by-nobody demo: it shows one fixed mock student to every visitor, guest or signed in. This document states what the page does, what PLANS approved, and where they disagree; none of the disagreements is decided here.

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- The active tab stays in `?tab=` — the right pattern (F-DESIGN L99–100).
- A failure in one section must not blank the others (F-DESIGN L118).
- No toast kit: the wishlist rollback reports inline (F-DESIGN L78, L102–104).
- Profile copy stays in `src/features/profile/labels.ts` (F-DESIGN L191–192).

**ID conventions** — PH1 L101–113. Next free when written: `INT-050`. This document raises `INT-050`…`INT-054`, plus `INT-074` (added by a correction pass after the log was re-read), and no `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** The dashboard shows a student their learning state, saved courses, certificates and orders in one place, and — once the backend exists — will show *their* record rather than a sample.
- **Success criterion:** `REQ-034`…`REQ-041` pass for persona 2; `REQ-042` and `REQ-082` once the backend is built. None is shown to pass today (PH5 §2.1).
- **Out of scope:** an access rule on lessons (`DEC-008`); a backend inside this app (`DEC-007`, `DEC-010`).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory* (PH1 L167–198; F-REQ L13–18). No new entry point requested.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 15 | `/profile` | Student dashboard (5 tabs) | **Public today** — no session guard | `profile/data/mockProfile.ts`; wishlist override `mock.profile.v1` | server → `<Suspense>` → client |

Query parameters as built: `?tab=` (one of five), `?mock=` (one of six data shapes), `?mockFail=1` (`src/features/profile/pages/ProfilePage.tsx` L39–44, L59). F-REQ L17 and F-SPEC L14 name the second one `?variant=`; the code reads `?mock=` → `INT-051`.

*Feature inventory* — INVENTORY §5 rows with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 5.1 | Profile dashboard | Implemented | `REQ-034`…`041` | `pages/ProfilePage.tsx` |
| 5.2 | Profile hero | Implemented | none — `INT-054` | `components/ProfileHero.tsx` |
| 5.3 | Quick stats grid | Implemented | `REQ-034` · `US-P2-006` | `components/QuickStatsGrid.tsx`, `StatTile.tsx`; counts at `ProfilePage.tsx` L77–85 |
| 5.4 | Tab navigation | Implemented | `REQ-040` · `US-P2-012` | `components/TabNavigation.tsx` L31–44, L77 |
| 5.5 | URL-synced tab state | Implemented | `REQ-040` | `pages/ProfilePage.tsx` L89–97 |
| 5.6 | Current-course card | Implemented — **fixed mock data** | `REQ-035` · `US-P2-007` | `components/CurrentCourseCard.tsx` |
| 5.7 | Animated progress ring | Implemented | `REQ-035` | `components/CurrentCourseCard.tsx` |
| 5.8 | Attendance and milestone tracking | Implemented — **fixed mock data** | `REQ-035` | `components/CurrentCourseCard.tsx` |
| 5.9 | Enrolled courses section | Implemented | `REQ-036` · `US-P2-008` | `components/EnrolledCoursesSection.tsx` |
| 5.10 | Course carousel | Implemented | none — `INT-054` | `components/CourseCarousel.tsx` |
| 5.11 | Enrolled-course progress | Implemented | `REQ-036` | `components/EnrolledCourseCard.tsx` |
| 5.12 | Accessible progress bar (`ProgressBar`) | **Draft** — never imported | `INT-050` | `components/ProgressBar.tsx` |
| 5.13 | Completed courses section | Implemented — **fixed mock data** | `REQ-036` | `components/CompletedCoursesSection.tsx` |
| 5.14 | Completed-course card | Implemented | `REQ-036` | `components/CompletedCourseCard.tsx` |
| 5.15 | Certificates: preview and download | Implemented | `REQ-037` · `US-P2-009` | `components/CertificateActions.tsx` |
| 5.16 | Wishlist | Implemented | `REQ-038` · `US-P2-010` | `components/WishlistSection.tsx`, `WishlistCard.tsx` |
| 5.17 | Wishlist availability status | Implemented | none — `INT-054` | `labels.ts` |
| 5.18 | Optimistic wishlist removal | Implemented | `REQ-038` | `hooks/useProfileData.ts`, `data/mockProfile.ts` L144–160 |
| 5.19 | Removal confirmation and error feedback | Implemented | `REQ-038` | `components/WishlistSection.tsx` L55 |
| 5.20 | Edit profile modal | Implemented — **does not persist** | none — `INT-052`, `INT-054` | `components/ProfileEditModal.tsx`; `pages/ProfilePage.tsx` L102–104 |
| 5.21 | Form save feedback | Implemented — reports a save that is not stored | `INT-052` | `components/ProfileEditModal.tsx` |
| 5.22 | Student information card | Implemented | none — `INT-054` | `components/StudentInfoCard.tsx`, `InfoRow.tsx` |
| 5.23 | Avatar with initials fallback | Implemented | none — `INT-054` | `components/Avatar.tsx`, `utils/initials.ts` |
| 5.24 | Missing-value fallback | Implemented | none — `INT-054` | `utils/format.ts` |
| 5.25 | Relative timestamps | Implemented | none — `INT-054` | `utils/relativeTime.ts` |
| 5.26 | Locale-aware date and number formatting | Implemented | none — `INT-054` | `utils/format.ts` |
| 5.27 | Profile empty states | Implemented | `REQ-036`, `REQ-038` (partly) | `EnrolledCoursesSection.tsx` L30, `CompletedCoursesSection.tsx` L30, `WishlistSection.tsx` L63 |
| 5.28 | Profile loading skeleton | Implemented | `REQ-041` · `US-P2-012` | `components/ProfileSkeleton.tsx` |
| 5.29 | Profile error recovery | Implemented | `REQ-041` | `components/ProfileError.tsx` L14 |
| 5.30 | QA mock variants (`?mock=`, `?mockFail=1`) | Implemented — **in a production route** | `INT-074` | `pages/ProfilePage.tsx` L30–44, L59 |
| 5.31 | Browse-more-courses CTAs | Implemented | none — `INT-054` | `components/FloatingActionButton.tsx`, `BrowseCoursesButton.tsx` |
| 5.32 | Skip-to-content link | Implemented | none — `INT-054` | `pages/ProfilePage.tsx` |
| 5.33 | Orders tab | Implemented | `REQ-039` · `US-P2-011` | `pages/ProfilePage.tsx` L23–28 |
| 5.34 | Fallback header | Implemented | none — `INT-054` | `components/ProfileHeader.tsx` |

Not in the inventory, found while reading: **the page hard-wires the header to the guest state** (`<NavBar auth="guest" …>`, `ProfilePage.tsx` L112–113). A signed-in student's dashboard shows `تسجيل الدخول` and `أنشئ حسابًا` in the header → `INT-053`.

Attached from other sections: §12.5 (orders placed at checkout do not reach the orders tab) → `INT-007`; §12.6 dead code (`ProgressBar`, `formatMonthYearParts`, `getStoredWishlistOverride`, `clearStoredWishlistOverride`, the `floating` variant of `BrowseCoursesButton`) → `INT-050`.

*Data & content inventory.* Read model over other features' data: `ProfileData` (`student`, `currentCourse`, `enrolled[]`, `completed[]`, `wishlist[]`), fetched through `fetchProfile(variant, fail)` — a 400 ms promise that can be told to fail (F-SPEC L22–35). Browser state: the wishlist override in `localStorage['mock.profile.v1']` (`data/mockProfile.ts` L11, L144–160). Static asset: `public/profile/sample-certificate.pdf`. Nothing shown is the visitor's own data.

*Content readiness* (PH1 L278–291): the mock student record is sample content, not a student's.

*Planning inputs* — PH1 L293–306.

**3. Audience & goal analysis — personas** (PH1 L329–376)

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول |
|---|---|---|
| Primary goal here | None — yet the page renders for a guest | See my learning state, saved courses, certificates and orders at a glance |
| Capabilities | **Everything persona 2 has, on the same mock data** | Everything — on the same mock data |
| Key question | "Is this my dashboard?" (it is not) | "What do I own, and where was I?" |

**Persona rules:** all eleven stories are persona 2's (F-US L3); as built the page has no persona distinction at all (F-DESIGN L132). Persona 3: no role.

**4. Support matrix** — by reference: PH1 L380–403. Delta: none specific; the matrix itself is unapproved (`INT-018`).

**5. Constraints** — by reference: PH1 L407–429. Delta: none specific.

**6. Integration path classification** — none as built: the page makes no network call (F-SPEC L62–66). Planned: the profile endpoints of the external API (`DEC-007`).

**7. Scope baseline** — by reference: PH1 L469–482. Feature slice: "the account can be opened and closed cleanly" — export and anonymising delete live here (`REQ-082`).

**8. Change-control note** — by reference: PH1 L486–498. Requests are in the intake table below.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — verbatim from PH1 L572–582 and F-REQ L24–33.

| ID | Statement | Layer | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|---|
| REQ-034 | `/profile` shows the student's identity card and four quick statistics | FE | P0 | P2 | US-P2-006 | Approved | Implemented — on mock data |
| REQ-035 | `/profile` shows the current course with progress, attendance and the next milestone | FE | P0 | P2 | US-P2-007 | Approved | Implemented — on mock data |
| REQ-036 | `/profile` lists the courses the student has started and the courses they have finished, each with progress | FE | P0 | P2 | US-P2-008 | Approved | Implemented — on mock data |
| REQ-037 | `/profile` shows certificates with preview and download | FE | P1 | P2 | US-P2-009 | Approved | Implemented |
| REQ-038 | `/profile` shows a course wishlist whose items can be removed, and a removal is rolled back if persistence fails | FE | P0 | P2 | US-P2-010 | Approved | Implemented |
| REQ-039 | `/profile` shows the order history | FE | P1 | P2 | US-P2-011 | Approved | Implemented — seeded orders only (`INT-007`) |
| REQ-040 | `/profile` has five tabs, addressable by `?tab=`, with correct tab/panel ARIA wiring | FE | P0 | P2 | US-P2-012 | Approved | Implemented |
| REQ-041 | `/profile` shows loading, error and retry states for its data | FE | P0 | P2 | US-P2-012 | Approved | Implemented |
| REQ-042 | The profile's data is bound to the signed-in user | **BE** | P0 | P2 | US-P2-017, US-P2-018 | Planned | **Draft** — a fixed mock student for everyone (`INT-006`) |
| REQ-082 | A user can export their personal data and delete their account, which removes or anonymises their record | **BE** | P1 | P2 | US-P2-020 | Planned | **Draft** (`INT-011`) |

*Glossary* (PH1 L679–699): **Dashboard / لوحتي** — this page. **Mock variant** — one of six data shapes selected with `?mock=`. **Wishlist (course)** — saved programmes, distinct from the e-shop's product wishlist.

**10. Access & entitlement model** (PH1 L703–763)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Every tab and section | Full — **on persona 2's mock data** | Full — **on the same mock data** | **Public today** (`INT-006`) |
| 2 | Remove a wishlist item | Full | Full | Public |
| 3 | Edit the profile | Full — not persisted | Full — not persisted | Public (`INT-052`) |
| 4 | Export or delete the account | Not available | Not available | planned — `REQ-082` |

**11. Non-functional requirements** — targets by reference PH1 L767–861. Feature state:
- **Accessibility:** a real ARIA tablist with arrow, Home and End keys and a roving tab index (`TabNavigation.tsx` L38–44, L77). Open: the progress ring's value is not announced; statistics lack a text alternative; the edit modal's fields need labels (F-DESIGN L136–167). No scan → `INT-009`.
- **Performance:** a 400 ms simulated latency; no real fetch.
- **Discoverability & content:** `PAGE_META` title and description in `profile/labels.ts`; no canonical (`INT-038`).
- **Security & privacy:** the page exposes sample personal data, not real; the demo switches are reachable in production (`INT-074`).
- **Content governance:** all copy in `profile/labels.ts`.

**12. Traceability rules** — PH1 L865–876. Here: 8 FE + 2 BE `REQ` → 11 `US` → `FEAT-05` → `SPEC-05` → tests (all 🔧).

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 10 of 10 |
| Personas and access model defined | ⚠️ defined for the target; the page has none as built (`INT-006`) |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` on a business-critical integration | ✅ no integration |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
Eleven stories, verbatim from F-US.

**Persona 1 — `US-P1-xxx`** — N/A — this feature has no persona-1 story; as built a guest sees the same page.

**Persona 2 — `US-P2-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P2-006 | As a signed-in student, I want to see who I am and how I am doing, so that I can judge my progress at a glance. | G: on /profile / W: the learning tab has rendered / T: the identity card and the four quick statistics — enrolled, completed, certificates, wishlist — are shown | P0 | REQ-034 · FEAT-05 | 🔧 profilePage | Implemented — `ProfileHero.tsx`, `QuickStatsGrid.tsx` |
| US-P2-007 | As a signed-in student, I want to see the course I am in the middle of, so that I can pick it up again. | G: on /profile / W: the learning tab has rendered / T: the current course is shown with its progress percentage, its attendance percentage and the next milestone | P0 | REQ-035 · FEAT-05 | 🔧 profilePage | Implemented — `CurrentCourseCard.tsx`; fixed mock data |
| US-P2-008 | As a signed-in student, I want to see the courses I am enrolled in and the ones I have finished, so that I know where I stand. | G: on /profile / W: the learning tab has rendered / T: the enrolled courses are listed with their progress, and the completed courses are listed with their completion date | P0 | REQ-036 · FEAT-05 | 🔧 profilePage | Implemented — `EnrolledCoursesSection.tsx`, `CompletedCoursesSection.tsx`; "completed" is hard-coded, not derived (`INT-008`) |
| US-P2-009 | As a signed-in student, I want to reach my certificates, so that I can share or keep them. | G: on the certificates tab / W: I choose a certificate / T: it can be previewed or downloaded from the stored file | P1 | REQ-037 · FEAT-05 | 🔧 certificateActions | Implemented — `CertificateActions.tsx` |
| US-P2-010 | As a signed-in student, I want to drop a course from my wishlist, so that my list reflects my real intentions. | G: a wishlist item is shown / W: I remove it / T: it disappears; and if the change cannot be stored, Then the item is put back and the failure is reported | P0 | REQ-038 · FEAT-05 | 🔧 useProfileData | Implemented — `hooks/useProfileData.ts` |
| US-P2-011 | As a signed-in student, I want to see my orders, so that I can follow what I have bought. | G: on the orders tab / W: it has rendered / T: the orders are listed with their number, date, total and status | P1 | REQ-039 · FEAT-05 | 🔧 ordersTab | Implemented — the seven seeded orders; an order placed at checkout never appears (`INT-007`) |
| US-P2-012 | As a signed-in student, I want the dashboard to be navigable by tab and by keyboard, so that I can move around it without a mouse. | G: on /profile / W: I activate a tab / T: the matching panel is shown and is associated with its tab; and while the data is loading, a skeleton is shown, and if loading fails, an error with a retry action is shown | P0 | REQ-040, REQ-041 · FEAT-05 | 🔧 profilePage | Implemented — `TabNavigation.tsx`, `ProfileSkeleton.tsx`, `ProfileError.tsx` |
| US-P2-017 | As a signed-in student, I want the dashboard to show my own record, so that "لوحتي" is mine and not a sample. | G: I am signed in / W: I open /profile / T: the identity card, statistics and lists describe my account — and a different signed-in student sees their own | P0 | REQ-042 · FEAT-05, FEAT-11 | 🔧 e2e ownData | **Draft** — everyone sees a fixed mock student (`INT-006`) |
| US-P2-018 | As a signed-in student, I want my profile edits to be saved, so that the academy's record of me stays correct. | G: I edit a profile field / W: I save / T: the change is persisted server-side and still shown after a reload | P1 | REQ-042 · FEAT-05, FEAT-11 | 🔧 e2e editPersist | **Draft** — the modal exists; its save handler only sets page state (`ProfilePage.tsx` L102–104) → `INT-052` |
| US-P2-019 | As a signed-in student, I want my order history to survive a reload and follow my account, so that I can always check what I bought. | G: I placed an order / W: I reload or sign in on another device / T: the order is still listed with its items, total and status | P0 | REQ-052, REQ-075 · FEAT-05, FEAT-06, FEAT-11 | 🔧 e2e orderPersistence | **Draft** (`INT-007`) |
| US-P2-020 | As a signed-in student, I want to export or delete my account, so that I stay in control of my data. | G: I request a data export / W: it is prepared / T: I receive my personal data; and when I delete my account, Then my record is removed or anonymised and I am signed out | P1 | REQ-082 · FEAT-05, FEAT-11 | 🔧 e2e accountData | **Draft** (`INT-011`) |

**Cross-persona — `US-X-xxx`** — N/A — this feature has no cross-persona story.

#### 2.3 Per-feature specification
- **Purpose.** Show a student their learning state, saved courses, certificates and orders in one place (PH2 L1031–1032).
- **Related stories.** `US-P2-006`…`012` (and the planned `017`…`020`).
- **Business rules and validations.** Five tabs; the active tab is read from `?tab=` and an unknown value falls back to the default; panels are `role="tabpanel"` with `aria-labelledby`; `useProfileData` is a hand-rolled `loading → ready | error` machine with a retry counter, a cancellation flag and an optimistic wishlist removal with rollback; six mock variants; the wishlist override is persisted to `mock.profile.v1` (PH2 L1036–1045).
- **Application flows.** *Main:* `/profile` → skeleton → data resolves → learning tab. *Alternate:* `?tab=orders` → orders panel; `?mockFail=1` → error with retry; `?mock=no-current` → no current-course card. *Exception:* a wishlist removal that cannot be stored is restored (PH2 L1047–1052).
- **Interfaces and dependencies.** Entry point `/profile`; data `profile/data/mockProfile.ts`; copy `profile/labels.ts`; formatting `profile/utils/*` (`ar-EG-u-nu-latn`). The orders tab mounts the e-shop providers a second time (`ProfilePage.tsx` L23–28), so cart state can differ between `/shop` and `/profile`.
- **Behaviour per persona:** identical to a guest; the data is a fixed mock student (PH2 L1061–1062). The header is hard-wired to the guest state (`ProfilePage.tsx` L112–113) → `INT-053`.
- **Non-functional notes.** The page is the only route with a full skeleton → ready → error ladder.
- **Open questions.** `INT-006`, `INT-007`, and `INT-050`…`INT-054` raised here.

#### 2.4 Feature index and sizing
`FEAT-05` — 1 entry point · 2 personas (0 delta) · 0 integration buckets · 7 stories · size **M** (PH2 L1322).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-034 | US-P2-006 | FEAT-05 | SPEC-05 | `/profile` | 🔧 profilePage |
| REQ-035 | US-P2-007 | FEAT-05 | SPEC-05 | `/profile` | 🔧 profilePage |
| REQ-036 | US-P2-008 | FEAT-05 | SPEC-05 | `/profile` | 🔧 profilePage |
| REQ-037 | US-P2-009 | FEAT-05 | SPEC-05 | `/profile` | 🔧 certificateActions |
| REQ-038 | US-P2-010 | FEAT-05 | SPEC-05 | `/profile` | 🔧 useProfileData |
| REQ-039 | US-P2-011 | FEAT-05 | SPEC-05 | `/profile` | 🔧 ordersTab |
| REQ-040, REQ-041 | US-P2-012 | FEAT-05 | SPEC-05 | `/profile` | 🔧 profilePage |
| REQ-042 | US-P2-017, US-P2-018 | FEAT-05, FEAT-11 | SPEC-05, SPEC-11 | `/profile` | 🔧 e2e ownData, editPersist |
| REQ-082 | US-P2-020 | FEAT-05, FEAT-11 | SPEC-05, SPEC-11 | `/profile` | 🔧 e2e accountData |

Rows verbatim from PH2 L1374–1380, L1399 and L1413. Coverage: `/profile` carries `US-P2-006`…`012` and `US-X-010` (PH2 L1466); no orphan story.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ |
| Every entry point covered | ✅ |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test written** |
| Every persona's behaviour stated for every capability | ❌ Unmet as built — a guest sees persona 2's page (`INT-006`); capabilities without a story → `INT-054` |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: PH3 L38–115. Feature delta: none beyond the mandated stack — no validation, server-state, animation or playback library is used on `/profile`. The profile has **no zod schema** (F-DESIGN L112). Selection process and fallback rule: N/A — nothing outside the mandated stack is selected.

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548 and the data design PH3 L883–963. Feature delta, as built:
- **Execution model.** A server shell with `<Suspense fallback={<ProfileSkeleton/>}>` around a client page that reads `useSearchParams`.
- **Modules.** `src/features/profile/{pages,components,components/orders,data,hooks,utils,types}` plus `labels.ts`.
- **Key abstractions.** `ProfileData`, `CurrentCourse`, `EnrolledCourse` / `CompletedCourse`, `Certificate`, `WishlistItem`, `FetchStatus`.
- **State adapters.** `useProfileData` — the status machine with optimistic removal and rollback.
- **Deviation P4 (downward dependencies).** The page imports the e-shop's providers, orders panel, cart drawer, floating cart button and mobile shop nav, and mounts the providers a second time (`ProfilePage.tsx` L23–28) → `INT-008`.
- **Deviation P8 (single source).** The orders panel duplicates the e-shop's order table → `INT-025`.
- **Planned server layer** — `GET /api/profile`, `PATCH /api/profile`, `GET /api/account/export`, `DELETE /api/account` on the Spring Boot API (F-SPEC L40–49) → **Draft**.
- **Diagrams.** By reference: F-SPEC L98–294 (UML, sequence, ERD — no table owned).

#### 3.3 Per-feature technical specification (SPEC-05 — PH3 L627–639, F-SPEC)

1. **Entry points & access.** `/profile` — public today, no guard. Planned: reads the session's own record; a guest is redirected or shown a sign-in prompt (`INT-006`).
2. **Data & domain model.** A read model over four tables owned by other features; owns none. Formatting in `profile/utils/{format,initials,relativeTime}.ts`.
3. **Server contracts.** None as built; four planned. **Draft.**
4. **Session & entitlement model.** The page does not read the session; the header is hard-wired to guest (`ProfilePage.tsx` L112–113). No access rule (`DEC-008`).
5. **Integration contracts.** None; the e-shop providers are mounted a second time.
6. **State model per entry point.** `/profile`: loading = `ProfileSkeleton`; empty = per-section `EmptyState`; error = `ProfileError` with retry; offline ❌; gated ❌ (PH4 §9).
7. **Content & copy sources.** `profile/labels.ts` (the whole copy surface including `PAGE_META`), `src/lib/academy.ts`, `public/profile/sample-certificate.pdf`.
8. **Gaps and conflicts.** The eight rows of F-SPEC L85–96 stand. Corrected in this pass: the demo parameter is `?mock=`, not `?variant=` (F-REQ L17, F-SPEC L14, L95); F-DESIGN L141, L143 and L158 list three things as missing that the code has → `INT-051`. New: `INT-050`, `INT-052`, `INT-053`, `INT-054`.

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-05 |
| Entity and entry-point inventories reconcile with Phase 1 | ⚠️ one parameter name differs (`INT-051`) |
| Every gated capability has a server-side enforcement point | ✅ N/A — nothing gated (`DEC-008`) |
| Stack, licences and version pins recorded and compliance-checked | ✅ by reference; `INT-016`, `INT-019` open |
| Zero unexplained gaps | ❌ Unmet — eight existing plus five new |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31. **Intake form:** LOG L50–68.
- **Question trees by request type.** LOG L85–98, project letters (LOG L33–46); the template's trees differ — `INT-033`.
- **Routing destinations.** LOG L33–46. **Governance rules.** Freeze gates LOG L72–81 (none closed); one line per decision; the Phase 5 orphan check. **Wiring into the other phases.** LOG L208–216.
- Design-review additions (➕) in F-DESIGN are backlog candidates under `INT-012`, `INT-018` and `INT-023`, except where a row below says otherwise.

**Intake table for FEAT-05.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-006 | existing | B | Bind the dashboard to the session, or keep it a labelled demo | `REQ-042`, `US-P2-017` | Phase 2 §2.3 + Phase 4 §9 | Open |
| INT-007 | existing | B | Make orders survive a reload | `REQ-039`, `REQ-052`, `US-P2-011`, `US-P2-019` | Phase 1 §10 + Phase 3 §3.2.5 | Open |
| INT-008 | existing | C | Decide whether progress and collections are account-scoped | completed list is hard-coded; providers mounted twice | Phase 1 §10 + Phase 3 §3.2.5 | Open |
| INT-011 | existing | C | Set the security baseline: hashing, rate limiting, account deletion, CSRF | `REQ-082` | Phase 1 §11.5 + Phase 5 | Open |
| INT-025 | existing | C | Remove the duplication and decide the copy-externalisation rule | duplicated orders panel | Phase 3 §3.2.10 | Open |
| INT-050 | **new** | C | Retire or wire five unused profile artefacts: `components/ProgressBar.tsx`, `formatMonthYearParts`, `getStoredWishlistOverride`, `clearStoredWishlistOverride`, and the `floating` variant of `BrowseCoursesButton` — defined, never called. | INVENTORY 5.12, §12.6 | Phase 3 §3.3 — dead code | Open — recommended default: delete |
| INT-051 | **new** | C | Correct the plan for this feature. The demo parameter is `?mock=`, not `?variant=` (F-REQ L17, F-SPEC L14, L95). F-DESIGN L141, L143 and L158 call three things missing that the code has: arrow / Home / End tab keys, active-tab scrolling, and the enrolled list's empty state. | SPEC-05, DESIGN-05 | Phase 3 §3.3 + Phase 4 — document conformance, no product change | Open — recommended default: correct the four statements |
| INT-052 | **new** | B | Decide the fate of the profile edit modal. It is mounted, has no approved frontend story, and its save handler only sets page state — nothing is written to storage, so the edit is gone on reload. | INVENTORY 5.20, 5.21; `US-P2-018` (Planned) | Phase 2 — gap-fill or conformance | Open — recommended default: persist to `mock.profile.v1` until the backend lands |
| INT-053 | **new** | B | The dashboard's header is hard-wired to the guest state. A signed-in student sees `تسجيل الدخول` and `أنشئ حسابًا` on their own dashboard, so `US-P2-004` ("every surface agrees") does not hold on `/profile`. | `REQ-031`, `US-P2-004`; `ProfilePage.tsx` L112–113 | Phase 2 — conformance; resolved with `INT-006` | Open — recommended default: pass the real session state to the header now |
| INT-054 | **new** | A | Confirm, or retire, profile capabilities that no approved requirement or story describes: profile hero, course carousel, wishlist status labels, student information card, avatar initials, missing-value fallback, relative timestamps, date formatting, browse CTAs, skip link, fallback header. | INVENTORY 5.2, 5.10, 5.17, 5.22–5.26, 5.31, 5.32, 5.34 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: keep as built; add stories at the next free IDs |
| INT-074 | **new** | B | Decide whether the profile's QA demo switches may stay in a production route. `?mock=` selects one of six data shapes and `?mockFail=1` forces the error path, on the public `/profile`. | INVENTORY 5.30; `pages/ProfilePage.tsx` L39–44, L59 | Phase 2 §2.3 + Phase 4 §9 | Open — recommended default: gate them behind `NODE_ENV`, as the showcases are |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅; approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

Tokens, theme set and component map are product-wide (PH4). Feature delta only.

1. **Identity audit** — PH4 L55–159. Delta: the identity card repeats the academy identity from `src/lib/academy.ts`.
2. **Audience & goal alignment** — PH4 L161–175. Delta: this is the persona-2 working surface; one system, no persona-specific density.
3. **Theming strategy** — PH4 L177–207. Delta: cards and the progress bar use the accent pair; active tab uses the accent pair (F-DESIGN L181–183).
4. **Design tokens** — PH4 L209–251. Delta: numerals print as Western digits by design (`ar-EG-u-nu-latn`) and need `dir="ltr"` on numeric spans (F-DESIGN L183–185, L197–198).
5. **Component mapping** — PH4 L253–297. Delta (F-DESIGN L69–78): `ProfileEditModal`, `ProfileSkeleton`, `ProfileError`, shared `EmptyState`, certificate actions; the orders table duplicates the e-shop's (`INT-025`). No sign-out control and no export / delete surface exist (`INT-010`, `INT-011`).
6. **Platform adaptation rules** — PH4 L299–315. Delta: the tab strip scrolls on narrow screens and the active tab is scrolled into view (`TabNavigation.tsx` L31).
7. **Assets & fonts** — PH4 L317–330. Delta: one static certificate file, `public/profile/sample-certificate.pdf`.
8. **Accessibility & localisation** — PH4 L332–357. Delta (F-DESIGN L136–167, none verified by a scan): the ARIA tab pattern with arrow keys exists; open are announced progress values, labelled statistics, labelled edit fields, a confirmation for the account delete.
9. **Surface states and how errors are shown** — PH4 L359–402. `/profile`: loading `ProfileSkeleton`; empty per section; error `ProfileError` with retry (`role="alert"`); offline ❌; gated ❌. Only a page-level error exists; a failure in one section must not blank the others (F-DESIGN L108–118).
10. **Design proof** — PH4 L405–424. The dashboard is one of the four proof surfaces; it renders in all four theme combinations; **no snapshot and no scan exist** → `INT-009`, `INT-014`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Token layer implemented | ✅ (`INT-012`) |
| Proof surfaces correct in every theme and direction | ⚠️ built; unreviewed |
| Tokens and component map approved | ❌ Unmet — `INT-012` |
| Every entry point has a state × error-place × persona row, every gap marked | ✅ row exists; the edit modal has no validation schema (`INT-023`) |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; F-REQ, F-SPEC, F-US, F-DESIGN; the implementation; the backend does not exist.
- **Conformance matrix** (PH5 §2.2 and §2.3, with this pass's corrections):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-034 | US-P2-006 | 🟡 Implemented, unverified | `pages/ProfilePage.tsx` L77–85, `QuickStatsGrid.tsx` | mock data; no test |
| REQ-035 | US-P2-007 | 🟡 Implemented, unverified | `components/CurrentCourseCard.tsx` | mock data; no test |
| REQ-036 | US-P2-008 | 🟡 Implemented, unverified | `EnrolledCoursesSection.tsx`, `CompletedCoursesSection.tsx` | "completed" not derived (`INT-008`) |
| REQ-037 | US-P2-009 | 🟡 Implemented, unverified | `components/CertificateActions.tsx` | no test |
| REQ-038 | US-P2-010 | 🟡 Implemented, unverified | `hooks/useProfileData.ts`, `data/mockProfile.ts` | no test |
| REQ-039 | US-P2-011 | 🟡 Implemented, unverified | orders tab, `ProfilePage.tsx` L23 | seeded orders only (`INT-007`) |
| REQ-040 | US-P2-012 | 🟡 Implemented, unverified | `components/TabNavigation.tsx` | no test |
| REQ-041 | US-P2-012 | 🟡 Implemented, unverified | `ProfileSkeleton.tsx`, `ProfileError.tsx` | no test |
| REQ-042 | US-P2-017, US-P2-018 | 🔧 Planned | — | `INT-006`; the mounted modal does not persist (`INT-052`) |
| REQ-082 | US-P2-020 | 🔧 Planned | — | `INT-011` |

- **Definition of Done for FEAT-05** (PH5 §3): lint ✅ · typecheck ✅ · unit ❌ · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** Story-driven E2E: none. Persona matrix test: none. Contract replay: none. Analytics diff: N/A. Accessibility gate: none. Visual regression: none. Performance gate: none.
- **Dependency verification.** Mandated stack only; `INT-016`, `INT-019` open.
- **Capability verification.** The rollback path is reachable only through `?mockFail=1`-style switches and is confirmed by reading the code only.
- **State-transition verification.** loading → ready / error → retry by inspection; optimistic removal → rollback by inspection; no offline path.
- **Security and privacy verification.** No real personal data is processed; the demo switches are public (`INT-074`).
- **Discoverability verification.** Title and description from `PAGE_META`; no canonical (`INT-038`).
- **Content verification.** All copy from `profile/labels.ts` ✅; the record shown is sample data.
- **Accessibility conformance review.** Not performed.
- **Intake check.** All `INT-xxx` cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 10 |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ✅ none identified for this feature |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** All roles collapse onto the human owner (LOG L102–117; `INT-016`).
- **Top risks for FEAT-05:**
  - Building on an assumption — the plan says arrow keys, tab scrolling and an empty state are missing; the code has them, and names the demo parameter wrongly (`INT-051`).
  - The persona model broken in practice — a guest sees "their" dashboard, and a signed-in student sees guest calls to action on it (`INT-006`, `INT-053`).
  - A form that reports success without saving — the edit modal (`INT-052`).
  - Data loss — orders placed at checkout never reach the orders tab (`INT-007`).
  - Conformance verified by humans only — a proof surface with no snapshot or scan (`INT-009`, `INT-014`).
  - Demo switches reachable in production (`INT-074`).

**For FEAT-05 the dashboard is built and mounted, and it is a demo: one fixed student for every visitor, a header that never leaves the guest state, and an edit form that saves nothing. Each is routed, with six existing and five new intake items; none is decided here.**
