# Development Plan — Gheras Academy · FEAT-01 Landing & marketing surfaces (Next.js 16 App Router)

> **Scope.** `FEAT-01` only: the landing route `/` and what it mounts. This document applies `docs/development-plan-template.md` (the only template) to one feature; headings and order are the template's.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §1, plus the §0 and §12 rows that touch this feature. PLANS = `plans/old-old-docs/` (the recovered current generation; names carry a `16-50-00-*` suffix and are cited by their real names).
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope, in that order. Every disagreement is logged as an `INT-xxx` under Decision Intake.

| Alias | File |
|---|---|
| PH1 | `plans/old-old-docs/REQUIREMENTS.md 16-50-00-381.md` |
| PH2 | `plans/old-old-docs/USER-STORIES.md 16-50-00-386.md` |
| PH3 | `plans/old-old-docs/TECHNICAL-SPEC.md` |
| PH4 | `plans/old-old-docs/DESIGN-SYSTEM.md 16-50-00-388.md` |
| PH5 | `plans/old-old-docs/VERIFICATION-REPORT.md` |
| LOG | `plans/old-old-docs/INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US / F-DESIGN | `plans/old-old-docs/{REQUIREMENTS,SPECIFICATION,USER-STORIES,DESIGN}.md 16-50-00-39{2,2,3,2}.md` |

**Interpretation / assumptions (confirm before execution):** This feature is built and mounted. Nothing here is an instruction to change it. The document states what `/` does today, what PLANS approved, and where the two disagree. Every disagreement, and every built-but-unmounted row, is a product decision routed through Decision Intake; engineers decide none of them.

**Guardrails (non-negotiable, apply to every phase)**
- The product guardrails apply unchanged — PH1 L69–97.
- `ogl` and `gsap` are landing-only; no other feature may import them (PH3 SPEC-01 row 5; PH2 L890–891).
- Official statements on `/` come only from `src/lib/academy.ts`; no landing component may hold a second copy (PH2 L864–865).
- No unmounted section is mounted, and no mounted one is removed, without the `INT-xxx` that authorises it.

**ID conventions** — PH1 L101–113, which adds `US-O-xxx` (persona 3) and the `FE`/`BE` layer marker to the template set. Next free numbers when this document was written: `REQ-088` · `US-P1-034` · `US-P2-021` · `US-X-020` · `US-O-005` · `INT-030` · `DEC-011`. This document raises `INT-030`…`INT-035` and no `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ. This section is the feature-scoped application.

*Analysis*

**1. Project overview.** `/` is the academy's public shop window: it states who the academy is, publishes its statistics, mission and vision, previews recently-added programmes, resumes a signed-in student's learning, and routes visitors to the shop, the programme catalogue and registration. It serves persona 1 (زائر, the visitor) and persona 2 (مسجّل الدخول, the signed-in student) identically apart from the session-dependent parts listed in §10.
- **Success criterion:** `REQ-001`…`REQ-008` pass their stories' acceptance criteria for both personas on the support matrix (PH1 L133–137). Today none is shown to pass: no test exists for this feature (PH5 L62).
- **Out of scope:** a second language (`INT-013`); redesign of what works (`INT-022`); folder renaming (`INT-021`); a backend inside this app (`DEC-007`, `DEC-010`); native apps (PH1 L139–147).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory* — baseline 21 addresses (PH1 L167–198); this feature owns one. No new entry point is requested.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 1 | `/` | Landing: identity, statistics, mission and vision, navigation | Public | `landing/data/{metrics,courses,landingSections,footer}.ts`; session `mock.session.v1` | client shell — `src/app/page.tsx` (`'use client'`) renders `src/features/landing/pages/LandingPage.tsx` |

