# Phase 5 — Verification & Acceptance Report (the PROOF)

**Project:** أكاديمية غراس العلم (Gheras Academy) — `gears-new-front-website`
**Upstream:** `phase-1/REQUIREMENTS.md` · `phase-2/USER-STORIES.md` ·
`phase-3/TECHNICAL-SPEC.md` · `intake/INTAKE-LOG.md` · `phase-4/DESIGN-SYSTEM.md`
**Authority:** this report states **what is actually verified today**, and separates
three things the template would blur together:

| Verdict | Meaning |
|---|---|
| ✅ **Verified** | A written test exists in this repository and the behaviour is covered by it. Two requirements are **partially** covered (`REQ-064`, `REQ-065`) and are marked as such |
| 🟡 **Implemented, unverified** | The behaviour exists in the code; **no test exists** to prove it |
| 🔴 **Blocked** | The behaviour cannot exist until an `INT-xxx` is closed |
| ⬜ **Deferred** | The requirement is deliberately not built (`REQ-066`, `REQ-069`) |
| 🔧 **Planned** | The requirement is specified but not yet built — **every backend requirement** (`REQ-070`…`REQ-087`, less the void `REQ-074`) and the four frontend requirements the backend unlocks (`REQ-032`, `042`, `052`, `057`) |

**Summary: 86 requirements — 63 `Approved` (frontend, as built: 2 partially verified,
61 implemented but untested) · 21 `Planned` (backend + conversions, none built) ·
2 `Deferred`.** The template's exit criteria cannot be claimed, and this report says so
rather than implying otherwise.

**Goal.** **Prove or disprove** that the requirements pass — for every persona, on the
support matrix — and report the gaps honestly rather than implying conformance that does
not exist.

**Outputs — the targeted documents this phase produces:**

| Output | Path | Contents |
|---|---|---|
| The phase document | `plans/phase-5/VERIFICATION-REPORT.md` (this file) | the conformance matrix for all 86 requirements, the 15 verification clauses, the exit criteria, and the shortest path to a green report |
| The conformance verdicts | §2 of this file | one verdict per requirement — `Verified` · `Implemented, unverified` · `Blocked` · `Planned` · `Deferred` |
| The evidence | `tests/**` | the unit, visual and E2E specs the stories' `Links` lines name — **56 of 57 stories have no written test today** |
| The gaps it surfaces | `plans/intake/INTAKE-LOG.md` | every missing gate, unapproved target and unrun check → `INT-009`, `INT-014`, `INT-018` |

**Downstream.** The intake log owns what this report cannot close.

---

## 1. Sources of truth

| Document | Path | State |
|---|---|---|
| Phase 1 — Requirements | `plans/phase-1/REQUIREMENTS.md` | ✅ Present — 86 requirements: 63 `Approved`, 21 `Planned`, 2 `Deferred`; 3 personas |
| Phase 2 — User stories | `plans/phase-2/USER-STORIES.md` | ✅ Present — 75 stories (56 frontend, 19 backend), all with acceptance criteria and a test link |
| Phase 3 — Technical specification | `plans/phase-3/TECHNICAL-SPEC.md` | ✅ Present — 11 feature specifications (incl. SPEC-11, the backend) |
| Phase 3 — Database design | `plans/phase-3/DATABASE-DESIGN.md` | ✅ Present — 6 tables, the per-requirement data-ownership map, the `localStorage` migration, retention |
| Decision intake | `plans/intake/INTAKE-LOG.md` | ✅ Present — 29 open items, none closed |
| Phase 4 — Design system | `plans/phase-4/DESIGN-SYSTEM.md` | ✅ Present |
| **Evidence pack** | `plans/plan-inputs.md` | ✅ Present — the code inventory this whole plan was derived from |
| **The per-feature drill-down** | `plans/requirements/<unit>/{REQUIREMENTS,SPECIFICATION,USER-STORIES,DESIGN}.md` | ✅ Present for all 11 features — each requirement's verdict is read from the file that owns it, and each of those files carries the UML class diagram, the sequence diagram and the Postgres ERD it is verified against |
| The implementation itself | `src/**` | ✅ The ultimate source of truth |
| The backend application | `gears-academy-api` (separate repo) | 🔴 **Does not exist yet** — `DEC-007`, `DEC-010`. Every `Planned (BE)` requirement is verified **there**, with JUnit 5 + Testcontainers + MockMvc, and against the OpenAPI contract |

---

## 2. Conformance matrix

### 2.1 The verdict, per feature

| FEAT | Requirements | ✅ Verified | 🟡 Implemented, unverified | 🔴 Blocked | ⬜ Deferred |
|---|---|---|---|---|---|
| FEAT-01 Landing | 8 | 0 | 8 | 0 | 0 |
| FEAT-02 Programmes | 5 | 0 | 5 | 0 | 0 |
| FEAT-03 Learning | 7 | 0 | 7 | 0 | 0 |
| FEAT-04 Auth | 13 | 0 | 12 | 0 | 1 (`REQ-032`) |
| FEAT-05 Profile | 9 | 0 | 8 | 0 | 1 (`REQ-042`) |
| FEAT-06 E-shop | 10 | 0 | 9 | 0 | 1 (`REQ-052`) |
| FEAT-07 Contact | 5 | 0 | 4 | 0 | 1 (`REQ-057`) |
| FEAT-08 Institutional | 4 | 0 | 4 | 0 | 0 |
| FEAT-09 Theming | 5 | 2 (partial) | 2 | 0 | 1 (`REQ-066`) |
| FEAT-10 Content pipeline | 3 | 0 | 2 | 0 | 1 (`REQ-069`) |
| FEAT-11 Platform & data (backend) | 18 | 0 | 0 | 0 | 18 — **all `Planned`** |
| **Total** | **86** | **2** | **61** | **0** | **23** (2 frontend `Deferred` + 21 backend `Planned`) |

