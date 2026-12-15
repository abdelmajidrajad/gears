# SPEC-05 — FEAT-05 Student profile

**Purpose.** Show a student their learning state, their saved courses, their certificates
and their orders in one place — and, once the backend lands, show **their** record
rather than a sample.
**Layer:** `FE` (frontend, as built) + `BE` (session binding, account data) · **Requirements:** `REQ-034`…`042`, `REQ-082` · **Stories:** `US-P2-006`…`012`, `017`…`020`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.3–§3.5 · `plans/phase-3/DATABASE-DESIGN.md` §3.1–§3.4, §6 · `plans/phase-1/REQUIREMENTS.md` §9
**No implemented code changes.**

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/profile` | **Public today** (no session guard) | server → `<Suspense fallback={<ProfileSkeleton/>}>` → client | `?tab=`, `?variant=`, `?mockFail=1` |

**Planned change** (`REQ-042`): the page reads the session's own record. A signed-in
student sees their data; a guest is redirected to sign-in (or sees an explicit "sign in
to see your dashboard" state — the exact behaviour is `INT-006`).

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `ProfileData` | `src/features/profile/types/index.ts` | `student`, `currentCourse`, `enrolled[]`, `completed[]`, `wishlist[]` |
| `CurrentCourse` | same | `id, titleAr, instructorAr?, progressPct, attendancePct, nextMilestone, lastAccessedAt, resumeUrl, thumb?` |
| `EnrolledCourse` / `CompletedCourse` | same | `id, titleAr, instructorAr?, progressPct, resumeUrl, thumb?` / `+ completedAt` |
| `Certificate` | same | `previewUrl, downloadUrl, fileName` |
| `WishlistItem` | same | `id, titleAr, descriptionAr?, status ('open'\|'coming_soon'\|'fully_booked'), catalogUrl` |
| `FetchStatus` | same | `'loading' \| 'error' \| 'ready'` — one of the app's eight status vocabularies |

**Data source** (`profile/data/mockProfile.ts`): `fetchProfile(variant, fail)` — an async
function with a **400 ms** latency that can be told to fail, with six `MockVariant`s
(`full`, `no-current`, `empty-wishlist`, `empty-enrolled`, `missing-fields`, `no-cert`).
The wishlist override is persisted to `localStorage` `mock.profile.v1`; everything else
is a module constant.

**Formatting** (`profile/utils/`): `format.ts`, `initials.ts`, `relativeTime.ts` — the
last formats with `ar-EG-u-nu-latn`, i.e. **Western digits in an RTL layout**.

## 3. Server contracts

**None as built.** Planned — **on the Spring Boot API** (`gears-academy-api`, `DEC-007`):

| Contract | Purpose |
|---|---|
| `GET /api/profile` | the signed-in student's own dashboard record — the current course, the enrolled and completed lists, the wishlist, the certificates, the orders |
| `PATCH /api/profile` | persist a profile edit (`US-P2-018`) |
| `GET /api/account/export` | return exactly the principal's personal data (`REQ-082`) |
| `DELETE /api/account` | anonymise the principal and sign them out (`REQ-082`) |

## 4. Session & access

**As built:** the page does **not** read the session at all. `useCurrentUser()` exists in
the app but is not used here. The dashboard renders the same fixed student ("سارة
الفهد", `student@gheras.academy`) to a guest and to a signed-in student → `INT-006`.
The profile edit modal **does not persist** its edits.

**Planned** (`REQ-042`): the dashboard is bound to the session's principal, and the
profile edit persists. `REQ-082` adds the export and the anonymising delete — the delete
also **destroys the session** (`US-P2-015`).

## 5. Integration contracts

**None as built** — but the page mounts the **e-shop providers a second time**
(`ProfilePage.tsx:229-236`), so cart state can desync between `/shop` and `/profile`
→ `INT-008`.

## 6. State model

| State | Where | Shape |
|---|---|---|
| Data status | `useProfileData` | `loading → ready \| error`, with a `reloadKey` retry counter, a cancellation flag on unmount, and an **optimistic wishlist removal with rollback** on persistence failure |
| Active tab | `ProfilePage` | read from `?tab=`, written back with `router.replace` |
| Edit modal | `ProfileEditModal` | open/closed + a draft copy — **not persisted today** |

## 7. Content & copy sources

| What | Source |
|---|---|
| The whole copy surface, including `PAGE_META` | `src/features/profile/labels.ts` — one of only two centralised copy modules in the app |
| Names, dates, numbers | `profile/utils/{format,initials,relativeTime}.ts` |
| The academy's identity on the identity card | `src/lib/academy.ts` (via FEAT-10) |
| The certificate file | `public/profile/sample-certificate.pdf` |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| The dashboard is **not bound to the session** | The persona-2 promise — "what do I own?" — is answered in form only | `INT-006` / `REQ-042` |
| The profile edit modal does not persist | The academy's record of a student can never be corrected by the student | `REQ-042` / `US-P2-018` |
| Orders live in the e-shop's component state | The orders tab is empty after a reload | `INT-007` / `REQ-052` (FEAT-06) |
| The e-shop providers are mounted twice | Cart state can desync between `/shop` and `/profile` | `INT-008` |
| The **completed** list is fixed mock data, not derived from recorded progress | The dashboard can contradict what the player recorded | `INT-008` / `REQ-076` |
| No account export or deletion | The student cannot take or withdraw their data | `REQ-082` / `INT-011` |
| The demo switches (`?variant=`, `?mockFail=1`) are in a production route | Demo affordances exposed to visitors | `INT-029` |
| The orders panel duplicates the e-shop's order table | Two renderings of one list | `INT-025` |

## 9. Diagrams — UML class diagram

The dashboard is a **read model** over four tables owned by four other features. It owns
none of them.

```mermaid
classDiagram
    class ProfilePage {
        +ProfileTab tab
        +render() JSX
    }

    class TabNavigation {
        +ProfileTab[] tabs
        +ProfileTab active
        +onSelect(tab) void
    }

    class ProfilePanel {
        +ProfileData data
        +FetchStatus status
        +number reloadKey
        +onRetry() void
    }

    class ProfileData {
        +Student student
        +CurrentCourse currentCourse
        +EnrolledCourse[] enrolled
        +CompletedCourse[] completed
        +WishlistItem[] wishlist
    }

    class Student {
        +string name
        +string email
        +string joinedDate
    }

    class CurrentCourse {
        +string id
        +string titleAr
        +string instructorAr
        +number progressPct
        +number attendancePct
        +string nextMilestone
        +string resumeUrl
    }

    class EnrolledCourse {
        +string id
        +string titleAr
        +number progressPct
        +string resumeUrl
    }

    class CompletedCourse {
        +string id
        +string titleAr
        +string completedAt
    }

    class Certificate {
        +string previewUrl
        +string downloadUrl
        +string fileName
    }

    class WishlistItem {
        +string id
        +string titleAr
        +WishlistStatus status
        +string catalogUrl
    }

    class WishlistStatus {
        <<enumeration>>
        open
        coming_soon
        fully_booked
    }

    class FetchStatus {
        <<enumeration>>
        loading
        error
        ready
    }

    class ProfileApi {
        +get() ProfileData
        +patch(fields) Student
        +removeWishlistItem(id) void
        +exportAccount() Blob
        +deleteAccount() void
    }

    ProfilePage --> TabNavigation
    ProfilePage --> ProfilePanel
    ProfilePanel --> ProfileData
    ProfilePanel --> FetchStatus
    ProfileData --> Student
    ProfileData --> CurrentCourse
    ProfileData --> EnrolledCourse
    ProfileData --> CompletedCourse
    ProfileData --> WishlistItem
    WishlistItem --> WishlistStatus
    ProfileApi ..> ProfileData : "HTTP (the Spring Boot API)"