*Feature inventory* — INVENTORY §1 rows, with as-built status. Mounted order is `NavBar` → `FloatingNavWheel` → `Hero` → `CommendationPager` → `MetricsSection` → `VisionSection` → `RecentlyAdded` → `ContinueLearning` → `FooterCta` → `MobileBottomNav` → `Footer` (`src/features/landing/pages/LandingPage.tsx` L31–41).

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 1.1 | Hero carousel with WebGL background | Implemented | `REQ-006` · `US-P1-005`, `US-X-003` | `components/Hero.tsx`, `SlideBar.tsx`, `GradientWaves/` |
| 1.2 | Gender-aware hero palettes | Implemented | consumes `FEAT-09` (`US-X-013`) | `components/Hero.tsx` L106–146 |
| 1.3 | Fixed transparent navbar | Implemented | `REQ-004`, `REQ-005` · `US-X-001`, `US-P1-004`, `US-P2-005` | `components/NavBar.tsx` |
| 1.4 | Navbar with injection slots | Implemented | none — `INT-034` | `components/NavBar.tsx`, `NavBar.types.ts` |
| 1.5 | Floating navigation wheel (desktop scroll-spy) | Implemented | none — `INT-034` | `components/FloatingNavWheel.tsx`, `Dock/Dock.tsx` |
| 1.6 | Mobile bottom navigation | Implemented, **non-conformant** — see `US-X-002` | `REQ-007` · `US-X-002` | `components/MobileBottomNav.tsx` |
| 1.7 | Single section registry | Implemented, **4 of 8 targets absent** | none — `INT-030`, `INT-034` | `data/landingSections.ts` |
| 1.8 | Academy profile pager | Implemented | none — `INT-034` | `components/CommendationPager.tsx` |
| 1.9 | Metrics strip with count-up | Implemented | `REQ-002` · `US-P1-002` | `components/MetricsSection.tsx`, `CountUp.tsx`, `data/metrics.ts` |
| 1.10 | Vision, mission and "why us" cards | Implemented — **not the approved `REQ-003` content** | `REQ-001` · `US-P1-001`; `REQ-003` · `US-P1-003` → `INT-031` | `components/VisionSection.tsx` |
| 1.11 | New-programmes accordion gallery | Implemented | `REQ-006` · `US-P1-005` | `components/AccordionGallery.tsx`, `RecentlyAdded.tsx` |
| 1.12 | Course cards with badges and progress | Implemented | `REQ-006` · `US-P1-005` (partly) | `components/CourseCard.tsx`, `data/courses.ts` |
| 1.13 | Continue-learning section | Implemented — **signed-in only** | none — `INT-032`, `INT-034` | `components/ContinueLearning.tsx` L28 |
| 1.14 | Auth-aware landing experience | Implemented — **wider than approved** | `REQ-005` · `US-P1-004`, `US-P2-005` | `hooks/useAuthState.ts`, `useCurrentUser.ts` |
| 1.15 | Closing CTA band | Implemented | none — `INT-034` | `components/FooterCta.tsx` |
| 1.16 | Footer | Implemented | none — `INT-034` | `components/Footer.tsx`, `data/footer.ts` |
| 1.17 | Reusable empty state | Implemented | none — `INT-034` | `components/EmptyState.tsx` |
| 1.18 | Offers & announcements section | Draft | `INT-022` | `components/OffersSection.tsx`, `OfferCard.tsx`, `data/offers.ts` |
| 1.19 | Countdown timer | Draft | `INT-022` | `hooks/useCountDown.tsx` |
| 1.20 | Categories browse section | Draft | `INT-022` | `components/CategoriesSection.tsx`, `CategoryCard.tsx`, `data/categories.ts` |
| 1.21 | Most-enrolled section | Draft | `INT-022` | `components/MostEnrolled.tsx` |
| 1.22 | Student testimonials | Draft | `INT-022` | `components/Testimonials.tsx`, `data/Testimonials.ts` |
| 1.23 | Option wheel | Draft | `INT-022` | `components/OptionWheel.tsx` |
| 1.24 | SVG-displacement glass surface | Draft | `INT-022` | `components/glassSurface/` |
| 1.25 | Cursor-tracking border glow | Draft | `INT-022` | `components/BorderGlow/` |

Rows attached from other INVENTORY sections: §0.6 and §0.7 (official copy read from `src/lib/*`), §0.8 (session read over the same-tab storage bus), §0.9–§0.12 (motion, media queries, numerals, reveal), §12.4 (→ `INT-030`). §0, §10 and §11 rows are homed in `FEAT-11` unless they affect one feature.

*Data & content inventory* — the feature stores nothing (F-REQ L30–33). It reads `METRICS` (5 figures), `COURSES` (10 entries), `LANDING_SECTIONS` (8), `FOOTER_LINKS` (3), `SOCIAL_LINKS` (5), `src/lib/academy.ts` and the session `mock.session.v1` (F-SPEC L35–36; PH1 L251). Unmounted data: `categories.ts` (6), `offers.ts` (4), `Testimonials.ts` (4).

*Content readiness* (PH1 L278–291)

| Content | State | Owner | Note |
|---|---|---|---|
| Identity, mission, vision, supervisor | ✅ Ready — verbatim from the profile PDF | content owner | `src/lib/academy.ts` |
| Official statistics (5) | ✅ Ready — PDF p.7 | content owner | `landing/data/metrics.ts` |
| The 7 official goals | ✅ Ready, but **not rendered on `/`** — see `INT-031` | content owner | rendered on `/about-us` (`FEAT-08`) |
| `landing/data/courses.ts` (10 entries) | ⚠️ Ready but untraced from the PDF | content owner | `INT-020` |
| Landing categories, offers, testimonials | ❌ Not rendered; copy untraced | content owner | `INT-022` |

*Planning inputs* — PH1 L293–306 (`src/**` binding; PDF transcription, content register and `docs/programs/*.md` binding for their content; `obsidian-vault/`, `README.md` and `.kilo/plans/` advisory). For this document INVENTORY decides scope and TEMPLATE decides structure.