### 2.2 The requirement-by-requirement matrix

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-001 identity on `/` | US-P1-001 | 🟡 | `src/lib/academy.ts`, `landing/pages/LandingPage.tsx` | no test |
| REQ-002 five statistics | US-P1-002 | 🟡 | `landing/data/metrics.ts` | no test |
| REQ-003 seven goals | US-P1-003 | 🟡 | `landing/components/VisionSection.tsx` | no test |
| REQ-004 header navigation | US-X-001 | 🟡 | `landing/components/NavBar.tsx`, `NavBar.types.ts` | no test |
| REQ-005 session-aware CTA | US-P1-004, US-P2-005 | 🟡 | `landing/components/NavBar.tsx:291-311` | no test |
| REQ-006 hero rotation | US-P1-005 | 🟡 | `landing/components/Hero.tsx` | no test |
| REQ-007 mobile bottom nav | US-X-002 | 🟡 | `landing/components/MobileBottomNav.tsx` | no snapshot |
| REQ-008 WebGL hero | US-X-003 | 🟡 | `GradientWaves/GradientWaves.tsx` | `manual:` criterion |
| REQ-009 programme list + filter | US-P1-006, US-P1-007 | 🟡 | `programs/data/programs.ts`, `programs/components/FilterBar.tsx` | no test |
| REQ-010 programme card content | US-P1-007 | 🟡 | `programs/components/ProgramCard.tsx` | no test |
| REQ-011 programme detail | US-P1-008 | 🟡 | `programs/components/ProgramInfoButtons.tsx`, `programDetails.ts` | no test |
| REQ-012 programme metadata | US-X-004 | 🟡 | `app/programs/[programSlug]/page.tsx:16-27` | no test |
| REQ-013 programme 404 | US-P1-009 | 🟡 | `app/programs/not-found.tsx` | no test |
| REQ-014 lesson playback | US-P1-010, US-P2-001 | 🟡 | `programs/components/VideoPlayer.tsx` | no test |
| REQ-015 lesson list | US-P1-011 | 🟡 | `programs/components/PlaylistPanel.tsx` | no test |
| REQ-016 watch position | US-P2-002 | 🟡 | `programs/hooks/useLessonProgress.ts` | no test |
| REQ-017 every lesson is playable | US-P1-012 | 🟡 | `PlaylistPanel.tsx` — the lock treatment is still in the code and must be removed | no test |
| REQ-018 thumbnail cache | US-X-006 | 🟡 | `programs/lib/thumbnails.ts` | no test |
| REQ-019 course metadata | US-X-005 | 🟡 | `app/programs/[p]/[c]/page.tsx:21-30` | no test |
| REQ-020 windowed playlist | US-X-007 | 🟡 | `PlaylistPanel.tsx:76-155` | no test |
| REQ-021 registration | US-P1-013 | 🟡 | `auth/pages/SignUp.tsx` | no test |
| REQ-022 password strength gate | US-P1-014 | 🟡 | `auth/logic/passwordStrength.ts`, `auth/schema/index.ts` | no test |
| REQ-023 duplicate e-mail | US-P1-015 | 🟡 | `auth/data/mockData.ts:104-111` | no test |
| REQ-024 phone validation | US-P1-016 | 🟡 | `auth/data/authOptions.ts:61-180`, `auth/hooks/usePhoneInput.ts` | no test |
| REQ-025 sign in | US-P1-017 | 🟡 | `auth/pages/LoginPage.tsx:134-144` | no test |
| REQ-026 invalid credentials | US-P1-018 | 🟡 | `auth/pages/LoginPage.tsx:149` | no test |
| REQ-027 OTP verification | US-P1-019 | 🟡 | `auth/pages/OtpVerification.tsx`, `mockData.ts:38` | no test |
| REQ-028 password reset | US-P1-020 | 🟡 | `auth/pages/ForgetPassword.tsx` | no test |
| REQ-029 strength meter | US-P1-021 | 🟡 | `auth/components/PasswordStrength.tsx` | no test |
| REQ-030 session persistence | US-P2-003 | 🟡 | `LoginPage.tsx:139`, `landing/hooks/useAuthState.ts` | no test |
| REQ-031 session contract | US-P2-004 | 🟡 | `landing/hooks/useCurrentUser.ts` | no test |
| REQ-032 sign out | — | ⬜ | — | `INT-010` |
| REQ-033 auth a11y | US-X-008 | 🟡 | `CountrySelect.tsx`, `OtpInput.tsx` | no a11y scan |
| REQ-034 profile identity + stats | US-P2-006 | 🟡 | `profile/pages/ProfilePage.tsx` | no test |
| REQ-035 current course | US-P2-007 | 🟡 | `profile/components/CurrentCourseCard.tsx` | no test |
| REQ-036 enrolled + completed | US-P2-008 | 🟡 | `profile/components/EnrolledCoursesSection.tsx`, `CompletedCoursesSection.tsx` | no test |
| REQ-037 certificates | US-P2-009 | 🟡 | `profile/data/mockProfile.ts:73` | no test |
| REQ-038 wishlist removal + rollback | US-P2-010 | 🟡 | `profile/hooks/useProfileData.ts` | no test |
| REQ-039 order history | US-P2-011 | 🟡 | `profile/components/orders/` | no test |
| REQ-040 tabs + ARIA | US-P2-012 | 🟡 | `profile/pages/ProfilePage.tsx:139-222` | no test |
| REQ-041 loading / error / retry | US-P2-012 | 🟡 | `profile/hooks/useProfileData.ts`, `ProfileSkeleton.tsx` | no test |
| REQ-042 profile bound to the session | — | ⬜ | — | `INT-006` |
| REQ-043 shop list + filters | US-P1-022 | 🟡 | `eshop/hooks/useProducts.ts`, `FilterSidebar.tsx` | no test |
| REQ-044 product detail | US-P1-023 | 🟡 | `eshop/components/product/ProductPage.tsx`, `ReviewSection.tsx` | no test |
| REQ-045 cart | US-X-009 | 🟡 | `eshop/context/EshopContext.tsx` | no test |
| REQ-046 wishlist | US-P1-024 | 🟡 | `eshop/context/EshopContext.tsx` | no test |
| REQ-047 delivery form | US-P2-013 | 🟡 | `eshop/components/checkout/DeliveryForm.tsx` | no test |
| REQ-048 order confirmation | US-P2-014 | 🟡 | `eshop/components/checkout/CheckoutPage.tsx:29-58` | no test |
| REQ-049 order history + tracking | US-X-010 | 🟡 | `eshop/components/orders/OrderTable.tsx`, `TrackingModal.tsx` | no test |
| REQ-050 shipping rule | US-X-010 | 🟡 | `eshop/lib/format.ts` (`SHIPPING_FEE`, `FREE_SHIPPING_THRESHOLD`) | no test |
| REQ-051 related products + rating | US-X-011 | 🟡 | `eshop/data/lookup.ts` | no test |
| REQ-052 order survives a reload | — | ⬜ | — | `INT-007` |
| REQ-053 contact channels | US-P1-025 | 🟡 | `contact/data/contact.ts` | no test |
| REQ-054 enquiry validation | US-P1-026 | 🟡 | `contact/schema/index.ts`, `ContactForm.tsx` | no test |
| REQ-055 honeypot | US-P1-027 | 🟡 | `ContactForm.tsx:223-233` | no test |
| REQ-056 community channels | US-X-012 | 🟡 | `contact/data/contact.ts:99-125` | no test |
| REQ-057 enquiry delivered | — | ⬜ | — | `INT-005` |
| REQ-058 about page | US-P1-028 | 🟡 | `about/pages/AboutPage.tsx` | no test |
| REQ-059 privacy policy | US-P1-029 | 🟡 | `privacy/pages/PrivacyPolicyPage.tsx`, `PolicyToc.tsx` | no test |
| REQ-060 supervisor page | US-P1-030 | 🟡 | `supervisor/pages/SupervisorPage.tsx` | no test |
| REQ-061 official copy single source | US-X-013 | 🟡 | `src/lib/academy.ts`, `src/lib/academySocial.ts` | no test |
| REQ-062 dark theme | US-X-013 | 🟡 | `features/theme/ThemeScript.tsx`, `useThemeMode.ts` | no snapshot |
| REQ-063 gender palette | US-X-013 | 🟡 | `globals.css:150-177`, `useGenderMode.ts` | no snapshot |
| REQ-064 type roles only | US-X-013 | ✅ **partial** | `tests/unit/Button.test.tsx:87-95` asserts `md-typescale-label-medium`; ESLint bans `text-[Npx]` | no generator check |
| REQ-065 tokens only | US-X-013 | ✅ **partial** | `tests/unit/Button.test.tsx:45,55,74-82` asserts token classes | no lint ban on hex |
| REQ-066 scale regenerable | — | ⬜ | — | `INT-015` — `verify:typescale` fails |
| REQ-067 social single source | US-X-012 | 🟡 | `src/lib/academySocial.ts` | no test |
| REQ-068 catalogue from data | US-P1-006 | 🟡 | `programs/data/programs.ts` | no test |
| REQ-069 content reachable | — | ⬜ | — | `INT-022` — 9 components + 3 data modules unreachable |

