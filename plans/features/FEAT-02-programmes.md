# Development Plan — Gheras Academy · FEAT-02 Programme catalogue & detail (Next.js 16 App Router)

> **Scope.** `FEAT-02` only: `/all-programs`, `/programs/[programSlug]` and the `/programs` 404. Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §2 (plus touching §0/§12 rows). PLANS = `plans/old-old-docs/`, current generation.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US / F-DESIGN | `plans/old-old-docs/{REQUIREMENTS,SPECIFICATION,USER-STORIES}.md 16-50-00-398.md` · `DESIGN.md 16-50-00-399.md` |

**Interpretation / assumptions (confirm before execution):** The feature is built and mounted. This document states what it does, what PLANS approved, and where they disagree. Every disagreement and every not-mounted row is a product decision; none is decided here.

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- The catalogue is one in-repository source (`DEC-006`); no second copy of a programme record (F-US L60).
- No access state may appear on a programme card or page — every lesson is public (`DEC-008`; F-DESIGN L139–140).
- Copy lives in `src/features/programs/labels.ts` and the data modules; components never re-word it.

**ID conventions** — PH1 L101–113. Next free when written: `INT-036`. This document raises `INT-036`…`INT-040` and no `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** The catalogue lets a visitor find the academy's 11 programmes and understand any one: a filterable, searchable, sortable grid; a detail page with a brief, structured info sections and the programme's courses; and a branded 404.
- **Success criterion:** `REQ-009`…`REQ-013` pass for both personas on the support matrix. None is shown to pass today (PH5 L63).
- **Out of scope:** a CMS (`DEC-006`); a second language (`INT-013`); an access state (`DEC-008`); folder renaming (`INT-021`).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory* (PH1 L167–198; F-REQ L9–15). No new entry point requested.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 3 | `/all-programs` | Catalogue with search, status filter and sort | Public, identical | `programs/data/{programs,courses,categories}.ts` | server → `<Suspense>` → `AllProgramsPage` (client) |
| 4 | `/programs/[programSlug]` | Programme detail | Public, identical | `programs/data/{programs,programDetails,courses}.ts` | async server, `generateStaticParams`, `generateMetadata`, `notFound()` |
| 19 | `/programs` | The segment's 404 — there is no index page | Public | — | `not-found.tsx` |

*Feature inventory* — INVENTORY §2 rows with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 2.1 | Programme catalogue | Implemented | `REQ-009` · `US-P1-006` | `pages/AllProgramsPage.tsx`, `components/ProgramsGrid.tsx` |
| 2.2 | Catalogue hero with live counts | Implemented | none — `INT-039` | `components/ProgramsHero.tsx` |
| 2.3 | Programme search (Arabic-normalised) | Implemented | `REQ-009` · `US-P1-007` | `pages/AllProgramsPage.tsx` L14–16, L62–71 |
| 2.4 | Status filtering | Implemented | `REQ-009` · `US-P1-007` | `components/FilterBar.tsx` |
| 2.5 | Sorting | Implemented | `REQ-009` · `US-P1-007` | `pages/AllProgramsPage.tsx` L76–88 |
| 2.6 | Shareable filter URL | Implemented — **PLANS says it is absent** | none in a story — `INT-036` | `pages/AllProgramsPage.tsx` L18–57 |
| 2.7 | Live result count | Implemented | none — `INT-039` | `components/FilterBar.tsx`, `ProgramsMeta.tsx` |
| 2.8 | No-match empty state | Implemented | `US-P1-007` (partly) | `components/ProgramsGrid.tsx` |
| 2.9 | Programme card | Implemented | `REQ-010` · `US-P1-007` | `components/ProgramCard.tsx` |
| 2.10 | Status badges with live ping | Implemented | `REQ-010` | `labels.ts`, `components/ProgramCard.tsx` |
| 2.11 | Featured-programme ribbon | Implemented | `REQ-010` | `components/ProgramCard.tsx`, `data/programs.ts` L33 |
| 2.12 | Programme categories (display-only) | Implemented | none — `INT-039` | `data/categories.ts` |
| 2.13 | Programme detail page | Implemented | `REQ-011` · `US-P1-008` | `pages/ProgramDetailPage.tsx` |
| 2.14 | Breadcrumb trail | Implemented | none — `INT-039` | `pages/ProgramDetailPage.tsx` |
| 2.15 | Quick-glance brief chips | Implemented | `REQ-011` | `components/ProgramBriefChips.tsx` |
| 2.16 | Details explorer (modal) | Implemented | `REQ-011` | `components/ProgramInfoButtons.tsx`, `ProgramInfoDialog.tsx` |
| 2.17 | Dialog focus and escape handling | Implemented | none — `INT-039` | `components/ProgramInfoDialog.tsx` |
| 2.18 | Courses within a programme | Implemented | `REQ-011` | `pages/ProgramDetailPage.tsx`, `components/CourseCard.tsx` |
| 2.19 | Course difficulty levels | Implemented | none — `INT-039` | `labels.ts`, `components/CourseCard.tsx` |
| 2.20 | Duration aggregation and formatting | Implemented | none — `INT-039` | `data/lookup.ts` |
| 2.21 | Programme with no courses | Implemented | none — `INT-039` | `pages/ProgramDetailPage.tsx` |
| 2.22 | Static generation and metadata | Implemented | `REQ-012` · `US-X-004` | `src/app/programs/[programSlug]/page.tsx` |
| 2.23 | Flexible course URL resolution | Implemented — **two URL shapes, no canonical** | `INT-038` | `data/lookup.ts` |
| 2.24 | Programme 404 | Implemented | `REQ-013` · `US-P1-009` | `src/app/programs/not-found.tsx`, `components/ProgramNotFoundScreen.tsx` |
| 2.25 | Loading skeletons | catalogue and detail skeletons Implemented; `ProgramCardSkeleton` **Draft** | `INT-037` | `src/app/all-programs/page.tsx`, `components/CourseCardSkeleton.tsx`, `ProgramCardSkeleton.tsx` |

Attached from other sections: §0.4 typography primitives, §0.9 reduced motion, §0.12 reveal, §0.13 metadata; §12.6 dead code (`ProgramCardSkeleton`) → `INT-037`.

*Data & content inventory.* The feature stores nothing and owns no table (F-REQ L27–31). It reads `Program` (11 records), `ProgramDetails` (11 bundles, six closed section kinds), `Course` (25) and `ProgramCategory` (F-SPEC L18–25). Content facts that bear on acceptance: `rating` is set on all 11 programmes, `durationWeeks` on 3, `featured` on 1, `status` is `enrollable` on 3 and `followable` on 8 — **no programme is `upcoming`** (`data/programs.ts` L17–213).

*Content readiness* (PH1 L278–291): the 11 programmes ✅ (match `docs/programs/*.md`); detail sections ✅ authored for all 11; the 25-course / 51-lesson catalogue ⚠️ ready but untraced (`INT-020`).

*Planning inputs* — PH1 L293–306. `docs/programs/*.md` are binding for programme facts.

**3. Audience & goal analysis — personas** (PH1 L329–376)

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول |
|---|---|---|
| Label | `زائر` / `guest` | `مسجّل` / `authenticated` |
| Primary goal here | Find a programme and judge whether to follow it | Same |
| Capabilities | Catalogue, search, filter, sort, detail, 404 | **Identical** — no persona difference in this feature |
| Key question | "Which programme is for me, and what does it contain?" | Same |

**Persona rules:** behaviour is identical for both personas on every surface (PH2 L928); persona 3 has no role here; nothing is gated (`DEC-008`).

**4. Support matrix** — by reference: PH1 L380–403. Delta: none specific to this feature; the matrix itself is unapproved (`INT-018`).

**5. Constraints** — by reference: PH1 L407–429. Delta: `params` are Promises and `useSearchParams` needs `<Suspense>` (PH1 L413) — both honoured (`src/app/all-programs/page.tsx`).

**6. Integration path classification** — none: both routes are static-renderable from in-repository data and make no network calls (F-SPEC L39–53). Nothing business-critical; nothing to escalate.

**7. Scope baseline** — by reference: PH1 L469–482. Feature slice: none of the commercial constraints touches this feature beyond the global ones.

**8. Change-control note** — by reference: PH1 L486–498. Requests are in the intake table below.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — verbatim from PH1 L532–538; source `as-built`; layer `FE`.

| ID | Statement | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|
| REQ-009 | `/all-programs` lists every programme with status filter, free-text search and sort | P0 | P1, P2 | US-P1-006, US-P1-007 | Approved | Implemented |
| REQ-010 | A programme card shows title, description, instructor, student count, rating, duration and artwork | P0 | P1, P2 | US-P1-007 | Approved | Implemented, **duration absent on 8 of 11 cards** (`INT-040`) |
| REQ-011 | A programme detail page shows the programme brief and its structured info sections | P0 | P1, P2 | US-P1-008 | Approved | Implemented |
| REQ-012 | Programme pages publish per-programme title and description metadata | P1 | P1, P2 | US-X-004 | Approved | Implemented |
| REQ-013 | An unknown programme slug renders the branded programme 404 | P0 | P1, P2 | US-P1-009 | Approved | Implemented |
| REQ-068 | *(shared — owned by `FEAT-10`)* Catalogue is read from the data module | — | P1, P2 | US-P1-006 | Approved | Implemented |

*Glossary* (PH1 L679–699): **Program / برنامج**; **Status `enrollable` / `followable` / `upcoming`** — a content distinction, not access; **Course / مساق** (25); **`ijaza` / إجازة**.

**10. Access & entitlement model** (PH1 L703–763)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Catalogue, search, filter, sort | Full | Full | Public |
| 2 | Programme detail, info dialog, course list | Full | Full | Public |
| 3 | Programme 404 | Full | Full | Public |

**11. Non-functional requirements** — targets by reference PH1 L767–861. Feature state:
- **Accessibility:** no scan exists (F-DESIGN L144–179 lists the open items). Search field and sort control labelling, `aria-live` result count, dialog focus trap — none is verified → `INT-009`, `INT-018`.
- **Performance:** the detail route pre-renders over `PROGRAMS`; artwork through `next/image` (PH1 L791–792).
- **Discoverability & content:** per-programme title and description ✅ (`REQ-012`); no canonical address — the course route accepts two URL shapes → `INT-038`.
- **Platform & viewport:** the `table` info-section variant has no small-screen layout (F-DESIGN L229–230) → `INT-012`.
- **Release blockers:** none specific.
- **Security & privacy:** nothing stored, nothing transmitted.
- **Content governance:** programme copy from `programs/labels.ts` and the data modules (PH1 L855–861).

**12. Traceability rules** — PH1 L865–876. Here: 5 owned `REQ` (+ shared `REQ-068`) → 5 `US` → `FEAT-02` → `SPEC-02` → tests (all 🔧).

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 5 of 5; `REQ-010` is not satisfiable on current data → `INT-040` |
| Personas and access model defined | ✅ identical behaviour, decided gate |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` | ✅ no integration |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
Five stories, verbatim from F-US.

**Persona 1 — `US-P1-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P1-006 | As a visitor, I want to browse every programme the academy runs, so that I can find the one for me. | G: on /all-programs / W: the grid has rendered / T: all 11 programmes are listed, each with title, description, instructor, student count, rating and artwork | P0 | REQ-009, REQ-068 · FEAT-02, FEAT-10 | 🔧 allPrograms | Implemented — `AllProgramsPage.tsx` L59–98 |
| US-P1-007 | As a visitor, I want each programme to tell me enough on its card to compare them, so that I can narrow the list myself. | G: on /all-programs / W: the grid has rendered / T: each card shows the programme's title, description, instructor, student count, rating, duration and artwork; and when I use the filter bar or the sort control, Then the list narrows and reorders accordingly | P0 | REQ-009, REQ-010 · FEAT-02 | 🔧 filterBar | Implemented, **non-conformant on duration** — `durationWeeks` on 3 of 11 (`programs.ts` L27, L48, L68) → `INT-040`. Filter and sort: `AllProgramsPage.tsx` L62–88 |
| US-P1-008 | As a visitor, I want to open a programme and read what it contains, so that I can judge whether to follow it. | G: I open /programs/gheras-sharia / W: the page has rendered / T: the programme brief and every structured info section (specs, lists, tables, levels, series, links) are shown | P0 | REQ-011 · FEAT-02 | 🔧 programDetail | Implemented — info sections open from pill buttons in a dialog (INVENTORY 2.16) |
| US-P1-009 | As a visitor, I want a helpful page when I follow a programme link that does not exist, so that I am not left on a blank screen. | G: I open /programs/not-a-programme / W: the page has rendered / T: the branded programme not-found screen is shown with a real 404 status | P0 | REQ-013 · FEAT-02 | 🔧 e2e notFound | Implemented — `src/app/programs/not-found.tsx` |

**Persona 2 — `US-P2-xxx`** — N/A — this feature has no persona-2 story; behaviour is identical for both personas.

**Cross-persona — `US-X-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-X-004 | As a user, I want a programme page to describe itself in the browser tab and in a shared link, so that it is identifiable when shared. | G: I open /programs/gheras-sharia / W: the document head is read / T: the title is "غراس الشرعي \| أكاديمية غراس العلم" and the description is the programme's Arabic description; same for both personas | P1 | REQ-012 · FEAT-02 | 🔧 seo metadata | Implemented — `generateMetadata`, `src/app/programs/[programSlug]/page.tsx` |

#### 2.3 Per-feature specification
- **Purpose.** Let a visitor find the academy's programmes and understand any one of them (PH2 L900).
- **Related stories.** `US-P1-006`…`009`, `US-X-004`.
- **Business rules and validations.** One in-repository source (`PROGRAMS`, `PROGRAM_CATEGORIES`, `PROGRAM_DETAILS`); status is `enrollable | followable | upcoming`; `infoSections` is a closed union of six kinds; unknown slug → `notFound()`; `getCourseBySlugs` accepts slug or numeric id (PH2 L904–915).
- **Application flows.** *Main:* `/all-programs` → filter bar → card → detail → brief, info sections, course cards → watch page. *Alternate:* deep link to a pre-rendered slug. *Exception:* unknown slug → branded 404 (PH2 L917–922).
- **Interfaces and dependencies.** Entry points `/all-programs`, `/programs/[programSlug]`; data `programs/data/*`; no integrations; behaviour per persona identical.
- **Non-functional notes.** A skeleton renders inside `<Suspense>` while the client page hydrates.
- **Open questions.** `INT-020` (is the course catalogue real?), and `INT-036`…`INT-040` raised here.

#### 2.4 Feature index and sizing
`FEAT-02` — 2 entry points · 2 personas (0 delta) · 0 integration buckets · 5 stories · size **M** (PH2 L1319).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-009, REQ-068 | US-P1-006 | FEAT-02, FEAT-10 | SPEC-02, SPEC-10 | `/all-programs` | 🔧 allPrograms |
| REQ-010 | US-P1-007 | FEAT-02 | SPEC-02 | `/all-programs` | 🔧 filterBar |
| REQ-011 | US-P1-008 | FEAT-02 | SPEC-02 | `/programs/[slug]` | 🔧 programDetail |
| REQ-012 | US-X-004 | FEAT-02 | SPEC-02 | `/programs/[slug]` | 🔧 seo metadata |
| REQ-013 | US-P1-009 | FEAT-02 | SPEC-02 | `/programs` | 🔧 e2e notFound |

Rows verbatim from PH2 L1350–1354. Coverage (PH2 L1451, L1459–1460): all three addresses have ≥1 story; no orphan story.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ |
| Every entry point covered | ✅ 3 of 3 |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test written** (`INT-009`, `INT-014`) |
| Every persona's behaviour stated for every capability | ✅ identical and stated; capabilities without a story → `INT-039` |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: PH3 L38–115. Feature delta: none beyond the mandated stack — no validation, server-state, animation or playback library is used on these two routes; artwork is imported as modules and rendered through `next/image` (F-SPEC L50–53). Selection process and fallback rule: N/A — nothing outside the mandated stack is selected.

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548. Feature delta, as built:
- **Execution model.** The detail route is a true async server route (`generateStaticParams`, `generateMetadata`, `notFound()`). The catalogue is a server shell that hands off to a client page inside `<Suspense>` because it reads `useSearchParams` (`AllProgramsPage.tsx` L31–32).
- **Modules.** `src/features/programs/{pages,components,data,hooks,lib,types}` plus `labels.ts`.
- **Domain logic.** Pure lookups in `programs/data/lookup.ts` (`getProgramBySlug`, `getProgramDetails`, `getCoursesByProgram`, `getCourseBySlugs`, duration helpers).
- **State.** Filters, the info-dialog flag are local `useState`; the filter state is mirrored to the URL (`AllProgramsPage.tsx` L18–57).
- **Deviation P4.** `NavBar` is imported from `features/landing` (`AllProgramsPage.tsx` L7) → `INT-023`.
- **Diagrams.** By reference: F-SPEC L84–256 (UML, sequence, ERD — no table owned).

#### 3.3 Per-feature technical specification (SPEC-02 — PH3 L588–600, F-SPEC)

1. **Entry points & access.** `/all-programs` public, server → `<Suspense>` → client; `/programs/[programSlug]` public, async server, pre-rendered; `/programs` is the segment 404 with no index page. No guard; no persona difference.
2. **Data & domain model.** `Program`, `ProgramDetails`, `Course`, `ProgramCategory` — content, in-repository. `Program.enrollmentUrl` exists on 3 records and is never read by any component → `INT-037`.
3. **Server contracts.** None.
4. **Session & entitlement model.** None; fully public (`DEC-008`). Correction to F-SPEC L36: `isLessonPlayable` and `getPlayableLessons` still exist in the code (`data/lookup.ts` L44–49) — their fate is `FEAT-03`'s.
5. **Integration contracts.** None.
6. **State model per entry point.** `/all-programs`: loading = inline skeleton; empty = `EmptyState`; error ❌; offline ❌. `/programs/[slug]`: error = `notFound()` (PH4 L382–383).
7. **Content & copy sources.** `programs/data/programs.ts` (11), `programDetails.ts`, `programs/labels.ts`, artwork `src/public/programs/*` (PNG and SVG mixed → `INT-012`).
8. **Gaps and conflicts.** Untraced catalogue → `INT-020`; artwork parity → `INT-012`. Corrected in this pass: the filter state **is** in the URL (F-SPEC L82 and F-DESIGN L99–112 say otherwise) → `INT-036`. New: `INT-037`, `INT-038`, `INT-039`, `INT-040`.

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-02 |
| Entity and entry-point inventories reconcile with Phase 1 | ✅ |
| Every gated capability has a server-side enforcement point | ✅ N/A — nothing gated (`DEC-008`) |
| Stack, licences and version pins recorded and compliance-checked | ✅ by reference; `INT-016`, `INT-019` open |
| Zero unexplained gaps | ❌ Unmet — five gaps carried as `INT-036`…`INT-040` |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31. **Intake form:** what · why now · requester · cost of not doing it; log line at LOG L50–68.
- **Question trees by request type.** LOG L85–98, typed with the project's letters (LOG L33–46); the template's trees use different letters — `INT-033`.
- **Routing destinations.** LOG L33–46. **Governance rules.** Freeze gates LOG L72–81 (none closed); one line per decision; the Phase 5 orphan check. **Wiring into the other phases.** LOG L208–216.
- Design-review additions (➕) in F-DESIGN are backlog candidates under `INT-012`, `INT-018` and `INT-023`; they are proposals, not disagreements.

**Intake table for FEAT-02.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-003 | existing | C | Decide who hosts the lesson video | nothing here — F-SPEC L78 and F-US L84 cite it for the dead `enrollmentUrl`, which is not its subject | Phase 1 §6 | Open |
| INT-011 | existing | C | Set the security baseline | nothing here — F-SPEC L80 cites it for canonical URLs, which is not its subject | Phase 1 §11.5 + Phase 5 | Open |
| INT-012 | existing | D | Close the design-system gaps: radius tokens, spacing scale, safe-area insets | artwork format parity; `table` variant on small screens | Phase 4 | Open |
| INT-013 | existing | A | Decide the language scope | `titleEn` / `descriptionEn` are searchable but never rendered (`AllProgramsPage.tsx` L68–69) | Phase 1 §1 | Open |
| INT-020 | existing | G | Trace or retire the untraced catalogue content | the 25-course structure | Phase 1 §2.4 | Open |
| INT-023 | existing | E | Adopt one shared state model and one error taxonomy, and enforce the import bans | no section error state for the grid; navbar import | Phase 3 §3.2 | Open |
| INT-036 | **new** | C | Correct the plan: the catalogue filter state is already in the URL. F-SPEC L82 and F-DESIGN L99–112, L168 and question 1 say it is component state only. | SPEC-02 §8, DESIGN-02 §3 and §10 | Phase 3 §3.3 + Phase 4 — document conformance, no product change | Open — recommended default: record `?q`, `?status`, `?sort` as built; close the design question |
| INT-037 | **new** | C | Retire or wire two unused programme artefacts: `components/ProgramCardSkeleton.tsx` (never imported) and `Program.enrollmentUrl` (3 records, never rendered). | INVENTORY 2.25, §12.6; F-SPEC L78; PH1 L796 | Phase 3 §3.3 — data model | Open — recommended default: delete both |
| INT-038 | **new, product-wide** | C | Decide one canonical address per page. No address has `alternates.canonical` or `metadataBase`, and the course route resolves two shapes (`/programs/1/…` and `/programs/gheras-sharia/…`). | PH1 NFR-D2; F-SPEC L80; F-DESIGN L220; INVENTORY 11.5 | Phase 3 — homed in `FEAT-11` | Open — recommended default: slug form canonical, numeric form redirected |
| INT-039 | **new** | A | Confirm, or retire, catalogue capabilities that no approved requirement or story describes: hero counts, live result announcements, breadcrumbs, dialog focus handling, course level chip, duration totals, empty-programme state. | INVENTORY 2.2, 2.7, 2.12, 2.14, 2.17, 2.19–2.21 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: keep as built; add stories at the next free IDs |
| INT-040 | **new** | G | Supply the content the approved card requires. `durationWeeks` is set on 3 of 11 programmes, so `REQ-010`'s "duration" is absent on 8 cards; no programme is `upcoming`, so that filter and count are always zero. | `REQ-010`, `US-P1-006`, `US-P1-007`; `data/programs.ts` | Phase 1 §2.4 — content owner | Open — recommended default: supply durations, or mark duration optional in `REQ-010` |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅; approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

Tokens, theme set and component map are product-wide (PH4). Feature delta only.

1. **Identity audit** — PH4 L55–159. Delta: programme artwork mixes PNG and SVG for equivalent roles, with no size or format budget (F-SPEC L71, L79) → `INT-012`.
2. **Audience & goal alignment** — PH4 L161–175. Delta: the catalogue is the app's densest list surface; one system, no persona-specific density (F-DESIGN L9–10, L139–140).
3. **Theming strategy** — PH4 L177–207. Delta: the active filter chip pairs `bg-accent-green/20` with `text-accent-green` / `dark:text-green-leaf` — both accent tokens must flip together (F-DESIGN L191–193).
4. **Design tokens** — PH4 L209–251. Delta: none specific.
5. **Component mapping** — PH4 L253–297. Delta (F-DESIGN L69–83): `Input` as search field, `FilterBar` chips and a native `<select>` for sort, `ProgramCard`, `CourseCard`, `ProgramInfoDialog`, `ProgramNotFoundScreen`, shared `EmptyState`; no pagination (all 11 in one grid); no toast.
6. **Platform adaptation rules** — PH4 L299–315. Delta: long descriptions need `line-clamp-3` on cards; numeric columns need `tabular-nums`; the `table` info variant has no narrow-screen layout (F-DESIGN L160–162, L229).
7. **Assets & fonts** — PH4 L317–330. Delta: 11 artwork files under `src/public/programs/*`.
8. **Accessibility & localisation** — PH4 L332–357. Delta (F-DESIGN L144–179, none verified by a scan): unlabelled search and sort controls; result count not announced; no dialog primitive with a focus trap; rating needs a text alternative; status chips below 44 px.
9. **Surface states and how errors are shown** — PH4 L359–402. Rows at PH4 L382–383: `/all-programs` loading `AllProgramsLoadingSkeleton`, empty `EmptyState`, error ❌, offline ❌, gated ❌; `/programs/[slug]` error `notFound()`. "No matches" and "could not load" must look different; today only the first exists (F-DESIGN L116–126).
10. **Design proof** — PH4 L405–424. `/all-programs` (listing) and `/programs/[slug]` (detail) are two of the four proof surfaces; both render in all four theme combinations; **neither has a snapshot or a scan** → `INT-009`, `INT-014`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Token layer implemented | ✅ (`INT-012`) |
| Proof surfaces correct in every theme and direction | ⚠️ built; unreviewed — no snapshot, no scan |
| Tokens and component map approved | ❌ Unmet — `INT-012` |
| Every entry point has a state × error-place × persona row, every gap marked | ✅ rows exist; no section error state (`INT-023`) |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; feature-level F-REQ, F-SPEC, F-US, F-DESIGN; the implementation.
- **Conformance matrix** (PH5 L87–91):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-009 | US-P1-006, US-P1-007 | 🟡 Implemented, unverified | `programs/data/programs.ts`, `AllProgramsPage.tsx`, `FilterBar.tsx` | no test |
| REQ-010 | US-P1-007 | 🟡 Implemented, unverified, **duration on 3 of 11 cards** | `components/ProgramCard.tsx` | `INT-040`; no test |
| REQ-011 | US-P1-008 | 🟡 Implemented, unverified | `ProgramInfoButtons.tsx`, `programDetails.ts` | no test |
| REQ-012 | US-X-004 | 🟡 Implemented, unverified | `src/app/programs/[programSlug]/page.tsx` | no test |
| REQ-013 | US-P1-009 | 🟡 Implemented, unverified | `src/app/programs/not-found.tsx` | no test |

- **Definition of Done for FEAT-02** (PH5 L190): lint ✅ · typecheck ✅ · unit ❌ · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** Story-driven E2E: none. Persona matrix test: N/A (no gated capability). Contract replay: N/A. Analytics diff: N/A. Accessibility gate: none. Visual regression: none. Performance gate: none.
- **Dependency verification.** Mandated stack only; `INT-016`, `INT-019` open.
- **Capability verification.** Search, filter and sort are confirmed by reading the code only.
- **State-transition verification.** load → skeleton → content ✅ by inspection; load → error and offline paths do not exist.
- **Security and privacy verification.** Nothing stored or transmitted.
- **Discoverability verification.** Title and description on the detail route ✅; no canonical address (`INT-038`); `/all-programs` has static metadata (PH1 L803).
- **Content verification.** 11 programmes from one module ✅; durations missing on 8 (`INT-040`).
- **Accessibility conformance review.** Not performed.
- **Intake check.** All `INT-xxx` cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 5 |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ✅ none identified for this feature |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** All roles collapse onto the human owner (LOG L102–117; `INT-016`); the content owner owns programme facts (`docs/programs/*.md`).
- **Top risks for FEAT-02:**
  - Spec and code disagree — the plan says the filter state is not in the URL; it is (`INT-036`).
  - Content not ready — the approved card promises a duration that 8 programmes lack (`INT-040`).
  - Building on an assumption — the course catalogue is untraced (`INT-020`).
  - Conformance verified by humans only — two proof surfaces, zero snapshots or scans (`INT-009`, `INT-014`).
  - Discoverability — two URL shapes, no canonical (`INT-038`).
  - Dead code mistaken for product — `ProgramCardSkeleton`, `enrollmentUrl` (`INT-037`).

**For FEAT-02 the catalogue and detail pages are built and mounted and behave identically for both personas; what is missing is evidence, eight programme durations and five decisions. The plan's claim that filter state is not in the URL is stale. Each item is routed, none is decided here.**
