# SPEC-10 — FEAT-10 Content pipeline

**Purpose.** Give the site one place to change an official statement, and one place
where every piece of content data lives.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-067`…`069` · **Stories:** `US-X-012`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.3–§3.5 · `plans/phase-1/REQUIREMENTS.md` §9
**No implemented code changes.**

## 1. Entry points & access

**None.** No route, no page, no component of its own — this unit is a set of modules
that other units import.

## 2. Data & domain model

| Module | Contents | Consumers |
|---|---|---|
| `src/lib/academy.ts` | `ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION`, `SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY` | FEAT-01, FEAT-04, FEAT-05, FEAT-08 |
| `src/lib/academySocial.ts` | `ACADEMY_SOCIAL_CHANNELS` — telegram, youtube, instagram, facebook, x (the last flagged `placeholder: true`) | FEAT-01, FEAT-07 |
| `programs/data/programs.ts` | 11 `Program` records | FEAT-02 |
| `programs/data/courses.ts` | 25 `Course` records | FEAT-02, FEAT-03 |
| `programs/data/lessons.ts` | 51 `Lesson` records | FEAT-03 |
| `programs/data/programDetails.ts` | 11 `ProgramDetails` bundles | FEAT-02 |
| `programs/data/categories.ts` | `PROGRAM_CATEGORIES` | FEAT-02 |
| `landing/data/{metrics,courses,categories,offers,Testimonials,landingSections,footer}.ts` | landing content | FEAT-01 |
| `eshop/data/{products,reviews,mockOrders}.ts` | 12 products, 12 reviews + 2, 7 orders | FEAT-06 |
| `auth/data/{mockData,authOptions}.ts` | 3 users, 44 countries | FEAT-04 |
| `contact/data/contact.ts` | channels, `SOCIAL_LINKS`, `FATAYAT_GHERAS`, map URLs | FEAT-07 |
| `privacy/data/privacyPolicy.ts` | the policy | FEAT-08 |
| `features/profile/labels.ts`, `features/programs/labels.ts` | centralised copy | FEAT-05, FEAT-02/03 |

**Two kinds of content, two rules:**

| Kind | Rule | Enforced by |
|---|---|---|
| **Official statements** (identity, mission, vision, supervisor, social channels, statistics, goals) | Exactly one home — `src/lib/academy.ts` and `src/lib/academySocial.ts`. Their header comments state the rule | Convention (`REQ-061`, `REQ-067`); **not** by a lint rule |
| **Catalogue and feature content** | One module per feature under `src/features/<f>/data/`; a feature imports its own | The folder convention (`REQ-068`) |

## 3. Server contracts

**None.** All content is read at module scope, in the bundle.

## 4. Session & access

**None.**

## 5. Integration contracts

**None** — with one exception: `flagcdn.com` serves the country flags, allowlisted in
`images.remotePatterns`.

## 6. State model

**None.** The pipeline is stateless by design — it is compiled-in data, versioned with
the code.

## 7. Content & copy sources

**This unit *is* the content source.** See §2.

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **9 components and 3 data modules are unreachable** | `CategoriesSection`, `CategoryCard`, `OffersSection`, `OfferCard`, `MostEnrolled`, `Testimonials`, `OptionWheel`, `glassSurface`, `BorderGlow` → `categories.ts`, `offers.ts`, `Testimonials.ts`. They compile, lint and ship, but nothing renders them | `INT-022` |
| The untraced copy in the landing data | The content register lists 12 strings with no PDF source | `INT-020` |
| `SOCIAL_LINKS` is exported twice under one name | Two shapes, two memberships (5 channels in the footer, 4 on the contact page — `x` is dropped) | `INT-025` |
| The seven goals are duplicated between `/` and `/about-us` | Two copies of one official statement | `INT-025` |
| The content register predates the unreachability finding | It lists untraced copy but not that three of those modules never render | `INT-022` |
| The `x` channel is a placeholder | It renders as a working link with no indication | `INT-028` |
| Content lives in the source tree, not in a store | Changing the catalogue is a code change | `DEC-006` — deliberate; a CMS is rejected for a product this size |

## 9. Diagrams — UML class diagram

The pipeline has no runtime behaviour — it is a **module graph**. The class diagram
therefore shows the *records* and the *rule* that keeps them single-sourced.

```mermaid
classDiagram
    class AcademyIdentity {
        +string name
        +string identity
        +string tagline
        +string mission
        +string vision
        +string supervisorName
        +string supervisorBirthPeriod
        +string supervisorSummary
    }

    class AcademySocialChannel {
        +string id
        +string label
        +string href
        +boolean placeholder
    }

    class ProgrammeRecord {
        +string id
        +string slug
        +string titleAr
        +string titleEn
        +string descriptionAr
        +ProgrammeStatus status
        +string categoryId
        +string instructorAr
        +number studentsCount
        +number rating
        +string thumb
        +string image
        +string imageAlt
    }

    class CourseRecord {
        +string id
        +string slug
        +string programId
        +string titleAr
        +string instructorAr
        +string thumb
    }

    class LessonRecord {
        +string id
        +string courseId
        +number order
        +string titleAr
        +number durationSec
        +LessonSource source
        +LessonStatus status
    }

    class ProductRecord {
        +string id
        +string titleAr
        +string titleEn
        +ProductCategory category
        +number price
        +string image
    }

    class Consumer {
        <<module>>
        +render() JSX
    }

    class ContentOwner {
        +edit(module) void
        +publish() void
    }

    Consumer ..> AcademyIdentity : imports
    Consumer ..> AcademySocialChannel : imports
    Consumer ..> ProgrammeRecord : imports
    Consumer ..> CourseRecord : imports
    Consumer ..> LessonRecord : imports
    Consumer ..> ProductRecord : imports
    ContentOwner ..> AcademyIdentity : owns
    ContentOwner ..> ProgrammeRecord : owns
    ContentOwner ..> CourseRecord : owns
    ContentOwner ..> LessonRecord : owns
    ContentOwner ..> ProductRecord : owns
