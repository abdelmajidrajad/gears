# Development Plan — Gheras Academy · FEAT-08 Institutional & legal content (Next.js 16 App Router)

> **Scope.** `FEAT-08` only: `/about-us`, `/privacy-policy` and `/supervisor`. Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §8. PLANS = `plans/old-old-docs/`, current generation.
> **As-built basis.** The working tree on 2026-12-13: HEAD `2115212` plus uncommitted changes, listed in `FEAT-11`.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US / F-DESIGN | `plans/old-old-docs/REQUIREMENTS.md 16-50-00-416.md` · `SPECIFICATION.md 16-50-00-417.md` · `USER-STORIES.md 16-50-00-422.md` · `DESIGN.md 16-50-00-415.md` |

**Interpretation / assumptions (confirm before execution):** Three static pages are built and mounted to publish the academy's official statements. Two of the three do exactly what was approved. The supervisor page shows the right biography from the wrong place: it is written inside the page, not read from the single-source module. None of the gaps is decided here.

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- Official statements exist in exactly one module and are never re-typed — `src/lib/academy.ts` L4–8; a divergent second copy is a release blocker (PH1 L818–819).
- The policy's table of contents and body read one section list, so they cannot drift (PH2 L1163–1164).
- These pages have no error surface, and none may be added (F-DESIGN L124–126).