### 2.3 The backend requirements (`Planned` — FEAT-11 and the four conversions)

Every backend requirement is **specified, not built** — its verdict is 🔧 `Planned`,
not 🟡, because there is nothing to verify yet. Full detail: Phase 1 §9 FEAT-11,
Phase 2 §2.2 (19 backend stories), SPEC-11.

| REQ | Story | Requirement | Serves |
|---|---|---|---|
| REQ-032 | US-P2-015 | Sign-out destroys the server session | FEAT-04 |
| REQ-042 | US-P2-017, US-P2-018 | The dashboard shows the signed-in student's own record; edits persist | FEAT-05 |
| REQ-052 | US-P2-019 | Orders survive a reload | FEAT-06 |
| REQ-057 | US-P1-033 | The enquiry is delivered and acknowledged | FEAT-07 |
| REQ-070 | US-X-015 | httpOnly cookie session | FEAT-01/04/05 |
| REQ-071 | US-X-018 | Salted password hashes | FEAT-04 |
| REQ-072 | US-P1-019 | OTP generated, e-mailed, expiring, single-use | FEAT-04 |
| REQ-073 | US-X-016 | Server-side rate limiting | FEAT-04 |
| REQ-075 | US-P2-019 | Orders persisted with status history | FEAT-06 |
| REQ-076 | US-P2-016 | Account-scoped progress, restored on any device | FEAT-03/05 |
| REQ-077 | US-P1-033 | Enquiry stored, delivered, acknowledged | FEAT-07 |
| REQ-078 | US-P1-032 | Payment capture before confirmation (`INT-004`) | FEAT-06 |
| REQ-079 | US-X-019 | Security headers via middleware | all |
| REQ-080 | US-O-002 | Secrets never committed; `.env*` ignored | FEAT-04/07 |
| REQ-081 | US-X-014 | Cart and wishlist merge on sign-in | FEAT-06 |
| REQ-082 | US-P2-020 | Account export and deletion | FEAT-05 |
| REQ-083 | US-X-019 | CSRF protection on state-changing requests | all |
| REQ-084 | US-X-017 | Server-side validation and authorisation | all |
| REQ-085 | US-O-003 | Backups and a tested restore | FEAT-11 |
| REQ-086 | US-O-004 | Error capture and alerting; `error.tsx` fallback | all |
| REQ-087 | US-O-001 | Operator order-status management | FEAT-06 |