**3. Audience & goal analysis — personas** (PH1 L329–376, scoped to `/`)

| | **Persona 1** (`US-P1-xxx`) — زائر (visitor) | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول (signed-in student) |
|---|---|---|
| Label | `زائر` / `guest` — UI string `تسجيل الدخول` | `مسجّل` / `authenticated` — UI string `لوحتي` |
| Who | A prospective student arriving from the academy's channels, a shared link or search | A registered student with a record in `mock.users.v1` and a session in `mock.session.v1` |
| Primary goal on `/` | Understand what the academy offers and reach registration | Return to the dashboard and resume the current course |
| Capabilities | Every section except the continue-learning rail (`ContinueLearning.tsx` L28) | Everything persona 1 sees that is public, plus the continue-learning rail |
| Restrictions | No personal data stored; the page stores nothing | Same; their session blob is readable by any script on the origin |
| Key question | "What do I get before I register, and what is the next step?" | "Where was I, and how do I get back to my dashboard?" |

**Persona rules** as they land here: one persona tag per story (PH2 L67); nothing on `/` is gated (`DEC-008`); persona 2's set is a superset only by the continue-learning rail and CTA copy (`INT-032`). Persona 3 (`US-O-xxx`, the operator) has no behaviour on `/`.

**4. Support matrix** — by reference: PH1 L380–403. Delta: the hero has WebGL with no documented non-WebGL fallback (`components/GradientWaves/GradientWaves.tsx`) and the minimum viewport is unspecified — both `Needs confirmation` → `INT-018`.

**5. Constraints** — by reference: PH1 L407–429. Delta: three animation libraries, all mounted on `/` (`motion` for `SlideBar` and `Dock`, `gsap` for `AccordionGallery`, `ogl` for `GradientWaves`) — recorded exceptions under `DEC-003`.

**6. Integration path classification** — `/` makes zero network calls (F-SPEC L15).

| Capability | Path | Provider | Notes |
|---|---|---|---|
| WebGL background | embedded client library | `ogl` 1.0.11 | `DEC-003`; fallback undecided → `INT-018` |
| Motion | embedded client libraries | `motion` 13.5.1, `gsap` 3.15.0 | `DEC-003` |
| Everything else | none | — | no business-critical integration on this route; nothing to escalate |

**7. Scope baseline** — by reference: PH1 L469–482 (recorded, unsigned — `INT-016`, `INT-017`, `INT-024`). Feature slice: the one commercial constraint that touches `/` is *official statements must never render a second, divergent copy*.

**8. Change-control note** — by reference: PH1 L486–498. This feature's requests live in the intake table under Decision Intake.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — rows carried verbatim from PH1 L517–528; source is `as-built` for every row; layer `FE`.

| ID | Statement | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|
| REQ-001 | The landing page states the academy's identity, mission and vision from the single-source module | P0 | P1, P2 | US-P1-001 | Approved | Implemented |
| REQ-002 | The landing page publishes the academy's five official statistics from the profile document | P1 | P1, P2 | US-P1-002 | Approved | Implemented |
| REQ-003 | The landing page publishes the academy's seven official goals | P1 | P1, P2 | US-P1-003 | Approved | **Draft** — not implemented as written (`INT-031`) |
| REQ-004 | The header offers navigation to the shop and to the programme catalogue, and marks the active section | P0 | P1, P2 | US-X-001 | Approved | Implemented |
| REQ-005 | The header's auth call to action reflects the session state, and offers registration only to a guest | P0 | P1, P2 | US-P1-004, US-P2-005 | Approved | Implemented |
| REQ-006 | The landing page rotates hero content and publishes recently-added programmes | P1 | P1, P2 | US-P1-005 | Approved | Implemented |
| REQ-007 | A mobile bottom navigation gives access to the landing sections | P1 | P1, P2 | US-X-002 | Approved | Implemented, non-conformant (`INT-030`) |
| REQ-008 | The hero renders a WebGL gradient background | P2 | P1, P2 | US-X-003 | Approved | Implemented |

*Glossary* (PH1 L679–699, feature terms): **Program / برنامج** a body of study (11 exist). **Status `enrollable` / `followable` / `upcoming`** a content distinction about certificates, not access (`DEC-008`). **Gender mode** the second theming axis: `.male` swaps the pink accent palette for the original green one. **`gheras` / غراس** the founding metaphor. **`FEAT` / `SPEC` / `REQ` / `US` / `INT` / `DEC`** the traceability identifiers.

**10. Access & entitlement model** (PH1 L703–763; there is no entitlement — `DEC-008`)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Every landing section except the continue-learning rail | Full | Full | Public |
| 2 | Header and hero calls to action | `تسجيل الدخول` + `أنشئ حسابًا` | `لوحتي` only | Public → label merges on sign-in |
| 3 | Continue-learning rail | Not available | Full | **Signed-in only, as built** — unapproved (`INT-032`) |
| 4 | Registration action | `أنشئ حسابًا` → `/auth/signup` | Absent | Public |

