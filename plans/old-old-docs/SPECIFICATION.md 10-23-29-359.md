# SPEC-11 — FEAT-11 Platform, security & data (the backend)

**Purpose.** Give the frontend a server to trust: real sessions, real enforcement, real
records, and the security baseline the template demands.
**Layer:** `BE` (server — **none of this exists yet**) · **Requirements:** `REQ-079`, `080`, `083`…`087` (+ the 11 backend requirements owned by sibling units)

## 1. Entry points & access

**None as built.** There is no `route.ts`, no `middleware.ts`, no server action, and no
`error.tsx` anywhere in `src/app/`.

**Planned** — the server surface, all behind the existing routes:

| Contract | Purpose | Owner unit |
|---|---|---|
| `POST /api/auth/{register,login,logout,otp,request-reset,reset}` | the account lifecycle | FEAT-04 |
| `GET/PUT /api/progress/:lessonId` | account-scoped watch position | FEAT-03 |
| `GET /api/lessons/:id/stream` | a signed stream URL for an entitled principal | FEAT-03 |
| `POST /api/orders` · `POST /api/orders/:id/pay` | order creation and payment capture | FEAT-06 |
| `GET /api/orders` | the buyer's orders | FEAT-06 |
| `POST /api/cart/merge` | merge the anonymous cart at sign-in | FEAT-06 |
| `POST /api/enquiries` · `GET /api/enquiries` | the enquiry and the operator's inbox | FEAT-07 |
| `GET/PATCH /api/profile` | the signed-in student's own record | FEAT-05 |
| `GET/DELETE /api/account` | export and delete | FEAT-05 |
| `POST /api/admin/orders/:id/status` | the operator advances a status (staff only) | FEAT-11 |
| `middleware.ts` | security headers, session resolution, CSRF | FEAT-11 |
| `error.tsx` / `global-error.tsx` | the designed failure surfaces | FEAT-11 |

## 2. Data & domain model

**Six tables**, minimal — the whole backend needs no more than this to satisfy every
`Planned` requirement:

| Table | Columns | Serves |
|---|---|---|
| `users` | id, email (unique), password_hash, firstname, lastname, phone, telegram_name, role, profile fields, created_at | `REQ-021`, `REQ-042`, `REQ-071` |
| `sessions` | id, user_id, expires_at, created_at (or stateless signed cookies) | `REQ-030`, `REQ-032`, `REQ-070` |
| `enrollments` | user_id, program_id, status, granted_at | `REQ-074` |
| `lesson_progress` | user_id, lesson_id, position, duration, updated_at | `REQ-016`, `REQ-076` |
| `orders` + `order_items` | id, user_id?, customer details, total, status, placed_at + the item rows | `REQ-047`, `REQ-048`, `REQ-052`, `REQ-075`, `REQ-078` |
| `enquiries` | id, full_name, email, phone, subject, message, created_at | `REQ-054`, `REQ-057`, `REQ-077` |

**Domain modules that move server-side:** the entitlement question (was
`isLessonPlayable`), the progress store (was `useLessonProgress`), the order total and
shipping rule (was `useOrders` + `eshop/lib/format.ts`), and the enquiry delivery.

**The catalogue does not move.** The programmes, courses, lessons and products stay in
the repository (`DEC-006`) — they are content, not user data.

## 3. Server contracts

**The contract rules, applied to every handler above:**

| Rule | Requirement |
|---|---|
| Validate on the server with the **same zod schemas** the frontend already uses | `REQ-084` |
| Authorise on the server — never trust the client's gating | `REQ-084`, `REQ-074` |
| Recompute any total or price server-side; never accept the client's number | `REQ-078` |
| Rate-limit per account **and** per IP | `REQ-073` |
| Protect every state-changing request against CSRF | `REQ-083` |
| Apply the security headers to every response | `REQ-079` |
| Return a typed error from the closed taxonomy, not a stack trace | `INT-023` |

**The shared backend lifecycle** (the single status model `INT-023` asks for):
`received → validated → authorised → committed → failed(validation | authorisation | provider)`.

## 4. Session & entitlement

| Property | Planned |
|---|---|
| Carriage | An `httpOnly`, `Secure`, `SameSite` cookie (`REQ-070`) — unreadable by client JavaScript |
| Creation | Server-side at sign-in; one writer |
| Destruction | On sign-out (`REQ-032`) — **today there is no sign-out at all** |
| Expiry | A fixed lifetime + sliding renewal — the open half of `INT-005` |
| Entitlement | `enrollments` is the only source of truth; the client's `locked` flag becomes presentation (`REQ-074`) |
| Roles | The seeded `student | faculty | staff` become the enforcement hook — `staff` gates the operator surface |

## 5. Integration contracts

| Provider | Purpose | Decision |
|---|---|---|
| Database | Postgres, hosted | `DEC-007` (recommended: in-app server layer + hosted Postgres) — `INT-005` |
| E-mail | OTP delivery, enquiry acknowledgement, order confirmation | `INT-005` |
| Payment | Order capture | `INT-004` — **payment may stay out of scope entirely** |
| Error monitoring | Server error capture and alerting | `INT-009` |
| Media | The lesson video origins (unchanged) | `INT-003` |

Each provider gets a timeout, a retry rule and an idempotency rule at build time.

## 6. State model

One shared lifecycle (§3). No feature-local vocabulary survives the move — the eight
ad-hoc vocabularies in the frontend (`AuthState`, `FetchStatus`, `LoadStatus`,
`SubmitState`, `RegisterResult`, `LessonStatus`, `CourseStatus`, `OrderStatus`) collapse
onto it (`INT-023`).

## 7. Content & copy sources

No content lives here. The **one** new copy surface is the e-mail templates (OTP,
acknowledgement, order confirmation, password reset) — they must use the approved Arabic
strings and live in one module, not inline in the handlers.

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **The approach is a recommendation, not a decision** | `DEC-007` recommends the in-app server layer; a BaaS or a separate service are the alternatives | `INT-005` |
| The operator surface is undesigned | `REQ-087` cannot be built until the route and fields are decided | `INT-029` |
| Payment scope is undecided | `REQ-078` is `Planned` but may be dropped entirely | `INT-004` |
| The 9 `localStorage` keys are **not schema-versioned** | A shape change silently orphans users' data — the migration path is missing | `INT-008` |
| The frontend's providers are mounted twice (`/shop` and `/profile`) | The server must define one source of truth for the cart | `INT-008` |
| The CSP must allow the `ThemeScript` inline script | A naive CSP breaks the no-flash theme behaviour | `REQ-079` |
| No monitoring, no backups, no alerting | A failure is discovered by a student, not by the academy | `REQ-085`, `REQ-086` |
| `zod` is imported but **not declared** | The backend will reuse the same schemas — the dependency must be declared first | `INT-016` |

## Cross-feature links

| Direction | What |
|---|---|
| **Serves every other unit** | The session, the authorisation, the headers, the CSRF, the error taxonomy |
| Owns the mechanism behind `FEAT-04`'s | session, hashing, OTP delivery and rate limiting |
| Owns the mechanism behind `FEAT-03`'s | entitlement enforcement and the progress store |
| Owns the mechanism behind `FEAT-06`'s | order store, payment capture and cart merge |
| Owns the mechanism behind `FEAT-07`'s | enquiry store, delivery and operator inbox |
| Owns the mechanism behind `FEAT-05`'s | account store, session binding, export and delete |
| Constrained by `FEAT-09` | The CSP must whitelist `ThemeScript` |
