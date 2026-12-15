# Development Plan — Gheras Academy · FEAT-09 Theming & design system (Next.js 16 App Router)

> **Scope.** `FEAT-09` only: the two theme axes, the token layer, the type scale, the shared components and the two showcase pages. Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §9, plus the §0 and §12 rows that touch this feature. PLANS = `plans/old-old-docs/`, current generation.
> **As-built basis.** The working tree on 2026-12-13: HEAD `2115212` plus uncommitted changes, listed in `FEAT-11`.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ / F-SPEC / F-US / F-DESIGN | `plans/old-old-docs/REQUIREMENTS.md 16-50-00-421.md` · `SPECIFICATION.md 16-50-00-421.md` · `USER-STORIES.md 16-50-00-423.md` · `DESIGN.md 16-50-00-421.md` |

**Interpretation / assumptions (confirm before execution):** The design system is built and consumed by every route. Its two theme axes work as approved. Its "nothing may bypass the token layer" rule is enforced for text sizes and by convention for everything else, and one component breaks it in code. This is the only feature with test evidence, and that evidence covers one component. None of the gaps is decided here.

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- Theme switching stays a token-level switch; no component branches on the theme (F-DESIGN L32–33).
- A theme switch must never repaint a flash of the wrong theme (F-DESIGN L203–205).
- No new animation, validation or state library without a recorded exception (`DEC-003`).
- No component outside the shared layer may become shared silently; a second copy of a primitive is a defect (PH3 principle P8).