**11. Non-functional requirements** — targets by reference: PH1 L767–861. Feature state:
- **Accessibility:** target WCAG 2.1 AA, itself `Needs confirmation` (`INT-018`). As built on `/`: the hero rotates on a timer with no pause control and `Hero.tsx` contains no reduced-motion check; the icon toggles are 36 px; there is no skip link; the fixed bottom navigation has no safe-area inset (F-DESIGN L124–152; `Hero.tsx` L117, L319–320) → `INT-035`, `INT-012`.
- **Performance:** no numeric budget exists (`INT-018`). The heavy effects are confined to this route (PH1 L793).
- **Discoverability & content:** `/` carries only the root title and description; no canonical address, no preview data (PH1 L803–807).
- **Platform & viewport:** the support matrix is the contract; unapproved (`INT-018`).
- **Release blockers:** an official statement rendering a second, divergent copy; any accessibility non-conformance on a core journey.
- **Security & privacy:** `/` stores nothing and reads the plaintext session blob `mock.session.v1` (PH1 L761–763).
- **Content governance:** official statements only in `src/lib/academy.ts` and `src/lib/academySocial.ts` (PH1 L847–853).

**12. Traceability rules** — PH1 L865–876. Here: 8 `REQ` → 9 `US` → `FEAT-01` → `SPEC-01` → tests. Every test is proposed (🔧) except `US-X-003` (`manual`); none is written.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or explicitly deferred | ✅ 8 of 8 — but `REQ-003` is approved for content the page does not render → `INT-031` |
| Personas and access model defined | ✅ 2 personas on `/`; access decided (`DEC-008`). Persona delta understated → `INT-032` |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification 100 % complete, no unresolved `none` on a business-critical integration | ✅ for this feature (no business-critical integration) |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

Owning documents: PH2 and F-US.

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–47 (the project adds `Planned` to the status chain), persona wording L49–55, consistency rules L57–70, test-id notation L72–78 (✅ exists · 🔧 proposed · `manual:<reason>`).

#### 2.2 Story catalogue (baseline — extended only through approved intake)
Nine stories, carried verbatim from F-US. "As-built" applies the rule at the top of this document.

**Persona 1 — `US-P1-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P1-001 | As a visitor, I want the landing page to state who the academy is and what it stands for, so that I can decide whether it is for me. | G: on `/` / W: the page has rendered / T: the academy's full name, tagline, mission and vision are shown and match `src/lib/academy.ts` exactly | P0 | REQ-001 · FEAT-01 | 🔧 landingCopy | Implemented — `VisionSection.tsx` L5–16, `CommendationPager.tsx` L8–33 |
| US-P1-002 | As a visitor, I want to see the academy's official statistics, so that I can judge its scale. | G: on `/` / W: the metrics section has rendered / T: the five published figures appear — 28000 طالب، 80 مصنّف، 1800 محاضرة، 150 دولة، 128 ألف متابع | P1 | REQ-002 · FEAT-01 | 🔧 metrics | Implemented — `MetricsSection.tsx` L58 |
| US-P1-003 | As a visitor, I want to read the academy's stated goals, so that I know what joining would mean. | G: on `/` / W: the vision section has rendered / T: all seven goals are listed in order, each with its number | P1 | REQ-003 · FEAT-01 | 🔧 vision | **Draft** — the section renders `الرُّؤيّة والرسالـــة` and four `لماذا نحن` cards; no numbered goals (`VisionSection.tsx` L7–38) → `INT-031` |
| US-P1-004 | As a visitor, I want the header to offer me a way to register, so that I can create an account. | G: no session exists / W: the header is rendered / T: the calls to action read "تسجيل الدخول" and "أنشئ حسابًا", and the registration action navigates to /auth/signup | P0 | REQ-005 · FEAT-01 | 🔧 navBar | Implemented — `NavBar.tsx` L294–308 |
| US-P1-005 | As a visitor, I want the landing page to rotate its hero content, so that I see more than one message. | G: on `/` / W: the hero has rendered / T: the slides advance on a timer and the currently active slide is indicated | P1 | REQ-006 · FEAT-01 | 🔧 hero | Implemented — 4 slides, 7000 ms, pause on hover (`Hero.tsx` L45–82, L117, L319–320) |

**Persona 2 — `US-P2-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P2-005 | As a signed-in student, I want the header to point at my dashboard instead of offering registration, so that the interface matches my state. | G: a session exists / W: the header is rendered / T: the primary call to action reads "لوحتي" and the "أنشئ حسابًا" action is absent | P0 | REQ-005 · FEAT-01 | 🔧 navBar | Implemented — `NavBar.tsx` L299–308 |

