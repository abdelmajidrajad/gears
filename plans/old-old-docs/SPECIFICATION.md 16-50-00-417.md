# SPEC-08 — FEAT-08 Institutional & legal content

**Purpose.** Publish the academy's story, its legal notice, and its leadership.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-058`…`061` · **Stories:** `US-P1-028`…`030`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.3–§3.5 · `plans/phase-1/REQUIREMENTS.md` §9
**No implemented code changes.**

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/about-us` | Public, both personas, identical | server shell → client | `metadata.description` = `ACADEMY_VISION` |
| `/privacy-policy` | Public | server shell → client | `metadata` + `robots: index/follow` |
| `/supervisor` | Public | server shell → client | static `metadata` |

No state beyond the privacy page's active section. No forms, no network calls.

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `AcademyIdentity` | `src/lib/academy.ts` | `ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION`, `SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY` — **the single source of truth** |
| `AcademySocialChannel` | `src/lib/academySocial.ts` | the channel URLs — **the single source of truth** |
| `PrivacyPolicy` | `src/features/privacy/data/privacyPolicy.ts` | 340 lines — 9 sections, each with an id, plus `PRIVACY_CONTACT_EMAIL` |
| `PolicySection` | same | the closed shape the table of contents and the body both read, so they cannot drift apart |

**The seven official goals** live in `features/about/pages/AboutPage.tsx` **and** in
`features/landing/components/VisionSection.tsx` — two copies of one statement → `INT-025`.

## 3. Server contracts

**None.** All three pages are static. No table in `plans/phase-3/DATABASE-DESIGN.md`
backs this unit.

## 4. Session & access

**None.** The pages do not read the session.

## 5. Integration contracts

**None.** The supervisor page renders local images from `src/public/supervisor/*.png`.

## 6. State model

| State | Where | Shape |
|---|---|---|
| Active policy section | `privacy/hooks/useActiveSection` | which section is in view, tracked as the reader scrolls. The TOC and the body read the same section list |

**No other state.** These are the simplest surfaces in the product.

## 7. Content & copy sources

| What | Source | Provenance |
|---|---|---|
| The academy's name, identity, tagline, mission, vision | `src/lib/academy.ts` | the 33-page profile PDF — verbatim |
| The general supervisor's name, dates and summary | `src/lib/academy.ts` (`SUPERVISOR_*`) | the PDF, p.33 |
| The seven official goals | `features/about/pages/AboutPage.tsx` | the PDF, p.4 — **duplicated** in `landing/components/VisionSection.tsx` |
| The privacy policy | `privacy/data/privacyPolicy.ts` | 340 lines of legal copy |
| The footer links (`/about-us`, `/contact-us`, `/privacy-policy`) | `landing/data/footer.ts` | — |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **Two contact e-mail addresses** | The privacy policy publishes `privacy@gheras.academy`; the contact page publishes `info@gheras-3elm.com` — two addresses for one organisation | `INT-028` |
| The privacy policy describes a data model that does not exist yet | It says the session and the progress are stored; today they are browser-local. Once the backend lands, the policy must be re-verified against the real stores (`users`, `sessions`, `lesson_progress`, `orders`, `enquiries`) | `REQ-082`, `INT-011` |
| `AboutPage.tsx` is a **596-line single file** and imports `landing/components/Dock` | A cross-feature import for a landing component | `INT-023` |
| The privacy page's CSS lives in `privacy/privacy.css` | Feature-local styling outside the token layer | `INT-012` |
| The seven goals are written twice | Two copies of one official statement — the content-governance rule says there must be one | `INT-025` |
| The privacy policy has no "last updated" date | A legal notice without a version date | `INT-012` |

## 9. Diagrams — UML class diagram

These pages are **static content**. The class diagram is small because there is very
little behaviour — the risk is *drift*, not complexity.

```mermaid
classDiagram
    class AboutPage {
        +AcademyIdentity identity
        +Goal[] goals
        +string story
        +render() JSX
    }

    class PrivacyPolicyPage {
        +PrivacyPolicy policy
        +string activeSectionId
        +render() JSX
    }

    class PolicyToc {
        +PolicySection[] sections
        +string activeSectionId
        +onSelect(sectionId) void
    }

    class SupervisorPage {
        +AcademyIdentity identity
        +string portrait
        +render() JSX
    }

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

    class PrivacyPolicy {
        +string title
        +string contactEmail
        +PolicySection[] sections
        +string lastUpdated
    }

    class PolicySection {
        +string id
        +string title
        +string body
    }

    class Goal {
        +number number
        +string title
        +string body
    }

    class UseActiveSection {
        +string activeId
        +observe() void
    }

    AboutPage ..> AcademyIdentity : reads
    AboutPage ..> Goal : reads
    SupervisorPage ..> AcademyIdentity : reads
    PrivacyPolicyPage ..> PrivacyPolicy : reads
    PrivacyPolicyPage --> PolicyToc
    PrivacyPolicyPage --> UseActiveSection
    PolicyToc --> PolicySection
    PrivacyPolicy --> PolicySection
    AcademySocialChannel ..> AboutPage : "footer links"
```

## 10. Diagrams — sequence diagram

One flow, and it is the same for all three pages: **read the single source, render**.

```mermaid
sequenceDiagram
    actor Visitor
    participant Page as PrivacyPolicyPage
    participant Toc as PolicyToc
    participant Spy as useActiveSection
    participant Source as src/lib/academy.ts + privacy/data/privacyPolicy.ts
    participant Browser

    Visitor->>Browser: GET /privacy-policy
    Browser->>Page: render
    Page->>Source: read PRIVACY_POLICY (sections + contactEmail)
    Source-->>Page: 9 sections
    Page->>Toc: render the table of contents
    Page-->>Visitor: the policy

    Visitor->>Toc: click "الاستخدام"
    Toc->>Page: onSelect(sectionId) → scroll (scroll-margin-top: 5rem)
    Spy->>Spy: observe the scroll position
    Spy->>Toc: set activeSectionId
    Toc-->>Visitor: the entry is marked current
```

**The drift risk is visible here.** `AboutPage` and `VisionSection` each hold their **own**
copy of the seven goals, and the footer and the contact page each hold their **own**
export of `SOCIAL_LINKS`. The diagram shows the intended shape — **one** `Goal[]` and
**one** `AcademySocialChannel[]` — and the current code does not match it (`INT-025`).

## 11. Diagrams — Postgres ERD

**This feature owns no table.** It reads the content pipeline, and the privacy policy it
publishes describes the stores owned by FEAT-03, FEAT-04, FEAT-06 and FEAT-07 — which is
why it must be re-verified when the backend lands.

```mermaid
erDiagram
    users {
        uuid id PK
        citext email UK
        text firstname
        text lastname
        text phone
        timestamptz deleted_at
    }
    sessions {
        text id PK
        uuid user_id FK
        timestamptz expires_at
    }
    lesson_progress {
        uuid user_id PK,FK
        text lesson_id PK
        int position_sec
        boolean watched
    }
    orders {
        text id PK
        uuid user_id FK
        numeric total
        order_status status
    }
    enquiries {
        uuid id PK
        citext email
        text full_name
        timestamptz created_at
    }
    users ||--o{ lesson_progress : "records"
    users ||--o{ orders : "placed"

    FEAT_08_VIEW {
        text policy_section_id "read-only"
    }
    FEAT_08_VIEW }o..|| users : "describes (no FK)"
```

**The privacy policy is the only document in the product that describes these tables to
the outside world.** Once the backend exists, `GET /api/account/export` and
`DELETE /api/account` (`REQ-082`) must match what the policy says, and the policy must
be re-verified against the real stores.
Full schema: `../../phase-3/DATABASE-DESIGN.md` §2, §9.

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-10` | Every official statement (`src/lib/academy.ts`, `src/lib/academySocial.ts`) |
| Must agree with `FEAT-01` | The seven goals (`REQ-058` ↔ `REQ-003`) and the identity strings (`REQ-061`) |
| Shares an address with `FEAT-07` | The academy's contact e-mail — currently contradictory (`INT-028`) |
| Consumes `FEAT-09` | Tokens and both theme axes |
| Will be affected by `FEAT-11` | The privacy policy must describe the real stores once the backend exists |
| Owns no table | confirmed in `plans/phase-3/DATABASE-DESIGN.md` §4 |
