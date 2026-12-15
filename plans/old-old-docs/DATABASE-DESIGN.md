# Database Design — the data layer

**Phase:** 3 (Specification) · **Output of** `plans/phase-3/TECHNICAL-SPEC.md` §3.5
**Derived from:** `plans/phase-1/REQUIREMENTS.md` (the requirement), its
`SPEC-<unit>.md` (the specification) and its `USER-STORIES.md` (the story)
**Applies to:** the backend that does not exist yet. **No implemented code changes.**

> Every table and every column below exists because a **requirement** asked for a
> behaviour and a **story** made that behaviour observable. Nothing here is invented for
> symmetry, and nothing here anticipates a requirement nobody wrote.

---

## 1. The rules

| # | Rule | Where it comes from |
|---|---|---|
| D1 | **Five tables, no more** | Every `Planned (BE)` requirement maps onto exactly one of them |
| D2 | **Content is not data** — the catalogue stays in the repository | `DEC-006`; `REQ-020` keeps it undecided for the catalogue, but the *store* is decided |
| D3 | **Soft references** to in-repo content are strings, validated at write time | The referenced record is in the bundle, not the database |
| D4 | **PII is isolated** to `users`, `orders` and `enquiries` | `REQ-082` (export and delete) can only be honoured if the PII surface is known |
| D5 | **No credential is stored in the clear** | `REQ-071`; Phase 1 §11.5 `S3` |
| D6 | **The session is server-side**; the browser holds an opaque cookie only | `REQ-070` |
| D7 | **Every table has an owning feature** and a requirement list | Traceability rule, Phase 1 §12 |
| D8 | **Progress is upserted**, never appended | `REQ-076` — a position is a value, not a history |
| D9 | **Order status is an enum** with a timestamp per transition | `REQ-087` |
| D10 | **Nothing is erased silently** — deletion anonymises | `REQ-082` |

---

## 2. Entity relationships

```
                        ┌───────────────┐
                        │    users      │  id, email(unique), password_hash,
                        │  (FEAT-04)    │  firstname, lastname, phone, telegram_name,
                        └───────┬───────┘  role, profile fields, created_at, deleted_at
                                │ 1
                ┌───────────────┼────────────────┬──────────────────┐
                │ N             │ N              │ N                │ N
        ┌───────▼──────┐ ┌─────▼──────────────┐ ┌──────▼───────┐ ┌──────▼───────┐
        │  sessions    │ │  lesson_progress   │ │   orders     │ │  enquiries   │
        │  (FEAT-04)   │ │     (FEAT-03)      │ │  (FEAT-06)   │ │  (FEAT-07)   │
        │ id, user_id  │ │ user_id            │ │ id, user_id?  │ │ id, full_name│
        │ expires_at   │ │ lesson_id          │ │ client_name  │ │ email        │
        └──────────────┘ │ position, duration │ │ phone, city  │ │ subject      │
                         │ watched            │ │ address, note│ │ message      │
                         └────────────────────┘ │ total, status│ │ created_at   │
                                                │ placed_at    │ │ delivered_at │
                                                └──────┬───────┘ │ acked_at     │
                                                       │ 1     └──────────────┘
                                               ┌───────▼────────┐
                                               │  order_items   │
                                               │ order_id,      │
                                               │ product_id,    │
                                               │ title, price,  │
                                               │ qty            │
                                               └────────────────┘
```

**Five tables.** `users` is the only one with dependents. `orders` is deliberately
*nullable* on `user_id` — a guest may order without an account (the shop is public today,
`REQ-047`), and an order placed as a guest is claimed by the account when one is
created. **There is no `enrollments` table** — `DEC-008` removed the entitlement
concept, so nothing records a person's right to a lesson.

---

## 3. The tables

### 3.1 `users` — owned by FEAT-04 Authentication

