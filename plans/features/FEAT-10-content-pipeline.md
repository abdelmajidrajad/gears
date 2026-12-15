# Development Plan — Gheras Academy · FEAT-10 Content pipeline (Next.js 16 App Router)

> **Scope.** `FEAT-10` only: the in-repository content modules every other feature reads. Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §11.1 and the §0 rows that attach here (§0.6, §0.7). PLANS = `plans/old-old-docs/`, current generation.
> **As-built basis.** The working tree on 2026-12-13: HEAD `2115212` plus uncommitted changes, listed in `FEAT-11`.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US / F-DESIGN | `plans/old-old-docs/{REQUIREMENTS,SPECIFICATION,USER-STORIES,DESIGN}.md 16-50-00-427.md` |

**Interpretation / assumptions (confirm before execution):** This feature is built. It has no screen; it is a module graph — the official statements, the channel list and each feature's catalogue, compiled into the bundle. INVENTORY §11.1 is wrong about it: it calls the feature "specified only, no code", while the modules exist and PLANS marks two of its three requirements approved and as built. The code and PLANS agree; the inventory row is corrected below and logged as `INT-068`. No gap is decided here.

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- Official statements have exactly one home — `src/lib/academy.ts` L4–8 and `src/lib/academySocial.ts` L4–6; a surface that re-types a string that exists there breaks the content-governance rule (PH2 L1249–1250).
- Content stays in the source tree; no CMS (`DEC-006`).
- Feature content lives under `src/features/<feature>/data/` and is imported by that feature's own modules (PH2 L1240–1241).

