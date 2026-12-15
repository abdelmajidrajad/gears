# SPEC-01 — FEAT-01 Landing & marketing surfaces

**Purpose.** Present who the academy is, what it runs, and how to reach the shop and the
programmes — and get a visitor to the registration step.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-001`…`008` · **Stories:** `US-P1-001`…`005`, `US-P2-005`, `US-X-001`…`003`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.3 · `plans/phase-1/REQUIREMENTS.md` §9 · `plans/phase-3/DATABASE-DESIGN.md` §4
**No implemented code changes.**

## 1. Entry points & access

| Address | Persona access | Rendering | Data dependency |
|---|---|---|---|
| `/` | Public for both personas; the **only** difference is the header CTA (`US-P1-004` / `US-P2-005`) | `src/app/page.tsx` is `'use client'` and renders `features/landing/pages/LandingPage.tsx` directly | `landing/data/{metrics,courses,landingSections,footer}.ts` + the session |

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
| `NavLink` | `landing/components/NavBar.types.ts:4` | `href, label, matchPrefixes` — `isActiveTab()` prefix-matches the pathname |
| `AcademyIdentity` | `src/lib/academy.ts` | the single source for the academy's official statements |

Records: `METRICS` (5 figures), `COURSES` (10 entries), `LANDING_SECTIONS`,
`FOOTER_LINKS` (3), `SOCIAL_LINKS` (5 channels, derived from `ACADEMY_SOCIAL_CHANNELS`).

## 3. Server contracts

**None.** The landing route is entirely client-rendered and static-safe. It appears in
`plans/phase-3/DATABASE-DESIGN.md` §4 with **no** table row — correct for a read-only
surface.

## 4. Session & access

- The unit **reads** the session (`useAuthState()` → `guest | authenticated`) and nothing
  else. `useCurrentUser()` is not used here.
- **No entitlement.** Every visitor sees the whole landing page.
- Planned: `REQ-070` replaces the client-side session read with a server session. The
  **client-facing contract does not change** — `useAuthState()` keeps its shape.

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

## 9. Diagrams — UML class diagram

The landing page is **read-only**: it renders the academy's content and the session
state, and owns no table of its own.

```mermaid
classDiagram
    class LandingPage {
        +AuthState authState
        +render() JSX
    }

    class NavBar {
        +NavLink[] links
        +boolean open
        +number heroBlend
        +render() JSX
    }

    class AuthCtas {
        +AuthState authState
        +render() JSX
    }

    class Hero {
        +Slide[] slides
        +number index
        +GradientWaves background
        +tick() void
    }

    class Slide {
        +string title
        +string body
        +string cta
    }

    class MetricsSection {
        +PlatformMetrics metrics
        +render() JSX
    }

    class VisionSection {
        +Goal[] goals
        +render() JSX
    }

    class RecentlyAdded {
        +Course[] courses
        +render() JSX
    }

    class ContinueLearning {
        +Course[] courses
        +ContinueLearningItem[] items
        +render() JSX
    }

    class Footer {
        +FooterLink[] links
        +SocialLink[] socials
        +render() JSX
    }

    class Course {
        +string id
        +string slug
        +string title
        +string titleAr
        +string descriptionAr
        +string instructor
        +number studentsCount
        +number rating
        +string thumb
    }

    class PlatformMetrics {
        +number students
        +number annotatedWorks
        +number lectures
        +number countries
        +number followersInThousands
    }

    class AuthState {
        <<enumeration>>
        guest
        authenticated
    }

    class NavLink {
        +string href
        +string label
        +string[] matchPrefixes
    }

    class AcademyIdentity {
        +string name
        +string tagline
        +string mission
        +string vision
    }

    LandingPage --> NavBar
    LandingPage --> MetricsSection
    LandingPage --> VisionSection
    LandingPage --> RecentlyAdded
    LandingPage --> ContinueLearning
    LandingPage --> Footer
    NavBar --> AuthCtas
    NavBar --> NavLink
    Hero --> Slide
    Hero --> GradientWaves
    MetricsSection --> PlatformMetrics
    VisionSection --> Goal
    RecentlyAdded --> Course
    ContinueLearning --> Course
    ContinueLearning --> ContinueLearningItem
    NavBar ..> AuthState : reads via useAuthState
    AuthCtas ..> AuthState : reads
    LandingPage ..> AcademyIdentity : reads
```

## 10. Diagrams — sequence diagram

The landing page's only interaction is **reading** the session. Nothing is written.

```mermaid
sequenceDiagram
    actor Visitor
    participant Browser
    participant Page as LandingPage
    participant Session as useAuthState
    participant Store as localStorage[mock.session.v1]
    participant Hero
    participant Data as landing/data/*

    Visitor->>Browser: GET /
    Browser->>Page: render
    Page->>Session: read auth state
    Session->>Store: read session
    Store-->>Session: { email, userId, firstname, lastname } | null
    Session-->>Page: guest | authenticated

    alt guest
        Page->>Page: render AuthCtas with "تسجيل الدخول" + "أنشئ حسابًا"
    else authenticated
        Page->>Page: render AuthCtas with "لوحتي"
    end

    Page->>Data: read METRICS, COURSES, LANDING_SECTIONS
    Data-->>Page: content
    Page->>Hero: mount with slides[]
    loop every N seconds
        Hero->>Hero: index = (index + 1) % slides.length
    end
    Page-->>Browser: HTML + client components
    Browser-->>Visitor: the landing page
```

## 11. Diagrams — Postgres ERD

**This feature owns no table.** The landing page reads only in-repository content, and
the session it reads lives in the API's `sessions` table — owned by **FEAT-04**.

```mermaid
erDiagram
    sessions {
        text id PK
        uuid user_id FK
        timestamptz expires_at
        text ip
    }
    users {
        uuid id PK
        citext email UK
        text password_hash
        text role
        timestamptz deleted_at
    }
    sessions }o--|| users : "issued to"

    FEAT_01_VIEW {
        uuid user_id FK "read-only, for the header CTA"
        text name "read-only, from src/lib/academy.ts"
    }
    FEAT_01_VIEW }o..|| users : "reads (no FK)"
```

The full schema is in `../../phase-3/DATABASE-DESIGN.md` §2.

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-04` | `useAuthState()` decides the header CTA — `US-P1-004` / `US-P2-005` |
| Reads from `FEAT-10` | `src/lib/academy.ts` (REQ-001) |
| Links to `FEAT-02` | The recently-added rail → `/all-programs` |
| Consumes `FEAT-09` | The token layer and both theme axes |
| Will consume `FEAT-11` | `REQ-070` replaces the client-side session read with a server session |
| Owns no table | confirmed in `plans/phase-3/DATABASE-DESIGN.md` §4 |