| Column | Type | Null | Default | Rule / why |
|---|---|---|---|---|
| `id` | `uuid` PK | no | `gen_random_uuid()` | The identifier the session and the progress rows point at (`UserCore.id` today) |
| `email` | `citext` | no | — | **Unique.** `REQ-023` (duplicate e-mail refused) needs the constraint, not an application check. The `citext` case-insensitivity is deliberate — `emailExists()` today is exact-match only |
| `password_hash` | `text` | no | — | argon2id or bcrypt, per `REQ-071`. **There is no `password` column** — the current `mock.users.v1` shape is not migrated (D5) |
| `firstname` | `text` | no | — | `UserCore.firstname` |
| `lastname` | `text` | no | — | `UserCore.lastname` |
| `username` | `text` | yes | — | `UserCore.username` — derived today from the name plus a suffix |
| `phone` | `text` | no | — | `UserCore.phone` — validated per dial code at write time (`REQ-024`) |
| `telegram_name` | `text` | yes | — | `UserCore.telegramName` — optional at registration |
| `role` | `enum('student','faculty','staff')` | no | `'student'` | The seeded roles (`auth/data/mockData.ts:4`) become the **enforcement hook** for the operator surface (`REQ-087`) |
| `date_of_birth` | `date` | yes | — | `UserProfile.dateOfBirth` |
| `gender` | `text` | yes | — | `UserProfile.gender` |
| `nationality` | `text` | yes | — | `UserProfile.nationality` |
| `residence` | `text` | yes | — | `UserProfile.residence` |
| `education` | `text` | yes | — | `UserProfile.education` |
| `participated` | `boolean` | yes | — | `UserProfile.participated` |
| `participated_details` | `text` | yes | — | `UserProfile.participatedDetails` |
| `how_knew` | `text` | yes | — | `UserProfile.howKnew` |
| `how_knew_other` | `text` | yes | — | `UserProfile.howKnewOther` |
| `created_at` | `timestamptz` | no | `now()` | `User.registrationDate` |
| `last_sign_in_at` | `timestamptz` | yes | — | `User.lastSignIn` |
| `deleted_at` | `timestamptz` | yes | — | **Soft delete** (D10). `REQ-082` anonymises: on delete, the PII columns are overwritten and `deleted_at` is set — the row stays so `orders` and `lesson_progress` keep a valid reference |

**Indexes.** `UNIQUE (email)` · `idx_users_deleted_at` (partial, where `deleted_at IS NULL`).

**Written by** `REQ-021` (registration), `REQ-030`/`REQ-070` (session), `REQ-042`
(profile binding and edits). **Read by** `REQ-031` (the session contract),
`REQ-082` (export and delete).

### 3.2 `sessions` — owned by FEAT-04 Authentication

| Column | Type | Null | Default | Rule / why |
|---|---|---|---|---|
| `id` | `text` PK | no | — | A **256-bit opaque token**, stored hashed. The browser receives the raw value in an `httpOnly` cookie and never sees the stored form |
| `user_id` | `uuid` FK → `users.id` | no | — | `ON DELETE CASCADE` |
| `created_at` | `timestamptz` | no | `now()` | |
| `expires_at` | `timestamptz` | no | — | **Required** — `REQ-070` and the missing expiry (`INT-005`). A fixed lifetime with sliding renewal |
| `last_seen_at` | `timestamptz` | yes | — | for the sliding renewal |
| `ip` | `inet` | yes | — | PII; used for the per-IP rate limit (`REQ-073`) |

**Indexes.** `idx_sessions_user_id` · `idx_sessions_expires_at` (for the sweeper).

**Written by** `REQ-030` (sign-in creates), `REQ-032` (sign-out destroys). **Read by**
`REQ-031` (the session contract), `REQ-070` (the cookie),
reads the principal), `REQ-073` (rate limiting).

### 3.3 `lesson_progress` — owned by FEAT-03 Learning