---

## 3. Definition of Done — per feature

The template's DoD: *lint + typecheck pass · unit tests pass · the feature's visual
snapshots match · its accessibility scan is clean · its dependency licences are
compatible · its data-migration path is recorded.*

| FEAT | Lint | Typecheck | Unit | Visual | A11y scan | Licence | Migration | Verdict |
|---|---|---|---|---|---|---|---|---|
| FEAT-01 | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | n/a | **Not done** |
| FEAT-02 | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | n/a | **Not done** |
| FEAT-03 | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | n/a | **Not done** |
| FEAT-04 | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | n/a | **Not done** |
| FEAT-05 | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | n/a | **Not done** |
| FEAT-06 | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | n/a | **Not done** |
| FEAT-07 | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | n/a | **Not done** |
| FEAT-08 | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | n/a | **Not done** |
| FEAT-09 | ✅ | ✅ | ✅ partial | ❌ | ❌ | ✅ | n/a | **Not done** |
| FEAT-10 | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ | n/a | **Not done** |

**0 of 10 features meet the definition of done.** The lint and typecheck columns are
✅ because the code *passes* those gates — but the gates are not **wired to a merge**
(§14), so "passes" is a local claim, not an enforced one.

**Data-migration path:** n/a for every feature, because there is no server and no
schema to migrate. The only persisted shapes are the 9 `localStorage` keys, and **none
of them is versioned** — a shape change silently orphans existing users' data.

---

## 4. Story-driven E2E

> *One automated end-to-end spec per `US-xxx`.*

| Item | State |
|---|---|
| E2E test directory | `tests/e2e/` — **empty** |
| Playwright `testDir` | `./tests/visual` — the E2E directory is **not even scanned** (`playwright.config.ts:4`) |
| Specs per story | **0 of 75** (56 frontend `Implemented`, 19 backend `Planned`) |
| The one visual spec | `tests/visual/button.spec.ts` — 12 snapshot assertions over `/dev/buttons`, 2 themes |

**The nearest thing to an end-to-end journey that exists today** is the `/dev/buttons`
matrix, which exercises a component, not a journey. Every persona journey — register,
sign in, watch a lesson, buy a book, resume — is **unproven**.

**Cost of closing:** 57 specs is the target. A proportionate first wave is the **5
critical journeys** below, which between them exercise all 10 features and both
personas:

| # | Journey | Features | Personas |
|---|---|---|---|
| E1 | Register → verify the code → sign in → the header changes | FEAT-04, FEAT-01 | P1 → P2 |
| E2 | Land → browse the catalogue → open a programme → play a lesson → the position is kept | FEAT-01, FEAT-02, FEAT-03 | P1 |
| E3 | Land → toggle the theme and the palette → reload → the choices persist | FEAT-09 | P1 |
| E4 | Browse the shop → add to the cart → check out → confirm the order → see it in the orders tab | FEAT-06, FEAT-05 | P1 |
| E5 | Submit an enquiry → a field error is shown → the corrected enquiry is accepted | FEAT-07 | P1 |

---

## 5. Persona matrix test

> *For every gated capability, an explicit persona-1 expectation test and a
> persona-2 expectation test.*

**There are no gated capabilities — by decision.** `DEC-008` removed the entitlement
entirely: every one of the 21 entry points is public for both personas, the lock
treatment is deleted, and no content restriction remains.

| Check | State |
|---|---|
| A gated capability exists | ❌ None — and none is planned (`DEC-008`) |
| Persona-1 expectation tests | n/a |
| Persona-2 expectation tests | n/a |
| A test proving persona 2 gets **more** than persona 1 | ❌ None — and the behaviour does not exist either (`INT-002`) |

**The single real persona delta** — the header CTA — has no test. `US-P1-004` and
`US-P2-005` are the two stories that assert it, and neither has a written test.

---

## 6. Contract replay

> *Captured provider fixtures replayed against the server layer.*

| Item | State |
|---|---|
| A server layer to replay against | ❌ None |
| Captured provider fixtures | ❌ None |
| The only outbound call | `programs/lib/thumbnails.ts` — a YouTube poster fetch → canvas → `toDataURL` |
| A fixture for it | ❌ None |
| The mock service seam | `eshop/services/eshopApi.ts` — resolves `MOCK_*`; `submitOrderRequest()` throws and is **bypassed** by the checkout |

**Contract replay is not applicable to this codebase today**, because there is no
server layer and no real provider. It becomes applicable the moment `INT-005` or
`INT-004` closes.

---

## 7. Analytics diff

> *Scripted core flows run on two builds, and the analytics events are diffed.*