**Cross-persona — `US-X-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-X-001 | As a user, I want the header to take me to the shop and the programme catalogue, so that I can reach the main parts of the site. | G: on any page / W: choose "المتجر" or "جميع البرامج" / T: land on /shop or /all-programs; the entry matching the page is marked current; same for both personas | P0 | REQ-004 · FEAT-01 | 🔧 navBar | Implemented — `NavBar.types.ts` L10–23 |
| US-X-002 | As a user, I want the landing sections reachable from the bottom of a phone screen, so that I can move on a small device. | G: on `/` on a narrow screen / W: the bottom navigation has rendered / T: **every landing section is reachable from it**; same for both personas | P1 | REQ-007 · FEAT-01 | 🔧 mobileBottomNav | Implemented, **non-conformant** — `#offers`, `#popular`, `#categories`, `#testimonials` have no mounted section (`landingSections.ts` L27–31) → `INT-030` |
| US-X-003 | As a user, I want a decorative hero background, so that the landing page has depth. | G: the hero has rendered / W: the background is drawn / T: the gradient animation is running; same for both personas | P2 | REQ-008 · FEAT-01 | manual:<reason> | Implemented — not asserted by any test |

#### 2.3 Per-feature specification
- **Purpose.** Present who the academy is, what it runs, and how to reach the shop and the programmes, and get a visitor to registration (PH2 L858–859).
- **Related stories.** `US-P1-001`…`005`, `US-P2-005`, `US-X-001`…`003`.
- **Business rules and validations.** Official statements only from `src/lib/academy.ts`; the registration action renders only for a guest; nav links are the fixed `DEFAULT_LINKS` with prefix-matched active state (PH2 L863–871). As built, the rule "the seven goals are transcribed in `VisionSection.tsx`" is false — see `INT-031`.
- **Application flows.** *Main:* land on `/` → header → hero → pager → metrics → vision → recently-added → continue-learning → footer CTA → footer. *Alternate:* sign in → header shows `لوحتي`, the continue-learning rail appears. *Exception:* no session or no storage → the page still renders with static content (PH2 L873–880).
- **Interfaces and dependencies.** Entry point `/`. Data from `landing/data/*` and the session. No integrations. *Behaviour per persona:* PH2 L887–888 says the only delta is the header CTA; the code branches on the session in six mounted components (`ContinueLearning.tsx` L28; `CourseCard.tsx` L98–126; `AccordionGallery.tsx` L214, L311; `FooterCta.tsx` L13–21; `Hero.tsx` L125) → `INT-032`.
- **Non-functional notes.** The WebGL hero and the gsap accordion are landing-only; nothing beyond the Phase 1 targets.
- **Open questions.** `INT-022`, and `INT-030`…`INT-035` raised by this pass.

#### 2.4 Feature index and sizing
`FEAT-01` — 1 entry point · 2 personas (1 delta) · 0 integration buckets · 9 stories · size **L** (PH2 L1318).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-001 | US-P1-001 | FEAT-01 | SPEC-01 | `/` | 🔧 landingCopy |
| REQ-002 | US-P1-002 | FEAT-01 | SPEC-01 | `/` | 🔧 metrics |
| REQ-003 | US-P1-003 | FEAT-01 | SPEC-01 | `/` | 🔧 vision |
| REQ-004 | US-X-001 | FEAT-01 | SPEC-01 | all | 🔧 navBar |
| REQ-005 | US-P1-004, US-P2-005 | FEAT-01 | SPEC-01 | `/` | 🔧 navBar |
| REQ-006 | US-P1-005 | FEAT-01 | SPEC-01 | `/` | 🔧 hero |
| REQ-007 | US-X-002 | FEAT-01 | SPEC-01 | `/` | 🔧 mobileBottomNav |
| REQ-008 | US-X-003 | FEAT-01 | SPEC-01 | `/` | manual |

Rows verbatim from PH2 L1342–1349. Coverage: `/` also carries the inbound stories `US-P2-003`, `US-P2-004`, `US-X-012`, `US-X-013` (PH2 L1449). No orphan requirement, story or entry point.

**Output rules:** consistent IDs; facts separated from assumptions; unknowns marked `Needs confirmation` with an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ 8 of 8 |
| Every entry point covered | ✅ `/` covered |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test is written** (`INT-009`, `INT-014`) |
| Every persona's behaviour stated for every capability | ❌ Unmet — `INT-032`; capabilities with no story — `INT-034` |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: mandated stack PH3 L40–58, compliance L75–86, platform configuration parity L88–102, behavioural conformance L104–115, backend stack L60–73 (`DEC-007`). Feature delta:

