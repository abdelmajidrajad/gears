# SPEC-11 — FEAT-11 Platform, security & data (the backend)

**Purpose.** Give the frontend a server to trust: real sessions, real enforcement, real
records, and the security baseline the template demands.
**Layer:** `BE` (server — **none of it exists yet**) · **Requirements:** `REQ-079`, `080`, `083`…`087` · **Stories:** `US-X-017`, `019`, `US-O-001`…`004`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.1–§3.5 · `plans/phase-3/DATABASE-DESIGN.md` · `plans/phase-1/REQUIREMENTS.md` §9
**No implemented code changes.**

## 1. Entry points & access

**None today.** There is no `middleware.ts`, no `route.ts`, no server action and no
`error.tsx` anywhere in `src/app/`. The backend is a **separate Spring Boot
application** (`DEC-007`, `DEC-010`), so the server surface is specified on **that**
side:

| Contract | Purpose | Requirement | Access |
|---|---|---|---|
| The API's Spring Security filter chain | security headers, session resolution, CSRF | `REQ-079`, `REQ-083` | every request |
| every `@RestController` | validate → authorise → commit | `REQ-084` | per the owning unit |
| `POST /api/admin/orders/:id/status` | the operator advances a status | `REQ-087` | **staff only** |
| `@RestControllerAdvice` | the typed error bodies | `REQ-086` | — |
| the monitoring service | error capture and alerting | `REQ-086` | — |
| the backup schedule | scheduled backups + a tested restore | `REQ-085` | — |
| the environment | secrets, never committed | `REQ-080` | — |

**This application still owns two things on the web side:** the `error.tsx` /
`global-error.tsx` boundaries for its own static and client rendering, and the
**typed API client** (`src/lib/api/client.ts`) through which every call is made.

## 2. Data & domain model

**The six tables are specified in `plans/phase-3/DATABASE-DESIGN.md`** — `users`,
`sessions`, `lesson_progress`, `orders` + `order_items`, `enquiries` — with
their columns, constraints, indexes, owners and the requirement each column serves.

**The domain model this unit contributes:**

| Thing | Rule |
|---|---|
| The **principal** | `{ id, email, role }` — resolved from `users` + `sessions`; the role gates the operator surface |
| The **access rule** | **None** — `DEC-008` removed it. Every lesson is public; nothing is authorised beyond authentication and the operator's role |
| The **error taxonomy** | A closed set — `validation` (with a field map) · `authorisation` · `notFound` · `rateLimited` (with a retry-after) · `provider` (with a safe message) · `unknown` — mapping one-to-one onto the four client error places (Phase 3 §3.4.3) |
| The **shared status model** | `idle → loading → success → empty → error → offline` for content; `idle → busy → failed` for actions — replacing the app's eight ad-hoc vocabularies (`INT-023`) |
| The **operator role** | The seeded `staff` role (`auth/data/mockData.ts:4`) becomes the enforcement hook |

## 3. Server contracts

The per-unit handlers are specified by the unit that owns the capability — see
`requirements/FEAT-03-learning/SPECIFICATION.md` §3,
`requirements/FEAT-04-authentication/SPECIFICATION.md` §3,
`requirements/FEAT-05-profile/SPECIFICATION.md` §3,
`requirements/FEAT-06-eshop/SPECIFICATION.md` §3 and
`requirements/FEAT-07-contact/SPECIFICATION.md` §3.

**The cross-cutting rules every handler obeys:**

| Rule | Requirement |
|---|---|
| Validate with **Bean Validation** (Jakarta) on the API; the zod schemas remain the client's convenience and are specified from the same rules | `REQ-084` |
| Authorise on the server — never trust the client's gating | `REQ-084` |
| Recompute any total or price server-side | `REQ-078` |
| Rate-limit per account **and** per IP | `REQ-073` |
| Protect every state-changing request against CSRF (double-submit token) | `REQ-083` |
| Apply the security headers to every response | `REQ-079` |
| Return a **typed** error from the closed taxonomy — never a stack trace | `INT-023` |
| Answer every call in **JSON**, against the OpenAPI document | `DEC-010` |

## 4. Session & access

| Property | Specification |
|---|---|
| Carriage | An `httpOnly`, `Secure`, `SameSite` cookie holding an **opaque 256-bit token**; the stored form is hashed (`REQ-070`) |
| Creation | Server-side at sign-in; one writer (`REQ-030`) |
| Destruction | On sign-out (`REQ-032`) |
| Expiry | A fixed lifetime with sliding renewal — `sessions.expires_at`; expired rows are swept |
| Cross-tab | The cookie is shared automatically; the client contract (`useAuthState`, `useCurrentUser`) does not change |
| Access | **None** (`DEC-008`). The stream is fetched by its public source URL; there is no check, no signed ticket and no `enrollments` table |
| Roles | `student` / `faculty` / `staff` — `staff` gates the operator surface (`REQ-087`) |