**ID conventions** — PH1 L101–113. Next free when written: `INT-062`. This document raises `INT-062`…`INT-064` and no `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** Three pages publish what the academy says about itself: its story and goals, its legal notice, and its general supervisor.
- **Success criterion:** `REQ-058`…`REQ-060` pass for both personas. None is shown to pass today (PH5 §2.1).
- **Out of scope:** a CMS (`DEC-006`); a second language (`INT-013`).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory* (PH1 L167–198; F-REQ L13–17). No new entry point requested.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 2 | `/about-us` | Founding story, seven goals, supervisor summary | Public, identical | `src/lib/academy.ts`; goals inline in the page | server shell → client; description = `ACADEMY_VISION` |
| 16 | `/privacy-policy` | Privacy policy with a table of contents | Public, identical | `privacy/data/privacyPolicy.ts` | server shell → client; `metadata` + `robots: index/follow` |
| 18 | `/supervisor` | General supervisor's biography | Public, identical | `src/lib/academy.ts` (**one string only**) | server shell → client; static `metadata` |

*Feature inventory* — INVENTORY §8 rows with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 8.1 | About page hero | Implemented | none — `INT-064` | `features/about/pages/AboutPage.tsx` L102–107; `src/components/PageHero/PageHero.tsx` |
| 8.2 | Vision statement block | Implemented | none — `INT-064` | `features/about/pages/AboutPage.tsx` |
| 8.3 | Mission goals grid — seven numbered goals | Implemented | `REQ-058` · `US-P1-028` | `features/about/pages/AboutPage.tsx` |
| 8.4 | Section dock navigation | Implemented | none — `INT-064` | `features/about/pages/AboutPage.tsx` L10; `landing/components/Dock/Dock.tsx` |
| 8.5 | Mentor profile card | Implemented | none — `INT-064` | `features/about/pages/AboutPage.tsx` L13, L45 |
| 8.6 | Academic journey timeline | Implemented | none — `INT-064` | `features/about/pages/AboutPage.tsx` |
| 8.7 | Achievements section | Implemented | none — `INT-064` | `features/about/pages/AboutPage.tsx` |
| 8.8 | Programmes CTA | Implemented | none — `INT-064` | `features/about/pages/AboutPage.tsx` |
| 8.9 | Supervisor profile hero | Implemented — **name written in the page, not read from the module** | `REQ-060` · `US-P1-030` → `INT-062` | `features/supervisor/pages/SupervisorPage.tsx` L10, L28 |
| 8.10 | Supervisor section table of contents | Implemented | none — `INT-064` | `features/supervisor/pages/SupervisorPage.tsx` |
| 8.11 | Academic biography timeline | Implemented | `REQ-060` (partly) | `features/supervisor/pages/SupervisorPage.tsx` |
| 8.12 | Academic record | Implemented | `REQ-060` (partly) | `features/supervisor/pages/SupervisorPage.tsx` |
| 8.13 | Teachers and commentaries gallery | Implemented | `REQ-060` (partly) | `features/supervisor/pages/SupervisorPage.tsx` |
| 8.14 | Closing CTA panels | Implemented | none — `INT-064` | `features/supervisor/pages/SupervisorPage.tsx` |
| 8.15 | Privacy policy page | Implemented | `REQ-059` · `US-P1-029` | `features/privacy/pages/PrivacyPolicyPage.tsx` L66; `privacy/privacy.css` L5 |
| 8.16 | Policy table of contents with scrollspy | Implemented | `REQ-059` | `features/privacy/components/PolicyToc.tsx`, `hooks/useActiveSection.ts` L22 |
| 8.17 | Rich policy content blocks | Implemented | none — `INT-064` | `features/privacy/components/PolicySection.tsx` |
| 8.18 | Policy contact block | Implemented | none — `INT-064`; `INT-028` | `features/privacy/components/PolicyContact.tsx`; `data/privacyPolicy.ts` L7 |

Attached from other sections: §0.6 (the identity module) — its "exactly one module" rule is broken by `/supervisor` → `INT-062`.

*Data & content inventory.* Nothing stored. Read: `src/lib/academy.ts` — eight strings (`ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION`, `SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY`); `privacy/data/privacyPolicy.ts` — nine sections with ids, `lastUpdated: 'آخر تحديث: أغسطس ٢٠٢٦'`, `PRIVACY_CONTACT_EMAIL = 'privacy@gheras.academy'` (L7, L12). Written inside pages rather than in a module: the seven goals (`AboutPage.tsx`), the supervisor's name and biography (`SupervisorPage.tsx`).

Who reads the supervisor strings from the module, as built:

| String | Read by |
|---|---|
| `SUPERVISOR_BIRTH_PERIOD` | `/supervisor` (L10), `/about-us` (L13) |
| `SUPERVISOR_NAME`, `SUPERVISOR_SUMMARY` | the landing pager only (`CommendationPager.tsx` L43–47) — **not `/supervisor`** |

*Content readiness* (PH1 L278–291): all statements ready and traced to the profile PDF ✅; two contact e-mail addresses (`INT-028`).

*Planning inputs* — PH1 L293–306.

**3. Audience & goal analysis — personas** (PH1 L329–376)

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول |
|---|---|---|
| Primary goal here | Understand the academy and who leads it; read its policy | **Identical** |
| Capabilities | All three pages | **Identical** |
| Key question | "Who is behind this, and what do they do with my data?" | Same |

**Persona rules:** identical; official statements are the same for everyone (F-DESIGN L139). Persona 3: no role.

**4. Support matrix** — by reference: PH1 L380–403. Delta: none specific; the matrix itself is unapproved (`INT-018`).

**5. Constraints** — by reference: PH1 L407–429. Delta: none specific.

**6. Integration path classification** — none: all three pages are static and make no network call (F-SPEC L39–41). Nothing business-critical; nothing to escalate.

**7. Scope baseline** — by reference: PH1 L469–482. Feature slice: *official statements must never render a second, divergent copy* — this feature is where that constraint lives.

**8. Change-control note** — by reference: PH1 L486–498. Requests are in the intake table below.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — verbatim from PH1 L611–616 and F-REQ L23–26.

| ID | Statement | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|
| REQ-058 | `/about-us` tells the academy's founding story and publishes the seven official goals | P0 | P1, P2 | US-P1-028 | Approved | Implemented |
| REQ-059 | `/privacy-policy` publishes the privacy policy with a navigable table of contents | P0 | P1, P2 | US-P1-029 | Approved | Implemented |
| REQ-060 | `/supervisor` publishes the general supervisor's biography from the single-source module | P0 | P1, P2 | US-P1-030 | Approved | **Draft** — only the birth period is read from the module (`INT-062`) |
| REQ-061 | The academy's official identity, mission, vision and supervisor strings exist in exactly one module | P0 | P1, P2 | US-X-013 (owned by FEAT-09) | Approved | Implemented for the module; broken by `/supervisor`'s inline copy (`INT-062`) |

*Glossary* (PH1 L679–699): **Profile document / الملف التّعريفيّ** — the 33-page PDF every official string is quoted from. **Seven official goals** — the academy's stated goals (PDF p.4), published on `/about-us`. **`ijaza` / إجازة**.

**10. Access & entitlement model** (PH1 L703–763)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Read `/about-us`, `/privacy-policy`, `/supervisor` | Full | Full | Public |

**11. Non-functional requirements** — targets by reference PH1 L767–861. Feature state:
- **Accessibility:** three long documents with no skip link; heading order and `aria-current` on the table of contents unverified (F-DESIGN L143–173). No scan → `INT-009`.
- **Performance:** static content; local PNG portraits.
- **Discoverability & content:** `/about-us` takes its description from `ACADEMY_VISION`; no canonical (`INT-038`).
- **Security & privacy:** the policy describes stores that do not exist yet and must be re-verified when they do (`INT-011`).
- **Content governance:** one module for official strings — violated on `/supervisor` (`INT-062`).

**12. Traceability rules** — PH1 L865–876. Here: 3 `REQ` (+ shared `REQ-061`) → 3 `US` → `FEAT-08` → `SPEC-08` → tests (all 🔧).

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 4 of 4; `REQ-060` is approved and not met as written (`INT-062`) |
| Personas and access model defined | ✅ |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` on a business-critical integration | ✅ no integration |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
Three stories, verbatim from F-US.