| Capability | Used on `/` | Note |
|---|---|---|
| Animation | `motion` (`SlideBar`, `Dock`), `gsap` (`AccordionGallery`), `ogl` (`GradientWaves`) | recorded exceptions — `DEC-003` |
| Icons | `lucide-react` | brand icons are hand-inlined SVGs in the footer |
| Validation, server-state, media playback | none on this route | — |
| Selection process / fallback rule | N/A — no capability outside the mandated stack is selected by this feature | |

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548 (execution model, layers, session, access, structure, quality baseline, principles P1–P10, module table, abstractions, diagrams, traceability table). Feature delta, as built:
- **Execution model.** `/` is a `'use client'` shell, not server-first; justified because the page is static content plus client effects (`src/app/page.tsx`).
- **Modules.** `src/features/landing/{pages,components,components/*,data,hooks,schema}`.
- **State.** `AuthState` from the session; hero slide index, carousel indexes, "show all" toggles and the mobile nav state are local `useState`; the hero blend is written to a CSS variable without a re-render (F-SPEC L57–65).
- **Contracts.** None owned. Reads the session contract (`useAuthState`), the token layer and both theme axes of `FEAT-09`.
- **Deviation P4 (downward dependencies).** `NavBar` is feature-local but reused by `FEAT-05` and `FEAT-06` (F-SPEC L58–59) → `INT-023`.
- **Deviation P8 (single source).** `SOCIAL_LINKS` is exported twice under one name with two shapes (F-SPEC L82) → `INT-025`.
- **Diagrams.** By reference: F-SPEC L87–274 (UML class, sequence, ERD — this feature owns no table). The UML diagram's `VisionSection → Goal[]` does not match the code (`VisionSection.tsx` L7–38 renders six `CARDS`).

#### 3.3 Per-feature technical specification (SPEC-01 — PH3 L575–586, F-SPEC)

1. **Entry points & access.** `/` — public, no guard, no middleware, no server action, zero network calls. Persona access is identical apart from the items in §10.
2. **Data & domain model.** Read-only types in `src/features/landing/schema/index.ts` (`Course`, `Category`, `Offer`, `Testimonial`, `PlatformMetrics`, `ContinueLearningItem`, `AuthState`) and `NavLink`; `AcademyIdentity` from `src/lib/academy.ts`. `Testimonial`, `Offer` and `Category` belong to unmounted components.
3. **Server contracts.** None.
4. **Session & entitlement model.** Session is read only, to drive CTA copy and the signed-in rail. No entitlement (`DEC-008`). Planned: `REQ-070` replaces the client session read; `useAuthState()` keeps its shape.
5. **Integration contracts.** None.
6. **State model per entry point.** `/`: static content; no `loading`, `error`, `empty` or `offline` state exists (PH4 L380).
7. **Content & copy sources.** `src/lib/academy.ts` (identity, mission, vision) · `landing/data/metrics.ts` · `VisionSection.tsx` (mission, vision and four feature cards, inline) · `landing/data/footer.ts` · `NavBar.types.ts` (`DEFAULT_LINKS`).
8. **Gaps and conflicts.** Unreachable surfaces → `INT-022`. `SOCIAL_LINKS` duplication → `INT-025`. Unused second font → `INT-027`. Navbar layering → `INT-023`. New in this pass: `INT-030` (dead anchors), `INT-031` (`REQ-003`), `INT-032` (persona delta), `INT-034` (capabilities without a story), `INT-035` (hero palette and reduced motion).

**Output rules:** every statement traces to a story, a requirement or a recorded decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-01 |
| Entity and entry-point inventories reconcile with Phase 1 | ⚠️ `/` reconciles; `REQ-003` does not (`INT-031`) |
| Every gated capability has a server-side enforcement point | ✅ N/A — nothing on `/` is gated (`DEC-008`) |
| Stack, licences and version pins recorded and compliance-checked | ✅ by reference (PH3 L75–86); open items `INT-016`, `INT-019` |
| Zero unexplained gaps | ❌ Unmet — six gaps carried as `INT-030`…`INT-035` |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** Default answer "backlog"; closed-set routing; no decision without cost; one intake, one log (LOG L23–31).
- **Intake form (every request).** what · why now · requester · cost of not doing it. Log line: `INT-xxx | date | requester | type (A–G) | destination | approver | rationale | cost` (LOG L50–68).
- **Question trees by request type.** LOG L85–98. The project's letters differ from the template's trees A–G: here A capability, B user-visible behaviour, C architecture, D visual, E verification, F dependency, G official copy (LOG L33–46). New items below use the project's letters; which labelling governs is `Needs confirmation` → `INT-033`.
- **Routing destinations.** LOG L33–46, closed set of seven.
- **Governance rules.** Freeze gates G1–G3 (LOG L72–81), none closed; one line per decision; the Phase 5 orphan check.
- **Wiring into the other phases.** LOG L208–216.