**ID conventions** — PH1 L101–113. Next free when written: `INT-067`. This document raises `INT-067` and `INT-068` and no `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** The content pipeline gives the site one place to change an official statement and one place where every piece of content data lives. It exists so that the landing, the about page, the supervisor page, the auth layout, the footer and the contact page cannot drift into two versions of the same statement.
- **Success criterion:** `REQ-067` and `REQ-068` hold; `REQ-069` once the unreachable landing surfaces are decided.
- **Out of scope:** a CMS (`DEC-006`); a second language (`INT-013`); a content register as a build input (`INT-020` decides the untraced strings).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory.* None — no route, page or component (F-SPEC L9–12). No new entry point requested. Consumers: `FEAT-01`, `02`, `03`, `04`, `06`, `07`, `08` (F-REQ L15–23).

*Feature inventory* — the INVENTORY rows that attach here, with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 0.6 | Central academy identity and copy | Implemented | `REQ-061` · `US-X-013` | `src/lib/academy.ts` — 8 strings, L12–36 |
| 0.7 | Central social-channel registry | Implemented | `REQ-067` · `US-X-012` | `src/lib/academySocial.ts` — 5 channels, L23–50 |
| — | Programme, course, lesson catalogue modules | Implemented | `REQ-068` · `US-P1-006` | `src/features/programs/data/{programs,courses,lessons,programDetails,categories}.ts` |
| — | Feature content modules | Implemented | `REQ-068` | `src/features/{landing,eshop,auth,contact,privacy}/data/*` |
| 11.1 | *(INVENTORY row, corrected)* | **not "specified only"** — the feature is built | `INT-068` | — |
| — | Unreachable content: 9 landing components and 3 data modules | **Draft (Deferred)** | `REQ-069`; `INT-022` | `landing/components/{CategoriesSection,CategoryCard,OffersSection,OfferCard,MostEnrolled,Testimonials,OptionWheel,glassSurface,BorderGlow}`, `landing/data/{categories,offers,Testimonials}.ts` |

*Data & content inventory* (F-SPEC L16–30, checked against the tree)

| Module | Contents | Consumers |
|---|---|---|
| `src/lib/academy.ts` | `ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION`, `SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY` | root layout; landing (`VisionSection`, `CommendationPager`); about; supervisor (**one string**); auth layout |
| `src/lib/academySocial.ts` | `ACADEMY_SOCIAL_CHANNELS` — telegram, youtube, instagram, facebook, x (`placeholder: true`) | landing footer; contact page |
| `programs/data/*` | 11 programmes, 25 courses, 51 lessons, 11 detail bundles, 3 categories | `FEAT-02`, `FEAT-03` |
| `landing/data/*` | metrics, courses, sections, footer links; plus 3 unreachable modules | `FEAT-01` |
| `eshop/data/*` | 12 products, 12 reviews (+2 replies), 7 orders | `FEAT-06` |
| `auth/data/*` | 3 mock users, 44 countries | `FEAT-04` |
| `contact/data/contact.ts` | 6 channels, `SOCIAL_LINKS` (4), `FATAYAT_GHERAS` (4), map URLs | `FEAT-07` |
| `privacy/data/privacyPolicy.ts` | 9 sections, last-updated date, contact e-mail | `FEAT-08` |

Nothing here is user data and nothing is stored.

*Content readiness* (PH1 L278–291): official statements ✅ traced to the profile PDF; 12 landing strings untraced (`INT-020`); the `x` channel is a placeholder that renders as a working link to the platform home page (`academySocial.ts` L44–49) → `INT-028`.

*Planning inputs* — PH1 L293–306: the profile PDF transcription is binding for official statements.

**3. Audience & goal analysis — personas** (PH1 L329–376)

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول |
|---|---|---|
| Primary goal here | See the academy's statements and channels, correct and current | **Identical** |
| Capabilities | None of its own — it is consumed through other features | **Identical** |
| Key question | "Is this the academy's real account and real statement?" | Same |

**Persona rules:** identical (PH2 L1256). Persona 3: the content owner is the academy staff; no operator surface applies (`INT-029` covers the operator persona).

**4. Support matrix** — N/A for this feature — it has no surface; the matrix of each consuming feature applies. The product matrix is unapproved (`INT-018`).

**5. Constraints** — by reference: PH1 L407–429. Delta: content is read at module scope and versioned with the code; a catalogue change is a code change (`DEC-006`).

**6. Integration path classification** — none. One external asset: country flags from `flagcdn.com`, allowlisted in `images.remotePatterns` (F-SPEC L47–50). Not business-critical.

**7. Scope baseline** — by reference: PH1 L469–482. Feature slice: *official statements must never render a second, divergent copy*.

**8. Change-control note** — by reference: PH1 L486–498. Requests are in the intake table below.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — verbatim from PH1 L630–634 and F-REQ L29–31.

| ID | Statement | Source | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|---|
| REQ-067 | The academy's official social channels exist in exactly one module | as-built | P0 | P1, P2 | US-X-012 | Approved | Implemented |
| REQ-068 | The programme, course and lesson catalogue is served from in-repository data modules | as-built | P0 | P1, P2 | US-P1-006 | Approved | Implemented |
| REQ-069 | All content data is reachable from a rendered surface | — | P1 | P1, P2 | — | **Deferred** | **Draft (Deferred)** — `INT-022` |

*Glossary* (PH1 L679–699): **Official statement** — a string quoted verbatim from the profile PDF. **Single-source module** — `src/lib/academy.ts` or `src/lib/academySocial.ts`. **Content register** — the list of strings with their PDF source; 12 landing strings have none (`INT-020`). **فتيات غراس** — the women's community with its own four channels.

**10. Access & entitlement model** (PH1 L703–763) — N/A — no capability is gated or addressed; content is public through its consumers.

**11. Non-functional requirements** — targets by reference PH1 L767–861. Feature state:
- **Content governance:** one home per official statement, enforced by convention only (F-SPEC L34–37); broken on `/supervisor` (`INT-062`).
- **Security & privacy:** no personal data.
- Everything else: N/A — no surface, no runtime behaviour.

**12. Traceability rules** — PH1 L865–876. Here: 2 `REQ` → 2 `US` (one of its own, one shared) → `FEAT-10` → `SPEC-10` → tests (all 🔧); `REQ-069` has no story by explicit deferral.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 3 of 3 — one explicitly deferred (`INT-022`) |
| Personas and access model defined | ✅ N/A surface; identical behaviour |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` on a business-critical integration | ✅ no business-critical integration |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
One story of its own, verbatim from F-US.

**Persona 1 — `US-P1-xxx`** — N/A — no persona-1 story.

**Persona 2 — `US-P2-xxx`** — N/A — no persona-2 story.

**Cross-persona — `US-X-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-X-012 | As a user, I want to reach the academy's community channels, so that I can join its community. | G: on /contact-us / W: the community band has rendered / T: the فتيات غراس channel links are shown, and every social link resolves to the account recorded in the single-source channel module; same for both personas | P2 | REQ-056, REQ-067 · FEAT-07, FEAT-10 | 🔧 socialLinks | Implemented, with one caveat. The academy's links derive from `ACADEMY_SOCIAL_CHANNELS` (`contact/data/contact.ts` L82–97). The four فتيات غراس links are recorded in `contact.ts` L99–125, **not** in the single-source channel module → `INT-067` |

#### 2.3 Per-feature specification
- **Purpose.** Give the site one place to change an official statement, and one place where every piece of content data lives (PH2 L1232–1233).
- **Related stories.** `US-X-012` (and `US-X-013`, owned by `FEAT-09`).
- **Business rules and validations.** `src/lib/academy.ts` and `src/lib/academySocial.ts` are the only homes for official statements; feature content lives under `src/features/<feature>/data/`; the `SOCIAL_LINKS` export name is used twice with two shapes and two memberships (PH2 L1237–1243).
- **Application flows.** *Main:* the content owner edits `src/lib/academy.ts` → every surface that reads it updates on the next build. *Alternate:* new copy goes in that feature's `labels.ts`. *Exception:* a surface re-types a string that exists in `academy.ts` → the rule is broken and must be reported (PH2 L1245–1250). As built that exception has happened once — on `/supervisor` (`INT-062`).
- **Interfaces and dependencies.** No entry point. Data: the modules in Phase 1. No integrations. *Behaviour per persona:* identical.
- **Non-functional notes.** Nine landing components and three landing data modules are unreachable.
- **Open questions.** `INT-020`, `INT-022`, `INT-025`, `INT-028`, and `INT-067`, `INT-068` raised here.

#### 2.4 Feature index and sizing
`FEAT-10` — cross-cutting (0 entry points) · 2 personas · 0 integration buckets · 2 stories · size **S** (PH2 L1327).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-056, REQ-067 | US-X-012 | FEAT-07, FEAT-10 | SPEC-07, SPEC-10 | `/contact-us`, `/` | 🔧 socialLinks |
| REQ-068 | US-P1-006 | FEAT-02, FEAT-10 | SPEC-02, SPEC-10 | `/all-programs` | 🔧 allPrograms |
| REQ-061 | US-X-013 | FEAT-08, FEAT-09, FEAT-10 | SPEC-08, SPEC-09, SPEC-10 | all | ✅ Button + 🔧 theme |

Rows verbatim from PH2 L1350, L1392 and L1403. Coverage: no address to cover; no orphan story. `REQ-069` has no story by explicit deferral.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ⚠️ 2 of 3 — `REQ-069` deferred with a reason (`INT-022`) |
| Every entry point covered | ✅ N/A — no entry point |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test written** |
| Every persona's behaviour stated for every capability | ✅ identical |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: PH3 L38–115. Feature delta: none — plain TypeScript modules. Selection process and fallback rule: N/A — nothing outside the mandated stack is selected.

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548. Feature delta, as built:
- **Execution model.** No runtime behaviour: a module graph, read at module scope and compiled into the bundle (F-SPEC L39–41).
- **Key abstractions.** `AcademyIdentity` and `AcademySocialChannel` (with `placeholder`).
- **Two kinds of content, two rules** (F-SPEC L32–37): official statements have one home in `src/lib/`, enforced by convention; catalogue and feature content have one module per feature, enforced by the folder convention.
- **Deviation P8 (single source).** `SOCIAL_LINKS` is exported twice with two shapes — `landing/data/footer.ts` L12 (5 channels) and `contact/data/contact.ts` L82 (4) → `INT-025`.
- **Diagrams.** By reference: F-SPEC L73–225 (UML, sequence, ERD — no table).

#### 3.3 Per-feature technical specification (SPEC-10 — PH3 L692–704, F-SPEC)

1. **Entry points & access.** None.
2. **Data & domain model.** The modules in Phase 1.
3. **Server contracts.** None.
4. **Session & entitlement model.** None.
5. **Integration contracts.** None; `flagcdn.com` is allowlisted for flags.
6. **State model.** None — stateless by design.
7. **Content & copy sources.** This feature **is** the content source.
8. **Gaps and conflicts.** The seven rows of F-SPEC L61–71 stand except one: the seven goals are **not** duplicated — they exist once, in `AboutPage.tsx` (`INT-063`). New: `INT-067` (community channels' home), `INT-068` (inventory correction).

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-10 |
| Entity and entry-point inventories reconcile with Phase 1 | ❌ Unmet — INVENTORY §11.1 and F-SPEC L68 contradict the code (`INT-068`, `INT-063`) |
| Every gated capability has a server-side enforcement point | ✅ N/A — nothing gated |
| Stack, licences and version pins recorded and compliance-checked | ✅ by reference; `INT-016`, `INT-019` open |
| Zero unexplained gaps | ❌ Unmet — six existing plus two new |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31. **Intake form:** LOG L50–68.
- **Question trees by request type.** LOG L85–98, project letters (LOG L33–46); the template's trees differ — `INT-033`.
- **Routing destinations.** LOG L33–46. **Governance rules.** Freeze gates LOG L72–81 (none closed); one line per decision; the Phase 5 orphan check. **Wiring into the other phases.** LOG L208–216.

**Intake table for FEAT-10.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-020 | existing | G | Trace or retire the untraced catalogue content | 12 landing strings with no PDF source | Phase 1 §2.4 | Open |
| INT-022 | existing | A | Decide the fate of the unreachable landing surfaces | `REQ-069`; 9 components and 3 data modules | Phase 1 §2.4 + Phase 4 | Open |
| INT-025 | existing | C | Remove the duplication and decide the copy-externalisation rule | `SOCIAL_LINKS` exported twice | Phase 3 §3.2.10 | Open |
| INT-028 | existing | G | Confirm the academy's official contact address | the `x` channel is a placeholder rendered as a working link | Phase 1 §2.4 | Open |
| INT-062 | raised in `FEAT-08` | B | `/supervisor` re-types strings that exist in `academy.ts` | the single-source rule | Phase 2 — conformance | Open |
| INT-063 | raised in `FEAT-08` | C | The goals are written once, not twice | F-SPEC L36 and L68 repeat the duplication claim | Phase 3 + Phase 4 — document conformance | Open |
| INT-067 | **new** | C | Decide where the فتيات غراس community channels live. `US-X-012` requires every social link to resolve to the single-source channel module; the four community links are recorded in `contact/data/contact.ts` L99–125 and `academySocial.ts` holds only the academy's five. | `REQ-056`, `REQ-067`, `US-X-012` | Phase 3 §3.3 — content home | Open — recommended default: add the community channels to `academySocial.ts` as a second export |
| INT-068 | **new** | C | Correct the inventory: INVENTORY §11.1 lists `FEAT-10` as "specified only, no code". The feature is built — `src/lib/academy.ts`, `src/lib/academySocial.ts` and `src/features/*/data/*` — and PLANS marks `REQ-067` and `REQ-068` approved and as built. | INVENTORY §11.1, §11 table | Phase 1 §2 — inventory correction, no product change | Open — recommended default: reword the row; FEAT-10 moves from "not implemented" to "implemented, one requirement deferred" |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅; approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

This feature has no surface, so most items do not apply. The rendering rules for official content are in F-DESIGN; the product-level rules are in PH4.

1. **Identity audit** — by reference: PH4 L55–159; F-DESIGN. The identity strings this feature supplies are verbatim from the profile PDF.
2. **Audience & goal alignment** — N/A — no surface.
3. **Theming strategy** — N/A — no surface.
4. **Design tokens** — N/A — no surface.
5. **Component mapping** — N/A — no component.
6. **Platform adaptation rules** — N/A — no surface.
7. **Assets & fonts** — by reference: PH4 L317–328; the imagery that accompanies the content is each consuming feature's.
8. **Accessibility & localisation** — by reference: PH4 L348–355. Copy is centralised in `profile/labels.ts` and `programs/labels.ts` and inline elsewhere (`INT-025`); the data model carries unused `*En` fields (`INT-013`).
9. **Surface states and how errors are shown** — N/A — no surface and nothing to fail.
10. **Design proof** — N/A — no surface to prove.

**Exit criteria:** all five — N/A — no surface; the design system's exit criteria are assessed in `FEAT-09`.

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; F-REQ, F-SPEC, F-US, F-DESIGN; the implementation; the profile PDF for official statements.
- **Conformance matrix** (PH5 §2.2):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-067 | US-X-012 | 🟡 Implemented, unverified | `src/lib/academySocial.ts` L23–50; `landing/data/footer.ts` L12; `contact/data/contact.ts` L82–97 | no test; community links outside the module (`INT-067`) |
| REQ-068 | US-P1-006 | 🟡 Implemented, unverified | `src/features/programs/data/*` | no test |
| REQ-069 | — | ⏸ Deferred | — | `INT-022` |

- **Definition of Done for FEAT-10** (PH5 §3): lint ✅ · typecheck ✅ · unit ❌ · visual N/A · accessibility scan N/A · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** None — no test of any kind covers this feature.
- **Dependency verification.** N/A.
- **Capability verification.** N/A — no runtime behaviour.
- **State-transition verification.** N/A.
- **Security and privacy verification.** No personal data in any content module; the auth mock holds sample users in cleartext (`INT-011`).
- **Discoverability verification.** N/A.
- **Content verification.** Official statements traced to the PDF ✅; one string set re-typed on `/supervisor` (`INT-062`); 12 landing strings untraced (`INT-020`); three content modules never render (`INT-022`).
- **Accessibility conformance review.** N/A.
- **Intake check.** All `INT-xxx` cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 3 |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ❌ Unverified — one divergent copy of an official statement (`INT-062`) |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** All roles collapse onto the human owner (LOG L102–117; `INT-016`); the content owner owns the profile PDF's statements and the channel accounts.
- **Top risks for FEAT-10:**
  - Content duplicating the official copy — one surface re-types strings that exist in the module (`INT-062`).
  - Building on an assumption — the inventory says this feature does not exist; it does (`INT-068`). Two places in the plan say the goals are duplicated; they are not (`INT-063`).
  - A link that misleads — the `x` channel renders as a working link to a platform home page (`INT-028`).
  - Dead content mistaken for product — three data modules and nine components never render (`INT-022`).
  - Untraced copy — 12 landing strings with no PDF source (`INT-020`).

**For FEAT-10 the content layer is built and single-sourced for the academy's statements and channels, and one requirement is deferred until the unreachable landing surfaces are decided. Its inventory row was wrong, which is corrected and logged. Each is routed, with four existing and two new intake items, plus two carried from `FEAT-08`; none is decided here.**