## 5. Integration contracts

| Provider | Purpose | Decision |
|---|---|---|
| Database | PostgreSQL, hosted, with Flyway | `DEC-007` — the engine is decided; the **host** is open (`INT-005`) |
| E-mail | OTP delivery, enquiry acknowledgement, order confirmation | `INT-005` |
| Payment | Order capture | `INT-004` — **may be dropped entirely** |
| Error monitoring | Server error capture and alerting | `INT-009` |
| Media | The lesson video origins (unchanged) | `INT-003` |

Each provider gets a timeout, a retry rule and an idempotency rule at build time.

## 6. State model

One shared lifecycle, replacing the eight ad-hoc ones:

```
received → validated → authorised → committed
                    ↘ failed(validation | authorisation | provider)
```

`empty` and `offline` are **client** states derived from an empty or unreachable result —
they are the two the app has never had (`INT-023`).

## 7. Content & copy sources

No content lives here. The **one** new copy surface is the e-mail templates — OTP,
acknowledgement, order confirmation, password reset — and they must use the approved
Arabic strings and live in one module, not inline in the handlers.

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **The approach is decided; the providers are not** | `DEC-007` records a separate Spring Boot application in its own repository; `DEC-010` records the OpenAPI contract; `DEC-009` records the session transport. What remains is the database host, the e-mail provider and the session lifetime | `INT-005` |
| The operator surface is undesigned | `REQ-087` cannot be built until the route and fields are decided | `INT-029` |
| Payment scope is undecided | `REQ-078` may be dropped entirely | `INT-004` |
| The 9 `localStorage` keys are **not versioned** | No migration can be trusted — it must be best-effort and silent | `INT-008` |
| The frontend's providers are mounted twice (`/shop` and `/profile`) | The server must define one source of truth for the cart | `INT-008` |
| The CSP must allow the inline `ThemeScript` | A naive CSP breaks the no-flash theme behaviour | `REQ-079` |
| No monitoring, no backups, no alerting | A failure is discovered by a student, not by the academy | `REQ-085`, `REQ-086` |
| `zod` is imported but **not declared** | The backend will reuse the same schemas — the dependency must be declared first | `INT-016` |
| Session expiry has no defined lifetime | `sessions.expires_at` needs a number | `INT-005` |
| Retention windows for enquiries and sessions | A policy decision, not a schema decision | `INT-011`, `INT-018` |

## 9. Diagrams — UML class diagram

The platform classes live in the **Spring Boot application**. The client holds only a
thin, typed client.

```mermaid
classDiagram
    class SecurityConfig {
        +SecurityFilterChain filterChain
        +cors() CorsConfigurationSource
        +csrf() CsrfTokenRepository
        +session() SessionAuthenticationFilter
    }

    class SessionService {
        +create(user, ip) Session
        +resolve(token) Principal
        +destroy(token) void
        +sweepExpired() int
    }

    class Principal {
        +UUID userId
        +string email
        +UserRole role
    }

    class OrderService {
        +create(principal, cart, form) Order
        +pay(orderId) PaymentResult
        +advance(orderId, status) Order
    }

    class EnquiryService {
        +submit(enquiry) Enquiry
        +deliver(enquiry) void
        +acknowledge(enquiry) void
    }

    class AccountService {
        +export(principal) AccountExport
        +anonymise(principal) void
    }

    class ErrorTaxonomy {
        <<enumeration>>
        validation
        authorisation
        notFound
        rateLimited
        provider
        unknown
    }

    class ApiException {
        +ErrorTaxonomy kind
        +Map fieldErrors
        +String message
        +int status
    }

    class RateLimiter {
        +allow(key) boolean
        +retryAfterSeconds() int
    }

    class ApiClient {
        +request(method, path, body) Response
        +credentials "include"
        +XRequestId requestId
    }

    class ErrorBoundary {
        +fallback() JSX
    }

    SecurityConfig --> SessionService
    SecurityConfig --> RateLimiter
    SessionService --> Principal
    OrderService --> Principal
    EnquiryService ..> ErrorTaxonomy
    AccountService --> Principal
    ApiClient ..> SecurityConfig : calls over HTTPS
    ApiClient ..> ErrorTaxonomy : maps the response
    ApiClient ..> ErrorBoundary : signals a session expiry
```