```

## 10. Diagrams — sequence diagram

Two flows: loading the dashboard, and the **optimistic** wishlist removal with its
rollback.

```mermaid
sequenceDiagram
    actor Student
    participant Page as ProfilePage
    participant Tabs as TabNavigation
    participant Panel as ProfilePanel
    participant Api as gears-academy-api

    Student->>Page: open /profile?tab=learning
    Page->>Tabs: read the active tab from the URL
    Tabs->>Panel: render the learning panel
    Panel->>Panel: status = loading → ProfileSkeleton
    Panel->>Api: GET /api/profile
    Api-->>Panel: ProfileData
    Panel->>Panel: status = ready
    Panel-->>Student: identity card, 4 stats, current course, lists

    Student->>Tabs: activate "الطلبات"
    Tabs->>Page: router.replace(?tab=orders)
    Note over Tabs,Page: the tab is the URL — deep-linkable
```

```mermaid
sequenceDiagram
    actor Student
    participant Panel as ProfilePanel
    participant Api as gears-academy-api
    participant State as local list state

    Student->>Panel: remove a wishlist item
    Panel->>State: drop the item (optimistic)
    Panel-->>Student: the item disappears at once
    Panel->>Api: DELETE /api/profile/wishlist/{id}
    alt persisted
        Api-->>Panel: 204
    else failed
        Api-->>Panel: 500 provider
        Panel->>State: restore the item (rollback)
        Panel-->>Student: "تعذّر الحفظ. تم استرجاع العنصر."
    end
```

## 11. Diagrams — Postgres ERD

This feature **owns no table** — it reads four, owned by FEAT-04, FEAT-03 and FEAT-06.
The **account export and delete** (`REQ-082`) act across all of them.

```mermaid
erDiagram
    users {
        uuid id PK
        citext email UK
        text firstname
        text lastname
        text phone
        timestamptz created_at
        timestamptz deleted_at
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
    users ||--o{ lesson_progress : "records"
    users ||--o{ orders : "placed"

    FEAT_05_VIEW {
        uuid user_id FK "read-only"
        text wishlist_item_id "read-only, from the profile store"
    }
    FEAT_05_VIEW }o..|| users : "reads (no FK)"
```

**The export and delete act here.** `GET /api/account/export` returns exactly the
principal's PII across `users`, `orders` and `enquiries`; `DELETE /api/account`
anonymises `users` (D10) and leaves the dependent rows intact.
Full schema: `../../phase-3/DATABASE-DESIGN.md` §2, §6, §9.

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-04` | The principal to bind to (`REQ-042`) |
| Reads from `FEAT-03` | The progress it displays (`US-P2-007`) |
| Reads from `FEAT-06` | The orders it lists (`REQ-039`) and the providers it mounts |
| Reads from `FEAT-10` | The academy identity strings on the identity card |
| Will consume `FEAT-11` | The profile endpoints, the export and delete path |
| Consumes `FEAT-09` | Tokens and both theme axes |
| Owns no table | it **reads four** and governs their lifecycle — `plans/phase-3/DATABASE-DESIGN.md` §3.1–§3.4, §6 |