**ID conventions** — PH1 L101–113. Next free when written: `INT-065`. This document raises `INT-065` and `INT-066`, and homes `INT-035` raised in `FEAT-01`. No `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** The design system gives the site one visual identity across two independent axes — light/dark and female/male — through a token layer and a generated type scale that every surface consumes.
- **Success criterion:** `REQ-062`…`REQ-065` hold on every surface in all four theme combinations; `REQ-066` once the generator is repaired. Two of the five have test evidence, on one component.
- **Out of scope:** a second language (`INT-013`); a design refresh (`INT-022` governs the unused landing surfaces).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory* (PH1 L167–198; F-REQ L13–20). No new entry point requested.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 21 | `/dev/*` — `/dev/buttons`, `/dev/inputs` | Component showcases; the Playwright target | Public in development; `notFound()` in production through a build-time `NODE_ENV` check | none | `'use client'` |

Everything else consumes this feature's output without routing to it.

*Feature inventory* — INVENTORY §9 rows, and the §0 rows that attach here, with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 0.1 | Arabic-first RTL application | Implemented | none — `INT-065` | `src/app/layout.tsx`, `src/app/globals.css` |
| 0.2 | Dual Arabic typefaces | Implemented — **second font loaded, never applied** | `INT-027` | `src/app/fonts.ts` |
| 0.3 | M3 type scale as tokens | Implemented; **regeneration broken** | `REQ-064`, `REQ-066` | `src/app/typescale.css`, `scripts/generate-typescale.mjs` |
| 0.4 | Semantic typography primitives (`Title`, `Text`) | Implemented | none — `INT-065` | `src/components/typography.tsx` |
| 0.5 | Design token layer | Implemented — radius, spacing, motion and iconography missing | `REQ-065`; `INT-012` | `src/app/globals.css` |
| 0.9 | Reduced-motion support | Implemented in CSS and one hook; **not in the hero** | `INT-035` | `src/features/landing/hooks/usePrefersReducedMotion.ts` |
| 0.11 | Latin-digit number localisation | Implemented | none — `INT-065` | `src/features/profile/utils/format.ts` |
| 0.12 | Reveal-on-scroll animation | Implemented | none — `INT-065` | `src/features/landing/hooks/useReveal.ts` |
| 9.1 | Dark / light theme switch | Implemented | `REQ-062` · `US-X-013` | `src/features/theme/useTheme.ts` L5, L47, L81 |
| 9.2 | Flash-of-unstyled-theme prevention | Implemented | `REQ-062`, `REQ-063` | `src/features/theme/ThemeScript.tsx` L6–7 |
| 9.3 | Follow-system-theme reset | Implemented | none — `INT-065` | `src/features/theme/useTheme.ts` L81 |
| 9.4 | Gender mode | Implemented — **the hero branches on it in JavaScript** | `REQ-063`; `INT-035` | `src/features/theme/useGenderMode.ts` L6, L56 |
| 9.5 | Theme-aware component variants | Implemented | none — `INT-065` | `src/features/theme/ThemeToggle.tsx`, `GenderModeToggle.tsx` |
| 9.6 | `Button` primitive | Implemented — **unit-tested** | `REQ-064`, `REQ-065` · `US-X-013` | `src/components/Button/Button.tsx`; `tests/unit/Button.test.tsx` L45–89 |
| 9.7 | `ButtonLink` | Implemented — **unit-tested** | `REQ-065` · `US-X-013` | `src/components/Button/ButtonLink.tsx`; `tests/unit/ButtonLink.test.tsx` L21, L120 |
| 9.8 | `Input` primitive | Implemented — **no test, no snapshot** | none — `INT-065` | `src/components/Input/Input.tsx` |
| 9.9 | `PageHero` | Implemented | none — `INT-065` | `src/components/PageHero/PageHero.tsx` |
| 9.10 | Class-merge utility (`cn`) | Implemented | none — `INT-065` | `src/components/Button/buttonStyles.tsx` |
| 9.11 | Gradient token system | Implemented | `REQ-065` | `src/app/globals.css` |
| 9.12 | Elevation scale | Implemented | `REQ-065` | `src/app/globals.css` |

Attached from other sections: §12.7 (two theme hooks over one key) → `INT-025`. §10.3 and §10.4 (visual baselines) are corrected under `INT-066`.

*Data & content inventory.* No data. Device preferences in `localStorage`: `gheras_theme` and `gheras_gender` (`useThemeMode.ts` L6, `useGenderMode.ts` L6) — never migrated to an account (F-REQ L34–37). Static assets: `src/app/globals.css` — `@theme` with 44 colour tokens, 5 elevations, 1 spacing token; `:root` with 12 gradient stops and 2 focus rings; `.dark` with 13 flips; `.male` with 8 accent flips plus gradients (F-SPEC L22). `src/app/typescale.css` — 65 tokens and 15 `@utility` roles (F-SPEC L23).

*Content readiness* (PH1 L278–291): not applicable — no authored content. The copy rules this feature sets: loading strings end with `…` (F-DESIGN L215); one known violation is `جارٍ الإرسال...` in `src/features/contact/config/contact-config.ts` L36.

*Planning inputs* — PH1 L293–306.

**3. Audience & goal analysis — personas** (PH1 L329–376)

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول |
|---|---|---|
| Primary goal here | Read one coherent site in the theme and palette they chose | **Identical** |
| Capabilities | Both theme axes on every surface | **Identical** |
| Key question | "Is this one site, and does my choice stick?" | Same |

**Persona rules:** no density difference between the personas (PH4 L161–173). Persona 3: no role.

**4. Support matrix** — by reference: PH1 L380–403. This feature's delta: four theme combinations, all fixed (light/dark × female/male); minimum viewport and the non-WebGL fallback are undefined (`INT-018`).

**5. Constraints** — by reference: PH1 L407–429. Delta: the uncommitted static export keeps the root layout free of dynamic APIs, so the pre-paint script still ships in `<head>`.

**6. Integration path classification** — none: no SDK, no network call; fonts are self-hosted at build time (F-SPEC L39–42). Nothing business-critical; nothing to escalate.

**7. Scope baseline** — by reference: PH1 L469–482. Feature slice: "every theme, layout direction and persona" must hold before release.

**8. Change-control note** — by reference: PH1 L486–498. Requests are in the intake table below.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — verbatim from PH1 L620–626 and F-REQ L26–30.

| ID | Statement | Source | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|---|
| REQ-062 | The light/dark theme is applied before first paint and persisted across reloads | as-built | P0 | P1, P2 | US-X-013 | Approved | Implemented — no test |
| REQ-063 | The female/male palette is applied before first paint and persisted across reloads | as-built | P0 | P1, P2 | US-X-013 | Approved | Implemented — no test; one component bypasses the token switch (`INT-035`) |
| REQ-064 | Text sizes come only from the generated M3 type roles; arbitrary sizes are rejected by lint | constraint | P0 | P1, P2 | US-X-013 | Approved | **Verified** — lint rule and unit test on `Button` only |
| REQ-065 | Colour, elevation and spacing come from design tokens, never from literals in components | constraint | P0 | P1, P2 | US-X-013 | Approved | **Verified** on `Button` and `ButtonLink` only; convention elsewhere — 14 literal radii in 8 files (`INT-012`, `INT-023`) |
| REQ-066 | The generated type scale can be regenerated and diff-checked against the committed file | — | P0 | P1, P2 | — | **Deferred** | **Draft (Deferred)** — `INT-015` |

*Glossary* (PH1 L679–699): **Theme axis** — `.dark` on `<html>`; **gender axis** — `.male`, a brand palette rather than a theme (PH4 L197–201). **Token layer** — `@theme`, `@theme inline` and `:root` in `globals.css`. **Type role** — one of the 15 `md-typescale-*` utilities. **Signature pill** — the `rounded-[20em]` shape that has no token.

**10. Access & entitlement model** (PH1 L703–763)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Switch theme and palette | Full | Full | Public — a device preference |
| 2 | See the showcases | Development only | Development only | `notFound()` in production |

**11. Non-functional requirements** — targets by reference PH1 L767–861. This feature's state:
- **Accessibility:** contrast pairs are annotated in `globals.css`; button targets are 40 / 44 / 48 px (PH4 L338–339); the declared standard is undecided (`INT-018`); one axe-core pass exists, on `Button`, and no page is scanned (PH4 L346).
- **Performance:** a second font is downloaded on every page and never applied (`INT-027`).
- **Discoverability & content:** `<meta name="theme-color">` is missing (F-SPEC L73).
- **Release blockers:** any surface that breaks in one of the four combinations.
- **Security & privacy:** none — no personal data.
- **Content governance:** numerals must not mix inside one view (F-DESIGN L213–214).

**12. Traceability rules** — PH1 L865–876. Here: 4 `REQ` (+ shared `REQ-061`) → 1 `US` → `FEAT-09` → `SPEC-09` → 2 unit tests on one component; `REQ-066` has no story by explicit deferral.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 5 of 5 — one explicitly deferred (`INT-015`) |
| Personas and access model defined | ✅ |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` on a business-critical integration | ✅ no integration |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
One story, verbatim from F-US.

**Persona 1 — `US-P1-xxx`** — N/A — this feature has no persona-1 story.

**Persona 2 — `US-P2-xxx`** — N/A — this feature has no persona-2 story.

**Cross-persona — `US-X-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-X-013 | As a user, I want the site's official statements and colours to be consistent everywhere, so that it reads as one site. | G: I visit any surface / W: the official identity, mission, vision or supervisor text is shown / T: it is byte-identical to the string in the single-source module; and given I switch the theme or the colour palette / W: the page repaints / T: no flash of the wrong theme appears and the change persists across a reload; same for both personas | P0 | REQ-061, REQ-062, REQ-063, REQ-064, REQ-065 · FEAT-08, FEAT-09, FEAT-10 | ✅ `tests/unit/Button.test.tsx` › tokens and type roles are applied · 🔧 `tests/visual/theme/themes.spec.ts` › captures every theme combination | **Verified — partial.** Tokens and type roles are asserted for `Button` (`Button.test.tsx` L45–89) and `ButtonLink` (`ButtonLink.test.tsx` L21, L120); the tests were not re-run in this pass. Theme switching has no test (`tests/unit/theme/` is empty). The first clause fails on `/supervisor` (`INT-062`) |

#### 2.3 Per-feature specification
- **Purpose.** Give the site its visual identity, two theme axes, and a token layer that nothing may bypass (PH2 L1189–1190).
- **Related stories.** `US-X-013` only.
- **Business rules and validations.** Two independent axes on `<html>` — `.dark` (key `gheras_theme`) and `.male` (key `gheras_gender`); a pre-paint inline script; all colour, elevation and spacing from CSS custom properties; text sizes only from the 15 roles; Arabic letter-spacing zeroed; `font-synthesis: none` (PH2 L1194–1203). As built, `Hero.tsx` L146 selects its palette from `useGenderMode()` in JavaScript, which breaks the token-switch rule.
- **Application flows.** *Main:* load → inline script sets the classes → variables flip → no flash. *Alternate:* toggle → class toggles → store writes `localStorage` → subscribers re-read. *Exception:* `localStorage` unavailable → falls back to `prefers-color-scheme`; the toggle is inert (PH2 L1205–1211).
- **Interfaces and dependencies.** Entry points: the two showcases. Data: `globals.css`, `typescale.css`. No integrations. *Behaviour per persona:* identical.
- **Non-functional notes.** `useThemeMode` and `useGenderMode` observe same-tab writes through `onStorageWrite`; `useTheme` is an older duplicate over the same key that does not (`INT-025`).
- **Open questions.** `INT-012`, `INT-015`, and `INT-035`, `INT-065`, `INT-066`.

#### 2.4 Feature index and sizing
`FEAT-09` — cross-cutting (0 entry points in the index; 2 showcases) · 2 personas · 0 integration buckets · 1 story · size **L** (PH2 L1326).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-061 | US-X-013 | FEAT-08, FEAT-09, FEAT-10 | SPEC-08, SPEC-09, SPEC-10 | all | ✅ Button + 🔧 theme |
| REQ-062 | US-X-013 | FEAT-09 | SPEC-09 | all | ✅ Button + 🔧 theme |
| REQ-063 | US-X-013 | FEAT-09 | SPEC-09 | all | ✅ Button + 🔧 theme |
| REQ-064 | US-X-013 | FEAT-09 | SPEC-09 | all | ✅ Button + 🔧 theme |
| REQ-065 | US-X-013 | FEAT-09 | SPEC-09 | all | ✅ Button + 🔧 theme |

Rows verbatim from PH2 L1403–1407. Coverage: cross-cutting; no orphan story. `REQ-066` has no story by explicit deferral — allowed by PH1 L865–876.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ⚠️ 4 of 5 — `REQ-066` deferred with a reason (`INT-015`) |
| Every entry point covered | ✅ the showcases exist to serve `US-X-013` |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; one test exists, for one component |
| Every persona's behaviour stated for every capability | ✅ identical; components without a story → `INT-065` |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: PH3 L38–115. Feature delta: none — the token layer is hand-authored CSS under Tailwind v4; no design-token package, no CSS-in-JS library. Selection process and fallback rule: N/A — nothing outside the mandated stack is selected.

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548 and the design contract PH3 L720–882. Feature delta, as built:
- **Execution model.** `ThemeScript` is a server-rendered inline `<script>` in `<head>`, written with `dangerouslySetInnerHTML` (`ThemeScript.tsx` L6–7); it must be whitelisted by the planned CSP (`REQ-079`).
- **Modules.** `src/features/theme/{ThemeScript,ThemeToggle,GenderModeToggle}.tsx`, `{useTheme,useThemeMode,useGenderMode}.ts`; `src/components/{Button,Input,PageHero}`; `src/app/{globals,typescale}.css`, `src/app/fonts.ts`.
- **Key abstractions.** `ThemeMode`, `GenderMode`, the type roles, the `Button` and `Input` style maps.
- **State adapters.** `useSyncExternalStore` over three sources — a `MutationObserver` on `<html>`'s class, the `storage` event, and `onStorageWrite` (F-SPEC L48).
- **Deviation P8 (single source).** Two theme stores over one key (`useTheme.ts` L47 and `useThemeMode.ts` L65) → `INT-025`.
- **Deviation from the token rule.** The hero palette is chosen in JavaScript (`Hero.tsx` L146) → `INT-035`.
- **Shared component layer as built** (PH4 L257–273): buttons, button links, inputs, navigation and playback are shared; selects, dialogs, drawers, lists, cards, tabs, toasts and skeletons are feature-local or absent.
- **Diagrams.** By reference: F-SPEC L75–232 (UML, sequence, ERD — no table).

#### 3.3 Per-feature technical specification (SPEC-09 — PH3 L679–691, F-SPEC)

1. **Entry points & access.** `/dev/buttons` and `/dev/inputs` — public in development, `notFound()` in production. With the uncommitted static export, a production build excludes both.
2. **Data & domain model.** Token inventories as in Phase 1; theme state and gender state as device preferences.
3. **Server contracts.** None.
4. **Session & entitlement model.** None.
5. **Integration contracts.** None.
6. **State model.** Theme and gender over three sources; `useThemeMode` follows `prefers-color-scheme` while there is no stored override; native chrome follows the theme through `color-scheme`.
7. **Content & copy sources.** `globals.css` for values, `typescale.css` for sizes.
8. **Gaps and conflicts.** The eight rows of F-SPEC L62–73 stand. Two corrections to PH4: its row L188 says no component branches on the theme — `Hero.tsx` L146 does (`INT-035`); its row L195 says the rule is by convention only — text sizes are lint-enforced (`eslint.config.js` L20–34), colour and spacing are not. The literal pill radius occurs 14 times in 8 files, all under `src/features/landing/components/`, not in "about 10 files" (F-SPEC L66). New: `INT-065`, `INT-066`.

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-09 |
| Entity and entry-point inventories reconcile with Phase 1 | ⚠️ three statements in PH4 and F-SPEC differ from the code (`INT-035`, `INT-066`) |
| Every gated capability has a server-side enforcement point | ✅ N/A — nothing gated |
| Stack, licences and version pins recorded and compliance-checked | ⚠️ `@axe-core/playwright` is installed and never imported; advisory record absent (`INT-019`) |
| Zero unexplained gaps | ❌ Unmet — eight existing plus two new |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31. **Intake form:** LOG L50–68.
- **Question trees by request type.** LOG L85–98, project letters (LOG L33–46); the template's trees differ — `INT-033`.
- **Routing destinations.** LOG L33–46. **Governance rules.** Freeze gates LOG L72–81 (none closed); one line per decision; the Phase 5 orphan check. **Wiring into the other phases.** LOG L208–216.
- Design-review additions (➕) in F-DESIGN are backlog candidates under `INT-012`, `INT-018` and `INT-023`; its six open design questions (F-DESIGN L233–242) all route to `INT-012` or `INT-023`.

**Intake table for FEAT-09.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-009 | existing | E | Decide the verification gates for analytics, error monitoring and accessibility scanning | one axe pass on one component; no page scanned | Phase 5 | Open |
| INT-012 | existing | D | Close the design-system gaps: radius tokens, spacing scale, safe-area insets | 14 literal radii in 8 files; no motion or iconography tokens; no `theme-color` | Phase 4 | Open |
| INT-014 | existing | E | Choose the deployment target and stand up CI | the visual suite is red and covers one component | Phase 3 §3.2.8 + Phase 5 | Open — a GitHub Pages workflow now exists uncommitted (`FEAT-11`) |
| INT-015 | existing | C | Repair or replace the type-scale generator | `REQ-066`; `verify:typescale` fails; `gen:typescale` would strip the `@utility` layer | Phase 3 §3.4 | Open |
| INT-018 | existing | E | Fix the support matrix and the numeric accessibility and performance targets | WCAG 2.1 AA is a proposal | Phase 1 §4 | Open |
| INT-019 | existing | F | Record the licence and advisory position for every dependency | no licence record for imagery or fonts | Phase 3 §3.1 | Open |
| INT-023 | existing | E | Adopt one shared state model and one error taxonomy, and enforce the import bans | no lint rule for colour, spacing or theme branching; no shared dialog, drawer or toast | Phase 3 §3.2 | Open |
| INT-025 | existing | C | Remove the duplication and decide the copy-externalisation rule | two theme stores over `gheras_theme` | Phase 3 §3.2.10 | Open |
| INT-027 | existing | D | Remove or wire the unused second font | `IBM_Plex_Sans_Arabic` loaded, never applied | Phase 4 §7 | Open |
| INT-035 | raised in `FEAT-01` | D | **Homed here.** Bring the hero in line with the design rules: its palette is chosen in JavaScript (`Hero.tsx` L146) rather than by the token switch, and its rotation and WebGL loop carry no reduced-motion stop. PH4 L188 and F-DESIGN L32–33 state the rule it breaks. | `REQ-063`; INVENTORY 1.2, 0.9 | Phase 4 §3 | Open — recommended default: move the palette to tokens; stop both loops under reduced motion |
| INT-065 | **new** | A | Confirm, or retire, design-system capabilities that no approved requirement or story describes: `Button`, `ButtonLink`, `Input`, `PageHero`, the `cn` utility, theme-aware toggle variants, the follow-system reset, `Title` / `Text`, reveal-on-scroll, numeral localisation. | INVENTORY 0.4, 0.11, 0.12, 9.3, 9.5–9.10 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: keep as built; add stories at the next free IDs |
| INT-066 | **new, product-wide** | E | Correct the verification record and decide where baselines live. INVENTORY §10.3, §10.4 and §12.10 call the visual baselines committed and say they cover Button and Input. `tests/` is gitignored, so none is committed; 15 snapshots exist for Button only; there is no `input.spec.ts` and the Input snapshot folder is empty. | PH1 L812; INVENTORY §10, §12.10 | Phase 5 — homed in `FEAT-11` | Open — recommended default: move the specs and snapshots out of the ignored `tests/` path or un-ignore them |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅; approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

This feature **is** the design system. PH4 owns the audit; each item below states the as-built verdict with its location.

1. **Identity audit** — PH4 L55–159. Brand colour roles are mapped to tokens; fixed-contrast surfaces use fixed tokens rather than `text-ink`.
2. **Audience & goal alignment** — PH4 L161–173. One layout with one variable, the session flag; no density difference between the personas.
3. **Theming strategy** — PH4 L177–205. Two axes, four combinations, token-level switch, pre-paint script, persistence, reactivity and native `color-scheme` all hold; the one component-level branch is the hero (`INT-035`), the one duplicate store is `useTheme` (`INT-025`).
4. **Design tokens** — PH4 L209–249. Colour ✅ (81 tokens, 3 layers, 2 flip axes); type scale ✅ except the generator (`INT-015`); spacing ❌ (1 token); radii ❌ (0 tokens; `rounded-[20em]` ×14 in 8 files); elevation ✅ (4 levels + 1 alias); iconography ❌; motion ❌. Enforcement (PH4 L225–233): arbitrary text sizes and inline `fontSize` are lint-enforced (`eslint.config.js` L20–34); colour and radius literals are not.
5. **Component mapping** — PH4 L253–295. Shared: `Button`, `ButtonLink`, `Input`, the navigation set, `VideoPlayer`. Feature-local or absent: select, three dialogs, one drawer, lists, about eight card variants, the app bar, tabs, toasts, five skeletons. Nine landing components are unreachable (`INT-022`). The custom components are listed at PH4 L275–285.
6. **Platform adaptation rules** — PH4 L299–313. Breakpoints, logical properties, the mirrored playlist scroll, sticky navigation, keyboard handling and anchor behaviour ✅; safe-area insets in one place only (`INT-012`); minimum viewport and non-WebGL fallback undefined (`INT-018`).
7. **Assets and fonts** — PH4 L317–328. `next/font/google` with `display: swap` ✅; a second font loaded and never applied (`INT-027`); mixed image formats with no size policy (`INT-012`); no licence record (`INT-019`). The uncommitted static export switches the image optimizer off.
8. **Accessibility and localisation** — PH4 L332–355. Contrast pairs annotated; 40 / 44 / 48 px button targets; screen-reader labels on the shared components; reduced motion honoured in CSS; no declared standard (`INT-018`); automated coverage is one axe pass on `Button` (`INT-009`). Copy is centralised in two features and inline elsewhere (`INT-025`).
9. **Surface states and how errors are shown** — PH4 L359–402. The state × error-place matrix exists for all 21 addresses; no shared skeleton grammar, dialog or error component exists (`INT-023`).
10. **Design proof** — PH4 L405–424. Four proof surfaces are named; **no snapshot and no scan exist for any of them**. The only snapshots are the 15 local images of `Button` taken from `/dev/buttons` (`tests/visual/button.spec.ts-snapshots/`). `/dev/inputs` has no spec (`INT-009`, `INT-014`, `INT-066`).

**Exit criteria:**

| Criterion | State |
|---|---|
| Token layer implemented | ⚠️ colour and elevation yes; spacing, radius, iconography and motion no (`INT-012`) |
| Proof surfaces correct in every theme and direction | ❌ Unmet — unreviewed |
| Tokens and component map approved | ❌ Unmet — `INT-012` |
| Every entry point has a state × error-place × persona row, every gap marked | ✅ |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; F-REQ, F-SPEC, F-US, F-DESIGN; the implementation; the generated type scale.
- **Conformance matrix** (PH5 §2.2, with this pass's corrections):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-062 | US-X-013 | 🟡 Implemented, unverified | `ThemeScript.tsx` L6–7; `useThemeMode.ts` | no test |
| REQ-063 | US-X-013 | 🟡 Implemented, unverified; one component bypasses the switch | `useGenderMode.ts`; `Hero.tsx` L146 | `INT-035`; no test |
| REQ-064 | US-X-013 | ✅ Partly verified | `eslint.config.js` L20–28; `tests/unit/Button.test.tsx` L87–89 | every other component untested |
| REQ-065 | US-X-013 | ✅ Partly verified | `tests/unit/Button.test.tsx` L45–71; `tests/unit/ButtonLink.test.tsx` L21, L120 | not enforced elsewhere (`INT-012`, `INT-023`) |
| REQ-066 | — | ⏸ Deferred | — | `INT-015` |

- **Definition of Done for FEAT-09** (PH5 §3): lint ✅ · typecheck ✅ · unit ⚠️ two files, one component · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** Unit: `tests/unit/Button.test.tsx`, `tests/unit/ButtonLink.test.tsx` — exist; not re-run in this pass. Story-driven E2E: none. Accessibility gate: one axe pass on `Button`; `@axe-core/playwright` never imported. Visual regression: one spec, 15 local snapshots for `Button`; `tests/unit/theme/` is empty. Performance gate: none.
- **Dependency verification.** `INT-016`, `INT-019` open.
- **Capability verification.** Theme switching and persistence are confirmed by reading the code only.
- **State-transition verification.** toggle → class change → `localStorage` write → subscriber re-read, by inspection.
- **Security and privacy verification.** None required.
- **Discoverability verification.** `<meta name="theme-color">` missing (`INT-012`).
- **Content verification.** One copy-rule violation: `جارٍ الإرسال...` (`contact-config.ts` L36).
- **Accessibility conformance review.** Not performed beyond `Button`.
- **Intake check.** All `INT-xxx` cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 2 of 5 partly, on one component |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ❌ Unverified — four theme combinations on every surface |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** All roles collapse onto the human owner (LOG L102–117; `INT-016`); the template's designer role has no separate holder.
- **Top risks for FEAT-09:**
  - Visual drift across themes — one component picks its palette in code, and nothing enforces the rule (`INT-035`, `INT-023`).
  - A broken generator behind a working scale — regenerating the type scale would strip the `@utility` layer (`INT-015`).
  - Inconsistency from copied literals — 14 pill radii and no radius or spacing tokens (`INT-012`).
  - Conformance verified by humans only — one component has tests; no page has a scan or a snapshot (`INT-009`, `INT-014`, `INT-066`).
  - Two stores over one key — a same-tab write through one does not notify the other (`INT-025`).
  - Performance — a font downloaded on every page and never applied (`INT-027`).

**For FEAT-09 the design system is built and does what was approved for two of its five requirements, on the evidence of one component's unit tests; its central rule is enforced for text sizes only, and the hero bypasses it in code. Each is routed, with nine existing and two new intake items, one of them carried from `FEAT-01`; none is decided here.**