## 10. Diagrams — sequence diagram

The **request path every handler obeys** — and the path a request takes when it is
refused.

```mermaid
sequenceDiagram
    actor User
    participant Client as ApiClient (web app)
    participant Cors as CORS filter
    participant Csrf as CSRF filter
    participant Session as SessionService
    participant Rate as RateLimiter
    participant Service as Domain service
    participant Db as PostgreSQL
    participant Monitor as Monitoring

    User->>Client: POST /api/orders
    Client->>Cors: preflight / request with Origin + credentials
    Cors->>Cors: the Origin must be exactly app.gheras.academy
    Cors-->>Client: CORS headers
    Client->>Csrf: the double-submit token
    Csrf->>Csrf: compare the header with the cookie
    alt token missing or wrong
        Csrf-->>Client: 403 authorisation
    else ok
        Csrf->>Session: resolve the session cookie
        Session->>Db: SELECT sessions WHERE id = hash(token) AND expires_at > now()
        alt no session
            Session-->>Client: 401 authorisation → the client clears its state
        else valid
            Session->>Db: SELECT the user
            Session-->>Csrf: Principal
            Csrf->>Rate: allow(account, ip)
            alt over the limit
                Rate-->>Client: 429 rateLimited + Retry-After
            else allowed
                Rate->>Service: the validated request
                Service->>Db: the write (inside a transaction)
                Service-->>Client: 201 { id, total }
            end
        end
    end

    Note over Client,Monitor: any unhandled exception → @RestControllerAdvice →<br/>a typed ErrorTaxonomy body, and a report to the monitoring service
```

## 11. Diagrams — Postgres ERD

This unit owns **no table** — it owns the **mechanism** that enforces the six tables
its sibling features own. The ERD below is therefore the **whole schema as the platform
sees it**: it enforces every foreign key and every soft reference.

```mermaid
erDiagram
    users {
        uuid id PK
        citext email UK
        text password_hash
        text firstname
        text lastname
        text phone
        text telegram_name
        user_role role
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
        timestamptz deleted_at
    }
    sessions {
        text id PK "hash of the opaque token"
        uuid user_id FK
        timestamptz created_at
        timestamptz expires_at
        timestamptz last_seen_at
        inet ip
    }
    lesson_progress {
        uuid user_id PK,FK
        text lesson_id PK "soft reference"
        int position_sec
        int duration_sec
        boolean watched
        timestamptz updated_at
    }
    orders {
        text id PK "GH-xxxxxx"
        uuid user_id FK "nullable"
        text client_name
        text phone
        text telegram_username
        text city
        text address
        text notes
        numeric subtotal
        numeric shipping_fee
        numeric total "generated"
        char currency
        order_status status
        timestamptz status_at
        text payment_ref
        timestamptz placed_at
    }
    order_items {
        text order_id PK,FK
        text product_id PK "soft reference"
        text title "copy"
        text title_en "copy"
        numeric price "copy"
        int qty
    }
    enquiries {
        uuid id PK
        text full_name
        citext email
        text phone
        text subject
        text message
        timestamptz created_at
        timestamptz delivered_at
        timestamptz acked_at
    }

    users ||--o{ sessions : "holds"
    users ||--o{ lesson_progress : "records"
    users ||--o{ orders : "placed"
    orders ||--|{ order_items : "contains"
```

**The platform's rules, in the schema:** three real foreign keys (`users` → the other
tables), two **soft references** (`lesson_id`, `product_id` — the catalogue lives in the
frontend repository, `D3`), one **nullable** relation (`orders.user_id` — a guest may
order), and one **generated** column (`orders.total`).
The JPA mapping, the soft-reference validation and the session transport are in
`../../phase-3/DATABASE-DESIGN.md` §9.

## Cross-feature links

| Direction | What |
|---|---|
| **Serves every other unit** | The session, the authorisation, the headers, the CSRF, the error taxonomy |
| Owns the mechanism behind `FEAT-04`'s | session, hashing, OTP delivery, rate limiting |
| Owns the mechanism behind `FEAT-03`'s | the progress store |
| Owns the mechanism behind `FEAT-06`'s | order store, payment capture, operator status endpoint |
| Owns the mechanism behind `FEAT-07`'s | enquiry store, delivery and operator inbox |
| Owns the mechanism behind `FEAT-05`'s | account store, session binding, export and delete |
| Constrained by `FEAT-09` | The CSP must whitelist `ThemeScript` |
| Owns no table | it owns the **mechanism** for the six tables its siblings own — `plans/phase-3/DATABASE-DESIGN.md` §3 |