| Item | State |
|---|---|
| An analytics SDK | ❌ None |
| An event taxonomy | ❌ None |
| Two builds to compare | ❌ None — no deployment, no staging |
| A consent mechanism | ❌ None |

**Not applicable.** The whole clause is `INT-009`.

---

## 8. Accessibility gate

> *An automated scan on every entry point in CI, plus a manual keyboard and
> screen-reader pass.*

| Item | State |
|---|---|
| A page-level automated scan | ❌ **None.** One `axe-core` pass, on the `Button` component matrix, with the `region` rule disabled (`tests/unit/Button.test.tsx:282-303`) |
| `@axe-core/playwright` | ✅ Installed (4.13.0) — **never imported**. The tool for the job is on the shelf, unused |
| A scan in CI | ❌ No CI |
| A declared target level | ❌ None → `INT-018` (this plan proposes **WCAG 2.1 AA**) |
| A manual keyboard pass | ⚠️ **Partial, undocumented.** `CountrySelect` (Arrow / Enter / Space / Escape / Tab), the OTP input (auto-advance, paste), the tabs (`role="tab"` / `role="tabpanel"` / `aria-labelledby`), the focus-visible rings, and the RTL scroll handling are all implemented — but no pass is recorded anywhere |
| A screen-reader pass | ❌ None recorded |
| `prefers-reduced-motion` | ✅ Honoured in CSS and in `usePrefersReducedMotion`; the test suite runs with `reducedMotion: 'reduce'` |

**Concrete evidence that exists:** 1 axe pass on 1 component. **What the template
requires:** 21 scans plus two manual passes.

---

## 9. Visual regression

> *Snapshots at the reference viewports, in every theme and layout direction, with
> pinned fonts.*

| Item | State |
|---|---|
| The spec | `tests/visual/button.spec.ts` — 12 assertions over `/dev/buttons` |
| Reference viewport | 1280 × 720 (one) |
| Themes covered | `light`, `dark` — **the `female`/`male` palette axis is not covered** |
| Layout directions covered | RTL only — **there is no LTR to cover** |
| Fonts | ✅ `document.fonts.ready` is awaited before every snapshot |
| Motion | ✅ `animations: 'disabled'`, `caret: 'hide'`, `reducedMotion: 'reduce'` |
| **Baselines** | ❌ **`tests/visual/button.spec.ts-snapshots/` is empty** — `npm run test:visual` **fails today** |
| A spec for the `Input` primitive | ❌ Missing, though `tests/visual/input.spec.ts-snapshots/` exists and `/dev/inputs` is a page |
| Product surfaces | ❌ **None.** No product route is snapshotted |

**The one snapshot suite does not currently pass.** The visual gate is not merely
incomplete — it is **red**.

---

## 10. Performance gate

> *The Phase 1 numeric budgets, measured on the built artefacts.*

| Item | State |
|---|---|
| Numeric budgets | ❌ **None.** Phase 1 §11.2 records the practices, not the numbers |
| Reference devices | ❌ None → `INT-018` |
| Measurement tooling | ❌ None — no Lighthouse config, no `bundle-analyzer`, no `next build` size check in a script |
| A CI gate | ❌ No CI |

**The practices that do exist** (and are the raw material for a future budget):
`next/image` everywhere · `generateStaticParams` pre-rendering on the three dynamic
routes · a root layout that avoids `cookies()` so every route can render statically ·
windowed rendering of the lesson playlist · thumbnail capture cached in the Cache API ·
React Query with `staleTime: Infinity` · skeletons on every data surface · `ogl` and
`gsap` confined to the landing route.

---

## 11. Dependency verification

> *The lockfile matches the mandated stack; no extra, undeclared, or substituted
> packages; every licence is compatible; every entry is maintained.*

| Check | State |
|---|---|
| The lockfile is committed and complete | ✅ `package-lock.json` (403 KB) pins every transitive version |
| Every entry is used | ❌ **`aioli-design` 0.7.0 has zero imports in `src/`**; `vidstack` 1.15.6 is declared directly and never imported → `INT-016` |
| No undeclared packages | ❌ **`zod` 4.5.4 is imported by two modules and is not in `package.json`.** It resolves only as a peer of the dead `aioli-design` (`package-lock.json:11563`, `"peer": true`) → `INT-016` |
| No substituted packages | ✅ The 13 runtime and 13 dev packages match the mandated stack |
| Every licence permits commercial use | ✅ 26/26 — MIT, ISC, Apache-2.0, MPL-2.0 |
| Every entry is maintained | ✅ All released within 12 months at the locked version |
| No known advisory | ⚠️ **No advisory record exists** → `INT-019` |
| Manifest pinning | ⚠️ Only `next` and `eslint-config-next` are exact; the other 24 use caret ranges → `DEC-002` |
| The dead `aioli-design` is what makes `zod` resolve | 🔴 **This is the single highest-risk dependency defect**: remove `aioli-design` without declaring `zod` and **both auth and contact validation break at build time** |

---

## 12. Capability verification

> *Every integration path confirmed in a production-like environment.*