```

## 10. Diagrams — sequence diagram

The pipeline's only flow: **edit → publish → every consumer updates on the next build**.

```mermaid
sequenceDiagram
    actor Owner as Content owner
    participant Module as src/lib/academy.ts (or a data module)
    participant Build as the next build
    participant Consumer as LandingPage / Programmes / Shop / Auth
    participant Browser

    Owner->>Module: edit the official string or the catalogue
    Note over Module: the change lands in the source tree —<br/>there is no CMS and no publish step
    Owner->>Build: merge (no content deployment is separate)

    Build->>Consumer: the module is imported and bundled
    Browser->>Consumer: GET /
    Consumer->>Consumer: render the new string
    Consumer-->>Browser: the page
```

**The rule the diagram encodes:** a consumer **imports**; it never re-types. Today
`VisionSection` (landing) and `AboutPage` each hold their **own copy** of the seven
goals, and `SOCIAL_LINKS` is exported twice under one name with two shapes (`INT-025`).
The diagram shows the intended shape — one record, many consumers.

## 11. Diagrams — Postgres ERD

**This feature owns no table, and must not.** The catalogue is **content, not user
data** (`DEC-006`, rule `D2`). The API holds a **read-only copy** for validation; the
source of truth stays in this repository.

```mermaid
erDiagram
    FEAT_10_CATALOGUE {
        text program_slug "read-only copy in the API"
        text lesson_id "read-only copy in the API"
        text product_id "read-only copy in the API"
    }
    lesson_progress {
        uuid user_id PK,FK
        text lesson_id PK "soft reference"
    }
    order_items {
        text order_id PK,FK
        text product_id PK "soft reference"
    }
    FEAT_10_CATALOGUE }o..|| lesson_progress : "referenced by (no FK)"
    FEAT_10_CATALOGUE }o..|| order_items : "referenced by (no FK)"
```

**A soft reference is the price of keeping the catalogue in the frontend repository**
(`D3`). The API validates every value it is given against its read-only copy at write
time, so a stale slug surfaces as a typed `notFound` rather than a broken row.
Full schema: `../../phase-3/DATABASE-DESIGN.md` §2, §9.

## Cross-feature links

| Direction | What |
|---|---|
| **Supplies every other unit** | The official strings and the feature catalogues |
| Pairs with `FEAT-09` | The same "one source, no literals" discipline, applied to visual tokens |
| Shares an address with `FEAT-07` and `FEAT-08` | The academy's contact address — contradictory today (`INT-028`) |
| Will be split by `FEAT-11` | The **records** (users, orders, progress, enquiries) move to a database; the **catalogue** stays in the repository (`DEC-006`) |
| Owns no table | confirmed in `plans/phase-3/DATABASE-DESIGN.md` §4 |
