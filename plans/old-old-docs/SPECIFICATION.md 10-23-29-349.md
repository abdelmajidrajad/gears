# SPEC-08 — FEAT-08 Institutional & legal content

**Purpose.** Publish the academy's story, its legal notice, and its leadership — from
the one place each statement is defined.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-058`…`061` · **Stories:** `US-P1-028`…`030`

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/about-us` | Public, both personas, identical | server shell → client | `metadata.description` = `ACADEMY_VISION` |
| `/privacy-policy` | Public | server shell → client | `metadata` + `robots: { index: true, follow: true }` |
| `/supervisor` | Public | server shell → client | static `metadata` |

No state, no forms, no network calls. All three pages are static content.

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `AcademyIdentity` | `src/lib/academy.ts` | `ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION`, `SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY` — **8 strings, one module, the only permitted home** |
| `PrivacyPolicy` | `src/features/privacy/data/privacyPolicy.ts` | 340 lines — 9 sections, each with an id, plus `PRIVACY_CONTACT_EMAIL` |
| `PolicySection` | same | The closed shape the table of contents and the body both read, so they cannot drift apart |
| `SocialLink` / `FooterLink` | `landing/schema/index.ts:85,95` | The footer's internal links and social column |

## 3. Server contracts

**None.** All three pages are static.

## 4. Session & entitlement

**None.** The pages do not read the session.

## 5. Integration contracts

**None.** The supervisor page renders local images from `src/public/supervisor/*.png`.

## 6. State model

| State | Where | Shape |
|---|---|---|
| Active policy section | `useActiveSection` | which section is in view, tracked as the reader scrolls |
| Table of contents | `PolicyToc` | derived from the same section list as the body |

**No other state.** These are the simplest surfaces in the product.

## 7. Content & copy sources

| What | Source | Provenance |
|---|---|---|
| The academy's name, identity, tagline, mission, vision | `src/lib/academy.ts` | The 33-page profile PDF — verbatim |
| The general supervisor's biography | `src/lib/academy.ts` (`SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY`) | The PDF, p.33 |
| The seven official goals | `features/about/pages/AboutPage.tsx` | The PDF, p.4 — **must be identical to the landing page's copy** |
| The privacy policy | `features/privacy/data/privacyPolicy.ts` | 340 lines of legal copy |
| The footer links | `landing/data/footer.ts` | `/about-us`, `/contact-us`, `/privacy-policy` |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **Two contact e-mail addresses** | The privacy policy publishes `privacy@gheras.academy`; the contact page publishes `info@gheras-3elm.com` | `INT-028` |
| The privacy policy describes a data model that does not exist yet | It says "your session" and "your progress" are stored; today they are browser-local. Once the backend lands, the policy must be re-verified against the real stores | `REQ-057`, `REQ-082` |
| `AboutPage.tsx` is a **596-line single file** and imports `landing/components/Dock` | A cross-feature import for a landing component | `INT-023` |
| The privacy policy's CSS lives in `privacy/privacy.css` | Feature-local styling outside the token layer | `INT-012` |
| The seven goals are duplicated between the landing and the about page | Two copies of one official statement — the content-governance rule says there must be one | `INT-025` |

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-10` | Every official statement comes from `src/lib/academy.ts` (`US-X-012`) |
| Must agree with `FEAT-01` | The seven goals (`REQ-058` ↔ `REQ-003`) and the identity strings (`REQ-061`) |
| Shares an address with `FEAT-07` | The contact e-mail — currently contradictory (`INT-028`) |
| Consumes `FEAT-09` | Tokens and both theme axes |
| Will be affected by `FEAT-11` | The privacy policy must describe the real stores once the backend exists |