| Column | Type | Null | Default | Rule / why |
|---|---|---|---|---|
| `user_id` | `uuid` FK → `users.id` | no | — | PK part 1 |
| `lesson_id` | `text` | no | — | PK part 2. A soft reference (D3) to `lessons.ts` |
| `position_sec` | `integer` | no | `0` | The watch offset — `useLessonProgress`'s `currentTime` |
| `duration_sec` | `integer` | yes | — | The duration the player reported — `watched` is derived from it |
| `watched` | `boolean` | no | `false` | "completed" — the flag the profile's completed list is missing today |
| `updated_at` | `timestamptz` | no | `now()` | On conflict, update `position_sec`, `duration_sec`, `watched`, `updated_at` — **upsert, never append** (D8) |

**Written by** `REQ-016` (the browser-scoped version, today), `REQ-076` (the
account-scoped version). **Read by** `REQ-076` (restore on any device), `REQ-035`
(the dashboard's current course), `REQ-036` (the started and completed lists).

### 3.4 `orders` — owned by FEAT-06 E-shop

| Column | Type | Null | Default | Rule / why |
|---|---|---|---|---|
| `id` | `text` PK | no | — | `GH-xxxxxx` — the academy's own format (`GH-102341` in `mockOrders.ts`), not a uuid: the buyer quotes it to the academy |
| `user_id` | `uuid` FK → `users.id` | **yes** | — | **Nullable** — a guest may order with no account (`REQ-047`). Set when the account is created |
| `client_name` | `text` | no | — | `Order.clientName` |
| `phone` | `text` | no | — | `Order.phone` — the academy's only reachable handle for a guest buyer |
| `telegram_username` | `text` | yes | — | `Order.telegramUsername?` |
| `city` | `text` | no | — | `Order.city` |
| `address` | `text` | no | — | the delivery address, collected at checkout |
| `notes` | `text` | yes | — | the delivery notes |
| `subtotal` | `numeric(10,2)` | no | — | the sum of the item rows |
| `shipping_fee` | `numeric(10,2)` | no | — | `SHIPPING_FEE = 5` or `0` above `FREE_SHIPPING_THRESHOLD = 50` (`REQ-050`) — **computed server-side**, never accepted from the client |
| `total` | `numeric(10,2)` | no | — | `subtotal + shipping_fee` — a **generated** column, so it cannot disagree with its parts |
| `currency` | `char(3)` | no | `'SAR'` | `Intl.NumberFormat` renders from this |
| `status` | `enum('pending','processing','shipped','delivered')` | no | `'pending'` | `OrderStatus` — D9 |
| `status_at` | `timestamptz` | no | `now()` | The timestamp of the current status |
| `payment_ref` | `text` | yes | — | The provider's reference, once `REQ-078` lands. **Null while payment is out of scope** (`INT-004`) |
| `placed_at` | `timestamptz` | no | `now()` | `Order.date` |

**Indexes.** `idx_orders_user_id` (partial, where `user_id IS NOT NULL`) · `idx_orders_status`
(for the operator's list) · `idx_orders_placed_at`.

**Written by** `REQ-047` (the delivery details), `REQ-048` (the confirmation),
`REQ-075` (the persistence), `REQ-078` (the payment capture). **Read by** `REQ-049`
(the order history and the tracking view), `REQ-050` (the shipping rule), `REQ-039` (the
dashboard's orders tab), `REQ-087` (the operator advances the status).

### 3.5 `order_items` — owned by FEAT-06 E-shop

| Column | Type | Null | Default | Rule / why |
|---|---|---|---|---|
| `order_id` | `text` FK → `orders.id` | no | — | PK part 1, `ON DELETE CASCADE` |
| `product_id` | `text` | no | — | PK part 2. A soft reference (D3) to `eshop/data/products.ts` |
| `title` | `text` | no | — | `CartItem.titleAr` — **copied**, so the order still reads correctly if the catalogue changes |
| `title_en` | `text` | yes | — | `CartItem.titleEn` |
| `price` | `numeric(10,2)` | no | — | `CartItem.price` — the price **at the time of the order**, not today's |
| `qty` | `integer` | no | — | `CartItem.qty`, `> 0` — the cart never reaches 0 |

**The cart itself is not a table.** It is a live, unsigned-in collection that merges into
the account at sign-in (`REQ-081`) and becomes `order_items` only when an order is
placed. Modelling the cart as a table would add a second source of truth for the same
rows.

### 3.6 `enquiries` — owned by FEAT-07 Contact

| Column | Type | Null | Default | Rule / why |
|---|---|---|---|---|
| `id` | `uuid` PK | no | `gen_random_uuid()` | |
| `full_name` | `text` | no | — | `Enquiry.fullName` — 2–100 chars, validated by the same zod schema the form uses |
| `email` | `citext` | no | — | `Enquiry.email` — where the acknowledgement goes |
| `phone` | `text` | yes | — | `Enquiry.phone?` |
| `subject` | `text` | no | — | one of `INQUIRY_TYPES` |
| `message` | `text` | no | — | `Enquiry.message`, 10–2000 chars |
| `created_at` | `timestamptz` | no | `now()` | |
| `delivered_at` | `timestamptz` | yes | — | set when the provider accepted it (`REQ-077`) |
| `acked_at` | `timestamptz` | yes | — | set when the acknowledgement was sent |

**No `user_id`** — an enquiry may be anonymous, and linking it would make the table's
PII surface depend on whether the visitor happens to be signed in.

**Indexes.** `idx_enquiries_created_at` · `idx_enquiries_acked_at` (partial, where
`acked_at IS NULL`).

**Written by** `REQ-054` (the validation), `REQ-057`/`REQ-077` (the delivery and the
acknowledgement). **Read by** `US-O-001`'s sibling — the operator's inbox, scoped by
`INT-029`.

---

## 4. The per-requirement data-ownership map

**Every requirement that stores or reads data, with the table that backs it and the
story that proves it.** A requirement with no row here stores nothing.

| REQ | Story | Reads | Writes | Table |
|---|---|---|---|---|
| REQ-021 registration | US-P1-013 | — | `users` | `users` |
| REQ-023 duplicate e-mail | US-P1-015 | `users` | — | `users` (unique constraint) |
| REQ-030 session persistence | US-P2-003 | `sessions` | `sessions` | `sessions` |
| REQ-031 session contract | US-P2-004 | `sessions` | — | `sessions` |
| REQ-032 sign out | US-P2-015 | `sessions` | `sessions` | `sessions` |
| REQ-042 profile bound to the session | US-P2-017, US-P2-018 | `users` | `users` | `users` |
| REQ-070 httpOnly cookie session | US-X-015 | `sessions` | `sessions` | `sessions` |
| REQ-071 password hashing | US-X-018 | — | `users` | `users` (`password_hash`) |
| REQ-072 OTP delivery | US-P1-019 | — | (the code is **not** stored — it is signed and single-use) | — |
| REQ-073 rate limiting | US-X-016 | `sessions` | `sessions.ip` | `sessions` (+ the provider's edge limit) |
| REQ-075 order persistence | US-P2-019 | `orders`, `order_items` | `orders`, `order_items` | `orders` |
| REQ-076 account-scoped progress | US-P2-016 | `lesson_progress` | `lesson_progress` | `lesson_progress` |
| REQ-077 enquiry delivery | US-P1-033 | `enquiries` | `enquiries` | `enquiries` |
| REQ-078 payment capture | US-P1-032 | `orders` | `orders.payment_ref` | `orders` |
| REQ-081 cart merge on sign-in | US-X-014 | `orders` | `orders`, `order_items` | `orders` |
| REQ-082 account export and deletion | US-P2-020 | `users`, `orders`, `enquiries`, `lesson_progress` | `users` (anonymise) | all four |

**The four requirements that store nothing, and why:**

| REQ | Why there is no table |
|---|---|
| REQ-014, REQ-015, REQ-017, REQ-018, REQ-019, REQ-020 | Content and presentation — the catalogue is in the repository (D2) |
| REQ-033 accessibility | Behaviour, not data |
| REQ-055 honeypot | A bot check, not a record |
| REQ-072 OTP | The code is **signed, single-use and expires** — storing it would create a second secret store |
| REQ-084 server-side authorisation | The **decision** is derived from the rows above; it stores nothing of its own. `DEC-008` removed the one case that needed its own table |

---

## 5. The migration off `localStorage`

The browser is the current de-facto database. **No `localStorage` key is versioned**,
so no migration can be trusted — the migration is best-effort, idempotent and silent.

| Today | Key | Becomes | When |
|---|---|---|---|
| Accounts | `mock.users.v1` | `users` | On the next successful sign-in. The plaintext password is **re-hashed and discarded** — it is never migrated (D5) |
| Session | `mock.session.v1` | `sessions` | On the next sign-in. A stale session is simply re-issued |
| Progress | `gheras:watch:<lessonId>` | `lesson_progress` | On sign-in, upserted per lesson |
| Wishlist / started courses | `mock.profile.v1` | — | **Not migrated.** `DEC-008` removed the enrolment concept, so there is no table for it. The learner's *courses* are derived from `lesson_progress` |
| Cart | `gheras_cart` | — | **Not migrated.** It is not a table; it merges into the account at sign-in (`REQ-081`) |
| Wishlist (products) | `gheras_wishlist` | — | **Not migrated** — same reason |
| Theme / gender mode | `gheras_theme`, `gheras_gender` | — | **Stays in `localStorage`** — a device preference, not data |
| Thumbnail cache | `gheras:thumbs:v1` | — | **Stays in the Cache API** — a derived artefact |
| Completed courses | (mock data in `mockProfile.ts`) | `lesson_progress.watched` | **Derived**, not migrated — the mock list was never real |

**Failure behaviour.** If the browser data cannot be read, the visitor simply starts
clean: a new account, no progress. **No error is surfaced** — a failed migration is not
the visitor's problem. Recorded against `INT-008`.

---

## 6. Security, retention and deletion

| Rule | Where |
|---|---|
| Passwords are argon2id/bcrypt hashes with a per-user salt; the pepper lives in the environment, never the repository | `users.password_hash` · `REQ-080` |
| The session token is stored **hashed**; the raw value exists only in the `httpOnly` cookie | `sessions.id` · `REQ-070` |
| The e-mail is never written to a log line | `users.email`, `enquiries.email` · `REQ-080` |
| PII is confined to `users`, `orders` and `enquiries` | D4 |
| Account deletion **anonymises** rather than erasing: `firstname`/`lastname`/`email`/`phone`/`telegram_name` are overwritten, `deleted_at` is set, and the row is retained so `orders` and `lesson_progress` keep a valid reference | `REQ-082` |
| Export returns exactly the PII of the requesting principal and nothing else | `REQ-082` |
| Sessions expire, and expired rows are swept daily | `sessions.expires_at` · `REQ-070` |
| Enquiries are retained for the academy's own retention window — **not yet decided** | `INT-011`, `INT-018` |
| Backups are scheduled and a restore is tested | `REQ-085` |

---

## 7. What this design does not decide

| Decision | Why not | Owner |
|---|---|---|
| The database host, the e-mail provider and the payment provider | The engine is decided (PostgreSQL, `DEC-007`); the **host** and the other providers are not | `INT-005`, `INT-004` |
| The e-mail provider | The table records `delivered_at`; the provider is not the schema's business | `INT-005` |
| The payment provider, and whether payment exists at all | `orders.payment_ref` is nullable and stays null if `REQ-078` is dropped | `INT-004` |
| Whether the catalogue ever moves into the database | `DEC-006` keeps it in the repository; `INT-020` keeps the *content* question open | `INT-020` |
| The retention windows for enquiries and sessions | A policy decision | `INT-011`, `INT-018` |
| The operator's queries and pagination | The surface is not scoped | `INT-029` |
| Whether there is any access rule | **Settled — there is none** (`DEC-008`). No table records a person's right to a lesson, and none is needed | — |

Each is carried in `plans/intake/INTAKE-LOG.md` with the `INT-xxx` that blocks it.

---

## 8. Verification

| Check | How | Status today |
|---|---|---|
| Every `Planned (BE)` requirement appears in §4 | one row per requirement | ✅ 16 of 16 |
| Every table is named by at least one requirement | §3 | ✅ 5 of 5 |
| Every table has an owning feature | §2, §3 | ✅ 5 of 5 |
| No requirement stores data that no table backs | §4 | ✅ |
| No column exists that no requirement needs | §3 | ✅ |
| The schema round-trips the persona-2 promise — "what do I own?" | `users` + `lesson_progress` + `orders` | 🔴 **Blocked** on `INT-006` (the profile binding) — the entitlement half of the promise was **removed by decision** (`DEC-008`) |
| The migration loses no browser data it can keep | §5 | 🟡 **Specified, not tested** — no migration exists |
| The schema is implementable as JPA entities | §9 | ✅ 6 entities, 4 relations, 2 soft references |

---

## 9. The JPA mapping (Spring Boot)

**The API is a separate application** (`DEC-007`, `DEC-010`): Java 21 · Spring Boot 3.x ·
Spring Data JPA · PostgreSQL · Flyway. This section is the entity mapping it implements.

### 9.1 Entities and relations

```
User ──1:N──► Session          @OneToMany  (cascade = ALL, orphanRemoval = true)
User ──1:N──► LessonProgress   @OneToMany  (cascade = ALL, orphanRemoval = true)
User ──1:N──► Order            @OneToMany  (user_id is NULLABLE — a guest may order)
Order ──1:N──► OrderItem       @OneToMany  (cascade = ALL, orphanRemoval = true)
```

| Entity | Table | `@Id` | Relations | Notes |
|---|---|---|---|---|
| `User` | `users` | `UUID id` | — | `email` is `@Column(unique = true)` on a `citext` column; `passwordHash` is never serialised — `@JsonIgnore` |
| `Session` | `sessions` | `String id` (the hashed token) | `@ManyToOne User` | `expiresAt` is indexed; a daily sweep deletes the expired rows |
| `LessonProgress` | `lesson_progress` | `@EmbeddedId (userId, lessonId)` | `@ManyToOne User` | `lessonId` is a **soft reference** |
| `Order` | `orders` | `String id` (`GH-xxxxxx`) | `@ManyToOne User` (nullable) | `total` is a **generated** column so it cannot disagree with its parts |
| `OrderItem` | `order_items` | `@EmbeddedId (orderId, productId)` | `@ManyToOne Order` | `productId` is a **soft reference**; `title` and `price` are **copies** |
| `Enquiry` | `enquiries` | `UUID id` | — | **no** relation to `User` — an enquiry may be anonymous |

### 9.2 The soft references — why, and how they are kept honest

`lesson_id` and `product_id` point at records that live in the **frontend** repository
(`programs/data/lessons.ts`, `eshop/data/products.ts`), not in this database. They are
therefore plain strings, validated **at write time** against the catalogue the API holds a
read-only copy of, and they are **not** foreign keys.

| Risk | Mitigation |
|---|---|
| A lesson or product that no longer exists | the API validates on write and returns a typed `notFound` |
| The catalogue drifting from the API's copy | the API's catalogue is refreshed from the frontend repository's published catalogue; a mismatch is a deployment-ordering concern, recorded against `INT-020` |
| A product renamed | `order_items` carries a **copy** of the title and price, so a historical order still reads correctly |

### 9.3 The schema migration

Flyway owns the schema. The migration order is the dependency order:

| Version | Change | From |
|---|---|---|
| `V1` | `users` | `mock.users.v1` |
| `V2` | `sessions` | `mock.session.v1` |
| `V3` | `lesson_progress` | `gheras:watch:<lessonId>` |
| `V4` | `orders` + `order_items` | the `localStorage` cart, at order time |
| `V5` | `enquiries` | — (nothing to migrate; the old path never stored them) |

### 9.4 The session, across two applications

| Property | Value | Decision |
|---|---|---|
| Where the session lives | `gears-academy-api` (`sessions` table) | `DEC-007` |
| How it reaches the browser | `Set-Cookie: session=<opaque>; HttpOnly; Secure; SameSite=Lax; Path=/` | `DEC-009` |
| How it reaches the API | every call carries it — `credentials: 'include'` on the frontend's `fetch` | `DEC-009` |
| Why `Lax` is enough | the web app (`app.gheras.academy`) and the API (`api.gheras.academy`) share one **registrable domain**, so the cookie is same-site | `DEC-009` |
| If the domains ever diverge | the cookie must become `SameSite=None; Secure` — and CSRF defence becomes mandatory | `DEC-009` |
| CSRF | double-submit token, issued by the API and echoed in a header | `REQ-083` |
| CORS | the API allows **only** `https://app.gheras.academy`, with credentials | `REQ-079` |
| What the frontend keeps | the **shape** of `useAuthState()` / `useCurrentUser()` — never the token | `US-P2-004` |

---

## 10. Diagrams

### 10.1 The whole schema — Postgres ERD

The canonical ERD for the whole backend. **Five tables, three real foreign keys, two
soft references, one nullable relation, one generated column.**

```mermaid
erDiagram
    users {
        uuid id PK
        citext email UK "the only login method"
        text password_hash "argon2id or bcrypt — never plaintext"
        text firstname
        text lastname
        text phone
        text telegram_name
        user_role role "student | faculty | staff"
        text date_of_birth
        text gender
        text nationality
        text residence
        text education
        boolean participated
        text participated_details
        text how_knew
        text how_knew_other
        timestamptz created_at
        timestamptz last_sign_in_at
        timestamptz deleted_at "soft delete + anonymisation"
    }
    sessions {
        text id PK "hash of the opaque token"
        uuid user_id FK
        timestamptz created_at
        timestamptz expires_at
        timestamptz last_seen_at
        inet ip "for the per-IP rate limit"
    }
    lesson_progress {
        uuid user_id PK,FK
        text lesson_id PK "SOFT REFERENCE"
        int position_sec
        int duration_sec
        boolean watched
        timestamptz updated_at
    }
    orders {
        text id PK "GH-xxxxxx — the academy's own format"
        uuid user_id FK "NULLABLE — a guest may order"
        text client_name
        text phone
        text telegram_username
        text city
        text address
        text notes
        numeric subtotal
        numeric shipping_fee
        numeric total "GENERATED — subtotal + shipping_fee"
        char currency "SAR"
        order_status status "pending | processing | shipped | delivered"
        timestamptz status_at
        text payment_ref "null while payment is out of scope"
        timestamptz placed_at
    }
    order_items {
        text order_id PK,FK
        text product_id PK "SOFT REFERENCE"
        text title "COPY — the title at the time of the order"
        text title_en "COPY"
        numeric price "COPY — the price at the time of the order"
        int qty
    }
    enquiries {
        uuid id PK
        text full_name
        citext email "where the acknowledgement goes"
        text phone
        text subject
        text message
        timestamptz created_at
        timestamptz delivered_at "null until the provider accepts"
        timestamptz acked_at "null until the acknowledgement is sent"
    }

    users ||--o{ sessions : "holds"
    users ||--o{ lesson_progress : "records"
    users ||--o{ orders : "placed"
    orders ||--|{ order_items : "contains"
```

**Reading the ERD.**

| Marking | Meaning | Rule |
|---|---|---|
| **SOFT REFERENCE** | a string that points at a record in the **frontend** repository's catalogue | validated against the API's read-only catalogue copy at write time; never a foreign key (`D3`) |
| **NULLABLE** | `orders.user_id` — a guest may order with no account | the order is claimed by the account when one is created |
| **GENERATED** | `orders.total` | it cannot disagree with `subtotal + shipping_fee` |
| **COPY** | `order_items.title`, `order_items.price` | a historical order still reads correctly after the catalogue changes |
| **HASH** | `sessions.id` | the raw token exists only in the cookie; the store keeps the hash |

### 10.2 The JPA class diagram

```mermaid
classDiagram
    class User {
        +UUID id
        +String email
        +String passwordHash
        +String firstname
        +String lastname
        +UserRole role
        +Instant createdAt
        +Instant deletedAt
        +List~Session~ sessions
        +List~LessonProgress~ progress
        +List~Order~ orders
    }
    class Session {
        +String id
        +Instant expiresAt
        +Instant lastSeenAt
        +String ip
    }
    class LessonProgress {
        +UUID userId
        +String lessonId
        +Integer positionSec
        +Integer durationSec
        +Boolean watched
        +Instant updatedAt
    }
    class Order {
        +String id
        +BigDecimal subtotal
        +BigDecimal shippingFee
        +BigDecimal total
        +OrderStatus status
        +Instant statusAt
        +String paymentRef
        +Instant placedAt
        +List~OrderItem~ items
    }
    class OrderItem {
        +String orderId
        +String productId
        +String title
        +BigDecimal price
        +Integer qty
    }
    class Enquiry {
        +UUID id
        +String fullName
        +String email
        +String subject
        +String message
        +Instant createdAt
        +Instant deliveredAt
        +Instant ackedAt
    }

    User "1" --> "0..*" Session : has
    User "1" --> "0..*" LessonProgress : records
    User "0..1" --> "0..*" Order : places
    Order "1" *-- "1..*" OrderItem : contains
```

**The composite keys.** `LessonProgress` has a composite `@EmbeddedId` of
`(userId, lessonId)`; `OrderItem` has `(orderId, productId)`. `User` is the only `@Id` of
type `UUID`; `Order` is keyed by the academy's own `GH-xxxxxx` **String**, because the
buyer quotes it.

### 10.3 The migration sequence — `localStorage` → the tables

```mermaid
sequenceDiagram
    actor Student
    participant Web as the web app
    participant Api as gears-academy-api
    participant Db as PostgreSQL

    Student->>Web: sign in (first time after the launch)
    Web->>Web: read mock.users.v1, mock.session.v1, gheras:watch/*
    Web->>Api: POST /api/auth/register { email, name, phone }  "no password — it is re-hashed on first sign-in"
    Api->>Db: INSERT users (the password is hashed fresh)
    Api->>Db: INSERT sessions
    Web->>Api: PUT /api/progress/{lessonId}  (one per stored lesson)
    Api->>Db: upsert lesson_progress
    Web->>Web: clear mock.users.v1, mock.session.v1, gheras:watch/*

    Note over Web,Db: the cart and the product wishlist are NOT migrated —<br/>they merge into the account at sign-in (REQ-081).<br/>The theme and the gender mode stay in localStorage —<br/>they are device preferences, not data.
```

**Every step is idempotent and silent.** No `localStorage` key is versioned, so no
migration can be trusted — a visitor whose browser data cannot be read simply starts
clean. The failure is never surfaced (`INT-008`).

---

## 11. Related documents

- `plans/phase-3/TECHNICAL-SPEC.md` §3.5 — the section that specifies this output
- `plans/phase-1/REQUIREMENTS.md` §9 (FEAT-11) — the 18 backend requirements this schema answers
- `plans/phase-2/USER-STORIES.md` §2.2 — the 19 backend stories this schema proves
- `plans/phase-1/REQUIREMENTS.md` §2.3 — the as-built entity inventory this schema replaces
- `plans/intake/INTAKE-LOG.md` — the 29 open decisions, 8 of which this schema waits on