| Path | Classification | Verified? |
|---|---|---|
| Authentication & session | client library (in-repo mock) | ✅ Confirmed working — but it is a **mock**, and the mock credential list is shipped in the client bundle |
| One-time code | client library (in-repo mock) | ✅ Confirmed — `MOCK_OTP = '123456'` |
| Transactional email | none → escalate | 🔴 `INT-005` — the enquiry never reaches the academy's inbox |
| Payment | none (by design) | 🔴 `INT-004` — undecided |
| Media hosting | embedded player + external CDN | ⚠️ The player works; **ownership and cost are undecided** (`INT-003`). The thumbnails are hot-linked from `i.ytimg.com` — an availability dependency the site does not control |
| Analytics | none → escalate | 🔴 `INT-009` |
| Error monitoring | none → escalate | 🔴 `INT-009` |
| Content source | in-repository data files | ✅ Confirmed — all 11 programmes, 25 courses, 51 lessons resolve |
| Support channel | public contact channels | ⚠️ The channels render; **the enquiry path does not deliver** |
| Form / anti-spam | client library (in-repo honeypot) | ✅ Confirmed |
| Client-side persistence | platform `localStorage` | ✅ Confirmed — 9 keys |
| Internationalisation | none | ✅ Confirmed — Arabic-only, consistently |
| Country flags | embedded external asset | ✅ Confirmed — `flagcdn.com` is allowlisted |
| Certificate delivery | static file | ✅ Confirmed — `public/profile/sample-certificate.pdf` |
| Search | in-memory filter | ✅ Confirmed |

**Confirmed: 10 of 15. Escalated: 5.**

---

## 13. State-transition verification

> *Per entry point: load → error · error → retry → success · a failed refresh keeps the
> content · gated → (sign-up) → success · the offline path.*

| Transition | State | Evidence |
|---|---|---|
| **load → error** | ✅ | The profile: `useProfileData` reaches `error`, `ProfileError` renders with a retry action. The contact form: a blocked submit sets the inline summary |
| **error → retry → success** | ✅ | The profile's `reloadKey` retry counter re-runs the fetch; the contact form re-submits |
| **a failed refresh keeps the content** | ❌ | No surface implements it. The profile's retry **replaces** the content with the error panel; the shop's filters re-filter from scratch |
| **gated → (sign-up) → success** | ✅ n/a | **There is no gated state** (`DEC-008`) — the transition does not exist |
| **the offline path** | ❌ | Not implemented at all. No connectivity check, no offline message, no service worker → `INT-023` |
| **a route-level error boundary** | ❌ | No `error.tsx` / `global-error.tsx`. An uncaught render error falls through to Next's default error screen → `INT-009` |
| **a redirect preserves state** | ✅ | `/shop/orders` → `redirect('/profile?tab=orders')`; the profile tab is written back with `router.replace` so the back button behaves |
| **an unknown slug** | ✅ | `notFound()` on both dynamic routes, with branded 404s |

**4 of 8 transitions verified. The 4 that fail are the 4 that need a server or a
connectivity layer.**

---

## 14. Security and privacy verification

> *Session fixation and expiry · rate limiting on sign-in, verification and public
> forms · CSRF on state-changing operations · no secrets or personal data in the client
> bundle · security headers applied · the account-deletion and export paths exercised.*

| Check | State | Evidence |
|---|---|---|
| Session fixation | ❌ Not applicable — there is no server-side session to fixate. The client-side session is **never invalidated**, so a stale session persists indefinitely | `landing/hooks/useAuthState.ts` |
| Session expiry | ❌ None | `mock.session.v1` has no timestamp |
| Rate limiting on sign-in | ❌ None — the login form can be submitted without limit | `auth/pages/LoginPage.tsx` |
| Rate limiting on OTP | ⚠️ A **60 s resend cooldown** exists in the UI — a client-side guard, not a rate limit | `auth/pages/OtpVerification.tsx` |
| Rate limiting on public forms | ❌ None | `contact/components/ContactForm.tsx` |
| CSRF on state-changing operations | ❌ Not applicable — there is no server operation to forge a request against | — |
| **No secrets in the client bundle** | 🔴 **The demo credential list is shipped in the bundle** — deliberately, in a `<details>` disclosure (`auth/pages/LoginPage.tsx:270-289`). A secret also exists outside `src/`: `STITCH_API_KEY` in tracked `.kilocode/mcp.json` | `INT-011` |
| **No plaintext secrets in the repository** | 🔴 `.gitignore` has **no `.env*` rule**, so the first `.env` anyone creates is committed | `INT-011` |
| **No plaintext password storage** | 🔴 `mock.users.v1` stores passwords in cleartext | `auth/data/mockData.ts:92` |
| **Security headers applied** | 🔴 **None.** `next.config.ts` sets only `images.remotePatterns` — no CSP, no HSTS, no `X-Frame-Options`, no `Referrer-Policy`, no `headers()`, no `middleware.ts` | `INT-011` |
| Account deletion / export | 🔴 Not implemented — and a user cannot even delete their own browser storage through the UI | `INT-011` |
| Consent gate before submission | 🔴 Not implemented — the enquiry form has a honeypot but no consent checkbox, and the privacy policy is not linked from it | `INT-012` |
| XSS | ✅ React escapes by default; no `dangerouslySetInnerHTML` anywhere | `src/**` |
| Injection | ✅ No `eval`, no `Function`, no raw SQL, no server | `src/**` |
| File uploads | ✅ No upload surface exists | — |
| Personal data leaves the device | ✅ **No personal data is transmitted anywhere.** The enquiry is handed to the visitor's own mail client | `contact/components/ContactForm.tsx:88` |
| Personal data is readable by other scripts on the origin | 🔴 **Yes** — every `localStorage` value is plaintext and origin-readable | `INT-011` |

**3 of 15 pass. 12 fail or are inapplicable.** Every failure is either `INT-011` or a
consequence of having no server.

---

## 15. Discoverability verification