**Persona 1 — `US-P1-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P1-028 | As a visitor, I want to read the academy's story, so that I understand its origin. | G: on /about-us / W: the page has rendered / T: the founding story and the seven goals are shown, and the goals match the ones published on the landing page | P0 | REQ-058 · FEAT-08 | 🔧 aboutPage | Implemented — story and goals shown (`AboutPage.tsx`). The last clause cannot hold: the landing publishes no goals → `INT-031` |
| US-P1-029 | As a visitor, I want to read the privacy policy and jump to a section, so that I can find what concerns me. | G: on /privacy-policy / W: the page has rendered / T: the policy sections are listed in a table of contents, and choosing an entry scrolls to and marks that section as active | P0 | REQ-059 · FEAT-08 | 🔧 policyToc | Implemented — `PolicyToc.tsx`, `useActiveSection.ts` L22 |
| US-P1-030 | As a visitor, I want to read about the academy's general supervisor, so that I know who leads it. | G: on /supervisor / W: the page has rendered / T: the supervisor's name, dates, education and teachers are shown, and they match the strings in src/lib/academy.ts | P0 | REQ-060 · FEAT-08 | 🔧 supervisorPage | **Draft** — shown, but only the dates come from the module (`SupervisorPage.tsx` L10) → `INT-062` |

**Persona 2 — `US-P2-xxx`** — N/A — no persona-2 story; behaviour is identical.

**Cross-persona — `US-X-xxx`** — N/A — the one cross-persona story, `US-X-013`, is owned by `FEAT-09`.

#### 2.3 Per-feature specification
- **Purpose.** Publish the academy's story, its supervisor, and its legal notice (PH2 L1155).
- **Related stories.** `US-P1-028`…`030`, `US-X-013`.
- **Business rules and validations.** Identity, mission, vision, supervisor name, birth period and summary come only from `src/lib/academy.ts`; the policy is one data structure with a section id per entry; the policy's contact e-mail is `privacy@gheras.academy` (PH2 L1159–1165). As built, `/supervisor` breaks the first rule.
- **Application flows.** *Main:* `/about-us` → hero → story → goals → supervisor section. *Alternate:* `/privacy-policy` → table of contents → the active section tracks the scroll. *Exception:* none — every section is static (PH2 L1167–1172).
- **Interfaces and dependencies.** Entry points #2, #16, #18; data `src/lib/academy.ts`, `privacy/data/privacyPolicy.ts`. No integrations. *Behaviour per persona:* identical.
- **Non-functional notes.** `AboutPage.tsx` is a single 596-line client component; the privacy page's CSS lives in `privacy/privacy.css`.
- **Open questions.** `INT-031` (carried), and `INT-062`…`INT-064` raised here.

#### 2.4 Feature index and sizing
`FEAT-08` — 3 entry points · 2 personas (0 delta) · 0 integration buckets · 4 stories · size **M** (PH2 L1325).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-058 | US-P1-028 | FEAT-08 | SPEC-08 | `/about-us` | 🔧 aboutPage |
| REQ-059 | US-P1-029 | FEAT-08 | SPEC-08 | `/privacy-policy` | 🔧 policyToc |
| REQ-060 | US-P1-030 | FEAT-08 | SPEC-08 | `/supervisor` | 🔧 supervisorPage |
| REQ-061 | US-X-013 | FEAT-08, FEAT-09, FEAT-10 | SPEC-08, SPEC-09, SPEC-10 | all | ✅ Button + 🔧 theme |

Rows verbatim from PH2 L1393–1395 and L1403. Coverage (PH2 L1453–1457): all three addresses have ≥1 story; no orphan story.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ |
| Every entry point covered | ✅ 3 of 3 |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test written** |
| Every persona's behaviour stated for every capability | ✅ identical and stated; capabilities without a story → `INT-064` |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: PH3 L38–115. Feature delta: none — no library beyond the mandated stack is used on these three routes. Selection process and fallback rule: N/A — nothing outside the mandated stack is selected.

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548. Feature delta, as built:
- **Execution model.** Three client pages under server shells with static metadata. No network call, no server action.
- **Modules.** `src/features/{about,supervisor,privacy}/pages`; `privacy/{components,data,hooks,schema,privacy.css}`; shared `src/components/PageHero/PageHero.tsx`.
- **Key abstractions.** `AcademyIdentity` (`src/lib/academy.ts`); `PrivacyPolicy` and `PolicySection` — the closed shape the table of contents and the body both read.
- **State.** One piece: the active policy section (`useActiveSection`).
- **Deviation P4 (downward dependencies).** `AboutPage.tsx` imports `landing/components/Dock/Dock` (L10); both pages import the landing's `NavBar`, `useAuthState` and `useReveal` (L9–12; `SupervisorPage.tsx` L7–9) → `INT-023`.
- **Deviation P8 (single source).** The supervisor's name and biography are written in `SupervisorPage.tsx`; the seven goals are written in `AboutPage.tsx` → `INT-062`.
- **Diagrams.** By reference: F-SPEC L72–246 (UML, sequence, ERD — no table).

#### 3.3 Per-feature technical specification (SPEC-08 — PH3 L666–678, F-SPEC)

1. **Entry points & access.** Three public routes, identical for both personas. No state beyond the active policy section.
2. **Data & domain model.** `AcademyIdentity`, `AcademySocialChannel`, `PrivacyPolicy`, `PolicySection`. Correction to F-SPEC L27–28: the seven goals exist in **one** place, `AboutPage.tsx`; `VisionSection.tsx` holds none.
3. **Server contracts.** None.
4. **Session & entitlement model.** None; the pages do not read the session for content (the shared navbar does, for its CTA).
5. **Integration contracts.** None; the supervisor page renders local images from `src/public/supervisor/*.png`.
6. **State model per entry point.** Static content on all three; the only state is the policy's active section. No loading, error or offline state.
7. **Content & copy sources.** `src/lib/academy.ts`; `privacy/data/privacyPolicy.ts`; inline in `AboutPage.tsx` and `SupervisorPage.tsx`.
8. **Gaps and conflicts.** F-SPEC L61–70 stands except two rows: the goals are not duplicated, and the policy **does** carry a last-updated date (`privacyPolicy.ts` L12, rendered at `PrivacyPolicyPage.tsx` L66). New in this pass: `INT-062`, `INT-063`, `INT-064`.

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-08 |
| Entity and entry-point inventories reconcile with Phase 1 | ❌ Unmet — F-SPEC L56 names the module as the supervisor page's source; the page reads one string from it (`INT-062`) |
| Every gated capability has a server-side enforcement point | ✅ N/A — nothing gated |
| Stack, licences and version pins recorded and compliance-checked | ✅ by reference; `INT-016`, `INT-019` open |
| Zero unexplained gaps | ❌ Unmet — four existing plus three new |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31. **Intake form:** LOG L50–68.
- **Question trees by request type.** LOG L85–98, project letters (LOG L33–46); the template's trees differ — `INT-033`.
- **Routing destinations.** LOG L33–46. **Governance rules.** Freeze gates LOG L72–81 (none closed); one line per decision; the Phase 5 orphan check. **Wiring into the other phases.** LOG L208–216.
- Design-review additions (➕) in F-DESIGN are backlog candidates under `INT-012`, `INT-018` and `INT-023`.

**Intake table for FEAT-08.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-011 | existing | C | Set the security baseline: hashing, rate limiting, account deletion, CSRF | the policy describes stores that do not exist | Phase 1 §11.5 + Phase 5 | Open |
| INT-012 | existing | D | Close the design-system gaps: radius tokens, spacing scale, safe-area insets | feature-local `privacy.css` outside the token layer | Phase 4 | Open |
| INT-023 | existing | E | Adopt one shared state model and one error taxonomy, and enforce the import bans | `Dock`, `NavBar`, hooks imported across features | Phase 3 §3.2 | Open |
| INT-025 | existing | C | Remove the duplication and decide the copy-externalisation rule | legal copy inline | Phase 3 §3.2.10 | Open |
| INT-028 | existing | G | Confirm the academy's official contact address | `privacy@gheras.academy` vs `info@gheras-3elm.com` | Phase 1 §2.4 | Open |
| INT-031 | raised in `FEAT-01` | B | Fate of `REQ-003` — the landing publishes no goals | `US-P1-028`'s cross-page clause; F-SPEC L27–28 and L69 | Phase 1 §9 + Phase 2 | Open |
| INT-062 | **new** | B | Conform `/supervisor` to `REQ-060` and `REQ-061`. The page reads only `SUPERVISOR_BIRTH_PERIOD` from `src/lib/academy.ts`; the supervisor's name and biography are written inside the page, so they can drift from the module that `CommendationPager.tsx` L43–47 renders. F-SPEC L56 names the module as the page's source. | `REQ-060`, `REQ-061`, `US-P1-030` | Phase 2 — conformance | Open — recommended default: widen the module to hold the full biography and make the page read it |
| INT-063 | **new** | C | Correct the plan for this feature. The privacy policy does show `آخر تحديث: أغسطس ٢٠٢٦` and does have a print stylesheet (F-SPEC L70 and F-DESIGN L87 say neither exists). The seven goals are written once, not twice (F-SPEC L27–28, L57, L69). `AboutPage.tsx` imports `Dock`, not a `SectionHeader` (F-DESIGN L79). | SPEC-08 §2 and §8; DESIGN-08 §2 | Phase 3 §3.3 + Phase 4 — document conformance, no product change | Open — recommended default: correct the four statements |
| INT-064 | **new** | A | Confirm, or retire, content-page capabilities that no approved requirement or story describes: about hero, vision block, dock navigation, journey timeline, achievements, programmes CTA, supervisor table of contents and closing panels, rich policy blocks, policy contact block. | INVENTORY 8.1, 8.2, 8.4–8.8, 8.10, 8.14, 8.17, 8.18 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: keep as built; add stories at the next free IDs |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅; approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

Tokens, theme set and component map are product-wide (PH4). Feature delta only.

1. **Identity audit** — PH4 L55–159. Delta: these pages are the identity in long form; every string is verbatim from the profile PDF.
2. **Audience & goal alignment** — PH4 L161–175. Delta: one system; long-form reading surfaces, no persona-specific density.
3. **Theming strategy** — PH4 L177–207. Delta: none specific beyond the shared tokens.
4. **Design tokens** — PH4 L209–251. Delta: `.md-reading { max-inline-size: 65ch }` for measure; `privacy/privacy.css` sits outside the token layer → `INT-012`.
5. **Component mapping** — PH4 L253–297. Delta (F-DESIGN L74–87): shared `PageHero` (three pages use it), `PolicyToc`, `useActiveSection`, the landing's `Dock`. A print stylesheet exists for the policy (`privacy/privacy.css` L5); none exists for the certificate.
6. **Platform adaptation rules** — PH4 L299–315. Delta: the dock must not appear on these pages on small screens (F-DESIGN L165).
7. **Assets & fonts** — PH4 L317–330. Delta: portraits from `src/public/supervisor/*.png` through `next/image`.
8. **Accessibility & localisation** — PH4 L332–357. Delta (F-DESIGN L143–173, none verified by a scan): no skip link on three long documents; heading order unverified; the numerals `١٤١١هـ — ١٩٩١م` must not be converted to Western digits.
9. **Surface states and how errors are shown** — PH4 L359–402. These pages have no error surface, which is correct; the one defect is a content bug — the contact address (`INT-028`).
10. **Design proof** — PH4 L405–424. None of the three is a proof surface; no snapshot, no scan → `INT-009`, `INT-014`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Token layer implemented | ⚠️ one feature-local stylesheet (`INT-012`) |
| Proof surfaces correct in every theme and direction | N/A — no proof surface in this feature |
| Tokens and component map approved | ❌ Unmet — `INT-012` |
| Every entry point has a state × error-place × persona row, every gap marked | ✅ rows exist; no gaps beyond the missing skip link |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; F-REQ, F-SPEC, F-US, F-DESIGN; the implementation.
- **Conformance matrix** (PH5 §2.2, with this pass's corrections):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-058 | US-P1-028 | 🟡 Implemented, unverified | `features/about/pages/AboutPage.tsx` | cross-page clause unmet (`INT-031`); no test |
| REQ-059 | US-P1-029 | 🟡 Implemented, unverified | `PolicyToc.tsx`, `useActiveSection.ts`, `PrivacyPolicyPage.tsx` | no test |
| REQ-060 | US-P1-030 | 🔴 **Not as approved** | `SupervisorPage.tsx` L10, L28 | `INT-062`; no test |
| REQ-061 | US-X-013 | 🟡 Partly verified | `tests/unit/Button.test.tsx`, `tests/unit/ButtonLink.test.tsx` (FEAT-09's half) | broken on `/supervisor` (`INT-062`) |

- **Definition of Done for FEAT-08** (PH5 §3): lint ✅ · typecheck ✅ · unit ❌ · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** Story-driven E2E: none. Persona matrix test: N/A. Contract replay: N/A. Analytics diff: N/A. Accessibility gate: none. Visual regression: none. Performance gate: none.
- **Dependency verification.** Mandated stack only; `INT-016`, `INT-019` open.
- **Capability verification.** N/A — static content.
- **State-transition verification.** N/A — no state machine beyond the scroll-tracked section.
- **Security and privacy verification.** The policy's claims are not yet true of the system (`INT-011`).
- **Discoverability verification.** Static metadata on all three; no canonical (`INT-038`).
- **Content verification.** Official strings traced to the profile PDF ✅; one copy written outside the module (`INT-062`); two contact addresses (`INT-028`).
- **Accessibility conformance review.** Not performed.
- **Intake check.** All `INT-xxx` cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 4 |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ❌ Unverified — a divergent copy of an official statement (`INT-062`) |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** All roles collapse onto the human owner (LOG L102–117; `INT-016`); the content owner owns the profile PDF's statements.
- **Top risks for FEAT-08:**
  - Content duplicating the official copy — the supervisor's name and biography exist twice, in the module and in the page (`INT-062`).
  - Spec and code disagree — the plan calls the goals duplicated and the policy dateless; the code says the opposite (`INT-063`).
  - Security and privacy — the policy promises a data model that does not exist (`INT-011`).
  - Building on an assumption — two contact addresses for one organisation (`INT-028`).
  - Cross-feature coupling — content pages import landing components (`INT-023`).
  - Conformance verified by humans only — no test, snapshot or scan (`INT-009`, `INT-014`).

**For FEAT-08 the about and privacy pages are built and mounted as approved; the supervisor page shows the right biography from the wrong place, which is the one release blocker this feature owns. Each is routed, with six existing and three new intake items; none is decided here.**
