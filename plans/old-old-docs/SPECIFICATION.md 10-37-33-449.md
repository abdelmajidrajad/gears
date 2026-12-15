# SPEC-01 — FEAT-01 Landing & marketing surfaces

**Purpose.** Present who the academy is, what it runs, and how to reach the shop and the
programmes — and get a visitor to the registration step.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-001`…`008` · **Stories:** `US-P1-001`…`005`, `US-P2-005`, `US-X-001`…`003`

## 1. Entry points & access

| Address | Persona access | Rendering | Data dependency |
|---|---|---|---|
| `/` | Public for both personas; the **only** difference is the header CTA (`US-P1-004` / `US-P2-005`) | `src/app/page.tsx` is `'use client'` and renders `features/landing/pages/LandingPage.tsx` directly | `landing/data/{metrics,courses,landingSections,footer}.ts` + session from `mock.session.v1` |

No guard, no middleware, no server action. The route makes **zero** network calls.

**Mounted section order** (`LandingPage.tsx`): `NavBar` → `FloatingNavWheel` → `Hero` →
`CommendationPager` → `MetricsSection` → `VisionSection` → `RecentlyAdded` →
`ContinueLearning` → `FooterCta` → `MobileBottomNav` → `Footer`.

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `Course` (landing flavour) | `src/features/landing/schema/index.ts:11` | `id, slug, title, titleAr, description, descriptionAr, categoryId, instructor, studentsCount, rating?, durationWeeks?, level?, status[], startsAt?, thumb, icon` |
| `Category` | `landing/schema/index.ts:38` | `id, name, nameAr, icon, courseCount, description, gradient` |
| `Offer` | `landing/schema/index.ts:49` | `id, courseId, badge, startsAt?, highlight, highlightAr` |
| `Testimonial` | `landing/schema/index.ts:59` | **unused** — the component that renders them is never mounted (`INT-022`) |
| `PlatformMetrics` | `landing/schema/index.ts:69` | `students, annotatedWorks, lectures, countries, followersInThousands` |
| `ContinueLearningItem` | `landing/schema/index.ts:77` | `courseId, progressPct, lastLessonId` |
| `AuthState` | `landing/schema/index.ts:83` | `'guest' \| 'authenticated'` |
| `NavLink` | `landing/components/NavBar.types.ts:4` | `href, label, matchPrefixes` — `isActiveTab()` does a prefix match against the pathname |
| `AcademyIdentity` | `src/lib/academy.ts` | The single source for the academy's official statements |

Records: `METRICS` (5 figures), `COURSES` (10 entries), `LANDING_SECTIONS`,
`FOOTER_LINKS` (3), `SOCIAL_LINKS` (5 channels, derived from `ACADEMY_SOCIAL_CHANNELS`).

## 3. Server contracts

**None.** The landing route is entirely client-rendered and static-safe.

## 4. Session & entitlement

- The unit **reads** the session (`useAuthState()` → `guest | authenticated`) and nothing
  else. `useCurrentUser()` is not used here.
- **No entitlement.** Every visitor sees the whole landing page.

## 5. Integration contracts

**None.** `GradientWaves` (ogl) and `AccordionGallery` (gsap) are pure client effects.
The landing route is the only place in the app allowed to use them.

## 6. State model

| State | Where | Shape |
|---|---|---|
| Session | `useAuthState()` | `AuthState` |
| Hero slide index | `Hero.tsx` | local `useState` + interval |
| Carousel index / "show all" | `CommendationPager`, `RecentlyAdded`, `ContinueLearning` | local `useState` |
| Nav open (mobile) | `NavBar.tsx` | local `useState`, auto-closes on scroll |
| Hero blend opacity | `NavBar.tsx` | written straight to a CSS variable by a passive scroll listener — no re-render |

## 7. Content & copy sources

| What | Source of truth | Rule |
|---|---|---|
| Name, identity, tagline, mission, vision | `src/lib/academy.ts` | **Only** home; the header comment states the rule |
| The five official statistics | `src/features/landing/data/metrics.ts` | From PDF p.7 |
| The seven official goals | `src/features/landing/components/VisionSection.tsx` | From PDF p.4; must match `/about-us` |
| Nav links | `src/features/landing/components/NavBar.types.ts` | `DEFAULT_LINKS` = المتجر, جميع البرامج |
| Footer links and social channels | `src/features/landing/data/footer.ts` | Social hrefs derive from `ACADEMY_SOCIAL_CHANNELS` |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| 4 components + 3 data modules are never mounted (`CategoriesSection`, `CategoryCard`, `OffersSection`, `OfferCard`, `MostEnrolled`, `Testimonials` → `categories.ts`, `offers.ts`, `Testimonials.ts`) | Real dead code; the "untraced landing copy" cleanup becomes a deletion | `INT-022` |
| `SOCIAL_LINKS` is exported a second time by the contact feature under the same name, with a different shape and 4 channels instead of 5 | Two names for one concept | `INT-025` |
| `IBM_Plex_Sans_Arabic` is downloaded by `fonts.ts` and never applied | Wasted download on every page load | `INT-027` |
| `README.md:184-190` documents a different (stale) palette | Documentation contradicts the token layer | `INT-012` |
| The header is a feature-local component used by **every** route | Functionally the app bar, structurally in the wrong layer | `INT-023` |

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-04` | `useAuthState()` decides the header CTA — `US-P1-004` / `US-P2-005` |
| Reads from `FEAT-10` | `src/lib/academy.ts` (REQ-001) |
| Links to `FEAT-02` | The recently-added rail → `/all-programs` |
| Consumes `FEAT-09` | The token layer and both theme axes |
| Will consume `FEAT-11` | `REQ-070` replaces the client-side session read with a server session |