**Intake table for FEAT-01.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-009 | existing | E | Decide the verification gates for analytics, error monitoring and accessibility scanning | no scan and no snapshot for `/` | Phase 5 | Open |
| INT-012 | existing | D | Close the design-system gaps: radius tokens, spacing scale, safe-area insets | pill CTA radius, 36 px toggles, bottom-nav inset | Phase 4 | Open |
| INT-014 | existing | E | Choose the deployment target and stand up CI | no visual baseline exists | Phase 3 §3.2.8 + Phase 5 | Open |
| INT-018 | existing | E | Fix the support matrix and the numeric accessibility and performance targets | WebGL fallback, minimum viewport | Phase 1 §4 | Open |
| INT-020 | existing | G | Trace or retire the untraced catalogue content | `landing/data/courses.ts` | Phase 1 §2.4 | Open |
| INT-022 | existing | A | Decide the fate of the unreachable landing surfaces | INVENTORY 1.18–1.25 | Phase 1 §2.4 + Phase 4 | Open |
| INT-023 | existing | E | Adopt one shared state model and one error taxonomy, and enforce the import bans | navbar layering | Phase 3 §3.2 | Open |
| INT-025 | existing | C | Remove the duplication and decide the copy-externalisation rule | `SOCIAL_LINKS` | Phase 3 §3.2.10 | Open |
| INT-027 | existing | D | Remove or wire the unused second font | every page load | Phase 4 §7 | Open |
| INT-030 | **new** | B | Remove the four dead targets from the landing navigation registry, or mount their sections. `#offers`, `#popular`, `#categories` and `#testimonials` are advertised by the dock and the bottom bar but no section carries those ids. | `REQ-007`, `US-X-002`, INVENTORY 12.4 | Phase 2 — conformance; blocked by `INT-022` | Open — recommended default: drop the four entries from `LANDING_SECTIONS` until their sections are mounted |
| INT-031 | **new** | B | Decide the fate of `REQ-003`: publish the seven numbered goals on `/`, or re-scope the requirement to what `VisionSection` renders (vision, mission, four "why us" cards). The goals are already published on `/about-us` (`FEAT-08`, `US-P1-028`). | `REQ-003`, `US-P1-003`, PH1 L283, F-SPEC L73 | Phase 1 §9 + Phase 2 | Open — recommended default: re-scope to the as-built content |
| INT-032 | **new** | B | Correct the persona statement for `/` and decide whether the extra deltas are approved. Six mounted components branch on the session; the continue-learning rail is hidden from guests. | `REQ-005`, PH2 L887–888, F-DESIGN L120 | Phase 2 — conformance gap-fill | Open — recommended default: record the deltas as approved and give the rail its own story |
| INT-033 | **new, product-wide** | C | Decide which A–G labelling governs new intake items: the template's question trees or the project log's. `INT-001`…`INT-029` are typed with the log's. | LOG L33–46, L85–98; every feature document | Phase 3 — homed in `FEAT-11` | Open — recommended default: the log's letters |
| INT-034 | **new** | A | Confirm, or retire, the landing capabilities that no approved requirement or story describes: navbar injection slots, floating dock, section registry, profile pager, footer CTA, footer, empty state. | INVENTORY 1.4, 1.5, 1.7, 1.8, 1.15–1.17 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: keep as built; add stories at the next free IDs |
| INT-035 | **new** | D | Bring the hero in line with the design rules: its gender palette is chosen in JavaScript rather than by a token-level switch, and its rotation and WebGL loop carry no reduced-motion stop. | `Hero.tsx` L106–146; F-DESIGN L156–165; `REQ-063` | Phase 4 — theming half homed in `FEAT-09` | Open — recommended default: move the palette to tokens; stop both loops under reduced motion |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅ (no gate is closed); every approved scope change reflected in Phase 1 — N/A, nothing is approved yet.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

The design tokens, theme set and component map are product-wide; PH4 owns them. Only this feature's delta is recorded.