> *Per-entry-point metadata · canonical addresses · sitemap, crawler rules, structured
> data, link previews.*

| Check | State | Evidence |
|---|---|---|
| Per-entry-point metadata | ⚠️ **11 of 21** — 9 static `metadata` exports (8 route-level + the root layout) and 3 `generateMetadata`. The 10 remaining addresses have none | `src/app/**/page.tsx` |
| Unique metadata | ✅ Each of the 11 declares a distinct title and description | — |
| `metadataBase` | 🔴 Absent — an absolute URL cannot be produced | `src/app/layout.tsx:7-10` |
| Canonical URLs (`alternates.canonical`) | 🔴 Absent on all 21 | — |
| `sitemap.ts` | 🔴 Absent | — |
| `robots.ts` | 🔴 Absent. Two routes set `robots: { index: true, follow: true }` inline; the rest fall back to the default | `INT-011` |
| Structured data / JSON-LD | 🔴 Absent — no `Organization`, `Course`, `Product`, or `BreadcrumbList` schema | `INT-011` |
| Link previews (OG / Twitter) | 🔴 Absent — no `openGraph`, no `twitter`, no OG image | `INT-011` |
| The 10 addresses without metadata | `/login`, `/auth/signup`, `/auth/otpverification`, `/auth/forgetpassword`, `/shop/orders`, `/programs` (404), `/shop/product/[id]` (404), `/dev/buttons`, `/dev/inputs`, and `/auth/login`'s twin `/login` | — |

**Note:** the two product/programme detail routes — the two pages most worth sharing —
**do** publish metadata. The gap is on the auth and utility routes, which matters less,
and on the platform-level artefacts, which matter more.

---

## 16. Content verification

> *Every official statement renders from its single source; no duplicated copy in
> components; all user-facing strings externalised.*

| Check | State | Evidence |
|---|---|---|
| The academy's identity, mission and vision render from one module | ✅ | `src/lib/academy.ts` is imported by the landing page, the about page, the auth layout and the supervisor page |
| The supervisor's biography renders from one module | ✅ | `src/lib/academy.ts` |
| The social channel URLs render from one module | ✅ | `src/lib/academySocial.ts` — both the footer and the contact page derive their `href` from it |
| **No duplicated copy of an official statement** | ⚠️ The **URLs** are single-sourced, but `SOCIAL_LINKS` is **exported twice under one name**, with **two shapes** (`landing`: `{href,label,icon}`; `contact`: `{id,iconName,label,href}`) and **two memberships** (5 channels in the footer, 4 on the contact page — `x` is dropped) | `landing/data/footer.ts:12`, `contact/data/contact.ts:82` → `INT-025` |
| All user-facing strings externalised | ⚠️ **Partial.** `profile/labels.ts` and `programs/labels.ts` are properly centralised. Landing, contact, auth and eshop keep theirs inline — **including every zod validation message** | `INT-025` |
| Two official e-mail addresses exist | 🔴 `privacy@gheras.academy` in the privacy policy vs `info@gheras-3elm.com` on the contact page | `INT-028` |
| The untraced landing copy is gone | 🔴 `landing/data/{categories,courses,offers,Testimonials}.ts` are untraced from the PDF — and three of the four are **unreachable**, so the cleanup is a deletion, not an authoring task | `INT-020`, `INT-022` |
| The catalogue is traceable | ⚠️ The 11 programmes match `docs/programs/*.md`; the 25 courses and 51 lessons have **no** PDF counterpart | `INT-020` |
| Numerals are faithful to the source | ✅ Arabic-Indic numerals are preserved where the PDF prints them (`١٤١١هـ — ١٩٩١م`) and Western numerals where it prints them | `src/lib/academy.ts:32` |
| The content register is current | ⚠️ It records the untraced copy, but it predates the discovery that three of those modules are unreachable | `INT-022` |

---

## 17. Accessibility conformance review

> *Against the declared target standard and level, across the surfaces the proof
> selected.*

**No target standard is declared** → `INT-018`. This plan proposes **WCAG 2.1 AA**.

Against that proposal, the evidence that exists:

| WCAG principle | Evidence in the code |
|---|---|
| **Perceivable** — text alternatives | Icon-only `Button` requires `aria-label` and warns without it; images use `alt` (decorative images use `alt=""`) |
| **Perceivable** — contrast | Token pairs annotated AA; `--color-brand-text` documented at 5.5:1 |
| **Perceivable** — resize | `rem`-based type scale, `65ch` reading measure |
| **Operable** — keyboard | The country combobox, the OTP input, the tabs, and the focus-visible rings on every interactive element |
| **Operable** — reduced motion | Honoured in CSS and in `usePrefersReducedMotion`; the test suite runs with it on |
| **Understandable** — error identification | Field-level messages from the zod schemas; the form-level summary is `role="alert"` |
| **Robust** — ARIA | `role="tab"` / `role="tabpanel"` / `aria-labelledby` on the profile; `role="status"` + `aria-live="polite"` on the contact success panel |
| **Robust** — direction | RTL-only, logical properties throughout, and the mirrored playlist scroll is handled explicitly |

**Gaps against the proposed target:** no page-level automated scan, no recorded manual
pass, no declared target, and **no `error.tsx` boundary** so a failed render has no
designed fallback → `INT-009`, `INT-018`.

---

## 18. Intake check

> *Zero orphan requests.*