1. **Identity audit** — PH4 L55–159. Delta: the hero is the one surface with a fixed background, so its foreground uses the fixed-contrast token `--color-accent-teal` instead of `text-ink` (F-DESIGN L166–168).
2. **Audience & goal alignment** — PH4 L161–175: one system, no persona-specific density. Delta: the session changes CTA copy and one rail; no second layout (F-DESIGN L94–95).
3. **Theming strategy** — PH4 L177–207: two axes, four combinations, token-level. Delta: the hero palettes are switched per component in JavaScript (`Hero.tsx` L146) → `INT-035`.
4. **Design tokens** — PH4 L209–251. Delta: about ten literal `rounded-[20em]` for the pill CTA, two of them on `/` (`NavBar.tsx` L297, L304) → `INT-012`.
5. **Component mapping** — PH4 L253–297. Delta (F-DESIGN L62–76): `Button` for actions; feature-local programme and course cards, `CountUp`, `CommendationPager`, `EmptyState`; no skeleton (no rail fetches); no toast kit, and none may be introduced.
6. **Platform adaptation rules** — PH4 L299–315. Delta (F-DESIGN L49–58): above `lg` one header row; below it a hamburger panel, horizontally scrollable rails and the fixed bottom navigation, which has no safe-area inset → `INT-012`.
7. **Assets & fonts** — PH4 L317–330. Delta: landing imagery comes from `src/public/**` (PH1 L306); the second web font is downloaded on every page and never applied → `INT-027`.
8. **Accessibility & localisation** — PH4 L332–357. Delta (F-DESIGN L124–152): no skip link; 36 px icon toggles; hero autoplay without a control and without a reduced-motion stop; no `touch-action: manipulation`; no `<meta name="theme-color">` → `INT-035`, `INT-012`.
9. **Surface states and how errors are shown** — PH4 L359–402; row for `/` at PH4 L380: loading none (static), empty none, error none, offline ❌, gated ❌. The page has no input, so the field and form error places are unused, and it cannot 404 (F-DESIGN L99–109).
10. **Design proof** — PH4 L405–424. `/` is not one of the four proof surfaces; it has no snapshot and no accessibility scan → `INT-009`, `INT-014`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Token layer implemented | ✅ (spacing, radii, motion missing — `INT-012`) |
| Proof surfaces correct in every theme and direction | N/A for `/` — not a proof surface; RTL only exists |
| Tokens and component map approved | ❌ Unmet — `INT-012`, `INT-022` |
| Every entry point has a state × error-place × persona row, every gap marked | ✅ row exists (PH4 L380); persona gap → `INT-032` |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52. Feature-level: F-REQ, F-SPEC, F-US, F-DESIGN; the implementation itself; the backend application does not exist (`DEC-007`).
- **Conformance matrix** (PH5 L79–86, with this pass's corrections):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-001 | US-P1-001 | 🟡 Implemented, unverified | `src/lib/academy.ts`, `VisionSection.tsx`, `CommendationPager.tsx` | no test |
| REQ-002 | US-P1-002 | 🟡 Implemented, unverified | `landing/data/metrics.ts`, `MetricsSection.tsx` | no test |
| REQ-003 | US-P1-003 | 🔴 **Not as specified** | `VisionSection.tsx` L7–38 | `INT-031`; no test |
| REQ-004 | US-X-001 | 🟡 Implemented, unverified | `NavBar.tsx`, `NavBar.types.ts` | no test |
| REQ-005 | US-P1-004, US-P2-005 | 🟡 Implemented, unverified | `NavBar.tsx` L291–311 | no test |
| REQ-006 | US-P1-005 | 🟡 Implemented, unverified | `Hero.tsx`, `RecentlyAdded.tsx` | no test |
| REQ-007 | US-X-002 | 🟡 Implemented, unverified, **non-conformant** | `MobileBottomNav.tsx`, `landingSections.ts` | `INT-030`; no test |
| REQ-008 | US-X-003 | 🟡 Implemented, unverified | `GradientWaves/GradientWaves.tsx` | `manual:` criterion |

- **Definition of Done for FEAT-01** (PH5 L189): lint ✅ · typecheck ✅ · unit ❌ · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** Story-driven E2E: none. Persona matrix test: none. Contract replay: N/A (no provider). Analytics diff: N/A (no SDK). Accessibility gate: none. Visual regression: none for `/`. Performance gate: none.
- **Dependency verification.** `ogl`, `gsap`, `motion`, `lucide-react` — permissive licences; advisory record absent → `INT-019`.
- **Capability verification.** The WebGL background is confirmed only manually.
- **State-transition verification.** N/A — `/` has no loading, error, offline or gated state.
- **Security and privacy verification.** `/` stores nothing; it reads the plaintext session blob (`INT-005`, `INT-011`).
- **Discoverability verification.** Root title and description only; no canonical, no preview data.
- **Content verification.** Official statements render from their single source ✅; the claim that `/` shows the seven goals is false → `INT-031`.
- **Accessibility conformance review.** Not performed; the known gaps are `INT-035` and `INT-012`.
- **Intake check.** All `INT-xxx` raised or cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 8 verified |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ❌ Unverified — accessibility on a core journey (`INT-035`) |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** Technical lead, requirements analyst, product owner, security owner, content owner, designer, QA — all collapse onto the human owner in a single-maintainer repository (LOG L102–117; `INT-016`). The operator owner is the academy staff (`INT-029`); the operator has no role on `/`.
- **Top risks for FEAT-01:**
  - Building on an assumption instead of a decision — the plan says "seven goals" and "header CTA only"; the code says otherwise (`INT-031`, `INT-032`).
  - Conformance verified by humans only — nothing on `/` has a test, a snapshot or a scan (`INT-009`, `INT-014`).
  - Theming drifting into redesign — the hero palette bypasses the token layer (`INT-035`).
  - Content duplicating the official copy — `SOCIAL_LINKS` exists twice (`INT-025`).
  - Dead code mistaken for product — eight built surfaces are unreachable (`INT-022`), and the navigation advertises four of them (`INT-030`).
  - Visual drift between viewports and themes — the fixed bottom navigation has no safe-area inset (`INT-012`).

**For FEAT-01 the page is built and mounted; what is missing is evidence and five product decisions. No test, snapshot or scan exists for `/`, two approved statements do not match the code, and the navigation advertises sections that are not there. Each is routed, none is decided here.**