| Check | State |
|---|---|
| Every item in the log has a destination | ✅ 28/28 |
| Every item has a type (A–G) and a rationale | ✅ 28/28 |
| Every open item is referenced by at least one phase document | ✅ 28/28 |
| Every phase document that names an `INT-xxx` has it in the log | ✅ — all 28 referenced ids exist in the log |
| Every open item has a blocker statement | ✅ the "Blocked-by map" in `intake/INTAKE-LOG.md` |

**✅ Zero orphan requests.**

---

## 19. Machine-checked evidence — CI

> *Every check runs in CI and the result is attached to the change.*

| Check | Tool | Runs in CI today? |
|---|---|---|
| Lint | ESLint 9.39.5 | ❌ |
| Typecheck | `tsc --noEmit` | ❌ |
| Unit | Vitest 2.1.9 (2 files) | ❌ |
| Visual | Playwright (1 spec) | ❌ |
| Accessibility | axe-core (1 component) | ❌ |
| Type-scale drift | `verify:typescale` | ❌ — **and it fails** |
| Build | `next build` | ❌ |
| Deploy | — | ❌ — no host configured |
| **The API's own gates** (in `gears-academy-api`) | JUnit 5 · Spring Boot Test · Testcontainers (Postgres) · MockMvc | 🔴 **The application does not exist** — `DEC-007`, `DEC-010` |
| **The contract gate** | the API's OpenAPI document vs the web app's typed client | 🔴 Neither side exists yet |

**There is no CI.** No `.github/workflows/`, no pipeline, no hook — **in either
application**. The only enforcement mechanisms that exist are the ESLint config (which
runs when a human runs it) and the agent rules in `.kilo/rules/` (which no tool reads)
→ `INT-014`.

---

## 20. Exit criteria

| Criterion | State |
|---|---|
| Every requirement has a conformance verdict | ✅ 86/86 |
| Every story is `Verified` with an evidence link | ❌ **1 of 57** (partially) |
| One automated E2E spec per story | ❌ 0 of 57 |
| A persona matrix test for every gated capability | ❌ n/a — there are no gated capabilities |
| Contract replay | ❌ n/a — no server layer, no provider |
| An analytics diff | ❌ n/a — no analytics, no two builds |
| An accessibility scan on every entry point in CI | ❌ 0 of 21 |
| Visual regression in every theme and direction | ⚠️ 1 component, 2 of 4 theme combinations, 1 direction, **and the suite is red** |
| A performance gate on the built artefacts | ❌ no budget, no measurement |
| Dependency verification | ⚠️ 2 dead packages, 1 undeclared package |
| Capability verification in a production-like environment | ⚠️ 10 of 15 confirmed; 5 escalated |
| State-transition verification | ⚠️ 4 of 8 transitions |
| Security and privacy verification | ❌ 3 of 15 |
| Discoverability verification | ⚠️ 11 of 21 addresses have metadata; no sitemap, robots, canonical or link previews |
| Content verification | ⚠️ the single-source rule holds for the URLs; the copy externalisation, the duplicated export and the two e-mail addresses do not |
| An accessibility conformance review | ⚠️ No target declared; the code-level evidence is good |
| Zero orphan intake requests | ✅ |
| Machine-checked evidence | ❌ No CI |

---

## 21. What this report actually says

**The implementation is complete and coherent. The evidence is not.**

Every feature in Phase 1 is built, every story in Phase 2 describes real behaviour,
and every specification in Phase 3 matches the code. What is missing is the layer that
turns "it works when I look at it" into "it is proven":

1. **56 of the 57 frontend stories have no test, and all 19 backend stories await the
   backend.** The two existing unit files cover the `Button`
   and `ButtonLink`; the one visual spec covers `/dev/buttons`; **no product surface
   is tested at all.**
2. **The one visual suite is red** — the baselines were never committed.
3. **Nothing runs on a merge.** No CI, no host, no pipeline.
4. **`verify:typescale` fails**, and the generator would break the type scale if run.
5. **`zod` is undeclared** — it survives only because a dead dependency happens to
   pull it in. Removing `aioli-design` without declaring `zod` breaks auth and contact
   validation at build time.
6. **There is no server yet.** Today there is nowhere to hold a secure session,
   rate-limit a form, set a security header, or deliver an enquiry.
   **SPEC-11 and `DATABASE-DESIGN.md` now specify all of it** — in a **separate
   Spring Boot application** (`DEC-007`, `DEC-010`) — and its 21 requirements cannot be
   verified until that application is built (`INT-005`, `INT-029`).

**The shortest path from here to a true green report**, in order:

| # | Action | Closes |
|---|---|---|
| 1 | Commit the visual baselines and add the missing `input.spec.ts` | §9 |
| 2 | Fix `scripts/generate-typescale.mjs` to emit `@utility` and re-run `verify:typescale` | `INT-015` |
| 3 | Declare `zod`; remove `aioli-design` and the direct `vidstack` dependency | `INT-016` |
| 4 | Stand up CI running lint → typecheck → unit → visual → `verify:typescale` | `INT-014` |
| 5 | Write the 5 critical-journey E2E specs (§4) | §4 |
| 6 | Wire `@axe-core/playwright` into a per-route scan | `INT-009` |
| 7 | Add the security headers and a `.env*` gitignore rule; rotate the Stitch key | `INT-011` |
| 8 | Record the licence position and the content-trace decision | `INT-019`, `INT-020` |
| 9 | Fix the support matrix and the a11y target | `INT-018` |
| 10 | Decide the profile binding, sign-out and the payment question | `INT-006`, `INT-010`, `INT-004` |

Items 1–4 are **mechanical** and unblock every other verification clause. Items 5–9
are **authoring**. Item 10 is **product decisions** and cannot be automated.
