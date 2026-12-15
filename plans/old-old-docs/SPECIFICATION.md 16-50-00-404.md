# SPEC-04 — FEAT-04 Authentication

**Purpose.** Let a visitor create an account, sign in, confirm an e-mail and recover a
forgotten password — and, once the backend lands, hold that identity in a session the
browser cannot read.
**Layer:** `FE` (frontend, as built) + `BE` (session, hashing, delivery, rate limiting) · **Requirements:** `REQ-021`…`033`, `REQ-070`…`073` · **Stories:** `US-P1-013`…`021`, `US-P2-003`, `004`, `015`, `US-X-008`, `015`, `016`, `018`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.3–§3.5 · `plans/phase-3/DATABASE-DESIGN.md` §3.1–§3.2 · `plans/phase-1/REQUIREMENTS.md` §9
**No implemented code changes.**

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/login` | Public | server shell → client | **Duplicate** of `/auth/login`; the landing page pushes this one, the auth pages push the other → `INT-026` |
| `/auth/login` | Public | server shell → client | the canonical route |
| `/auth/signup` | Public | `'use client'` | → `/auth/otpverification?email=` |
| `/auth/otpverification` | Public | `'use client'` + `<Suspense>` | `useSearchParams` requires the boundary |
| `/auth/forgetpassword` | Public | `'use client'` | e-mail → code → new password |

No middleware, no route guard, no server action. Every auth page is reachable by anyone.

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `User` / `UserCore` / `UserProfile` | `src/types/user.ts` | `id, firstname, lastname, username, email, phone, password, telegramName, nameAr?, nameEn?, avatarUrl?, dateOfBirth?, gender?, nationality?, residence?, education?, participated?, participatedDetails?, howKnew?, howKnewOther?, registrationDate, lastSignIn?` |
| `Country` | `src/features/auth/data/authOptions.ts` | **44** records — `code, name, nameAr, dial, flagCode` |
| `PhoneRule` | same | `PHONE_LENGTH_BY_DIAL` + `MOBILE_PATTERNS_BY_DIAL` (one regex per country) |
| `Session` | `auth/pages/LoginPage.tsx:139` | `{ email, userId, firstname, lastname }` — the whole session payload |
| `RegisterResult` | `auth/data/mockData.ts:137` | `{ ok: true } \| { ok: false, reason: 'duplicate_email' }` — the only closed error type in the app |
| `PasswordStrength` | `auth/logic/passwordStrength.ts` | Five levels: `empty`, `veryWeak`, `weak`, `medium`, `strong`, `veryStrong` |
| `AuthMethod` | `auth/config/loginMethods.ts:4` | **`'email'` only** — the type is declared three times and narrowed to one method |

**Domain functions** (`auth/data/mockData.ts`): `getAllUsers`, `findMockUser`,
`emailExists`, `phoneExists`, `telegramExists`, `verifyMockOtp`, `registerUser`,
`resetMockUsers`. Phone helpers in `auth/hooks/usePhoneInput.ts`: `phoneMaxLength`,
`validatePhoneForDial`.

**Validation** (`auth/schema/index.ts`): `loginSchema` (a discriminated union with **one**
member), `registerSchema`, `forgotPasswordSchema`.

## 3. Server contracts

**None as built.** Planned — **on the Spring Boot API** (`gears-academy-api`, `DEC-007`):

| Contract | Purpose | Requirement |
|---|---|---|
| `POST /api/auth/register` | create the account; hash the password; issue the OTP | `REQ-021`, `REQ-071` |
| `POST /api/auth/login` | verify the hash; create the session; set the cookie | `REQ-025`, `REQ-070` |
| `POST /api/auth/logout` | destroy the session; clear the cookie | `REQ-032` |
| `POST /api/auth/otp` | send (or re-send) the code; enforce the 60 s cooldown and the rate limit | `REQ-072`, `REQ-073` |
| `POST /api/auth/otp/verify` | verify, expire and consume the code | `REQ-072` |
| `POST /api/auth/request-reset` · `POST /api/auth/reset` | the two halves of the password-reset flow | `REQ-028` |

Every handler reuses the **same zod schemas** the frontend already uses, and every
handler is rate-limited per account **and** per IP (`REQ-073`).

## 4. Session & access

**As built:**

| Property | Implementation |
|---|---|
| Principal | `{ email, userId, firstname, lastname }` — no role, no expiry |
| Storage | `localStorage['mock.session.v1']`, plaintext JSON |
| Writer | `auth/pages/LoginPage.tsx:139` — the only writer |
| Readers | `useAuthState()` → `'guest' \| 'authenticated'`; `useCurrentUser()` → the fields or `null` |
| Cross-tab | The `storage` event; same-tab writes via `onStorageWrite` (`lib/storageEvents.ts`) |
| Destroy | ❌ **No sign-out anywhere** → `INT-010` |
| Expiry | ❌ None |
| Secure / non-client-readable | ❌ The opposite: fully client-readable and writable |

**Planned** (`REQ-070`): the session becomes an `httpOnly`, `Secure`, `SameSite` cookie
created server-side; the client reads it only through the server's session endpoint. The
two React hooks stay as the **client-facing contract** — they change their
implementation, not their shape (`US-P2-004`).

**Access:** this unit owns the **principal** — who the caller is. It does not own an
access rule; there is none (`DEC-008`). The seeded roles
`student | faculty | staff` become the enforcement hook that the operator surface queries
and that FEAT-11's `REQ-087` gates the operator surface with.

## 5. Integration contracts

**None as built** — the code is the constant `MOCK_OTP = '123456'` and is never sent
anywhere; the password is stored in cleartext in `mock.users.v1`.

**Planned** (`REQ-072`): an e-mail provider delivers the OTP. The delivery contract is a
*business* one — the code expires after a fixed window and is single-use — and the
provider choice is open (`INT-005`).

## 6. State model

| State | Where | Shape |
|---|---|---|
| Form values, touched flags, per-field error map | each auth page | local `useState` |
| Sign-in error | `LoginPage.tsx:149` | `authError.server` — **form-level**, never field-level (`REQ-026`) |
| Duplicate e-mail | the signup form | the `duplicate_email` reason from `RegisterResult` |
| Resend cooldown | `OtpVerification.tsx` | 60 s, client-side |
| Password strength | `PasswordStrength.tsx` | one of five levels, plus the unmet requirements |
| Country + dialled code | `usePhoneInput.ts` | drives the expected length and the regex |
| Session | `useAuthState` / `useCurrentUser` | see §4 |

## 7. Content & copy sources

| What | Source |
|---|---|
| Validation rules **and** their Arabic messages | `src/features/auth/schema/index.ts` — **inline, not in a constants module** (`INT-025`) |
| The login method list | `src/features/auth/config/loginMethods.ts` |
| Country names, flags, dial codes | `src/features/auth/data/authOptions.ts` (flags from `flagcdn.com`) |
| The demo credential list | `auth/pages/LoginPage.tsx:270-289` — **shipped in the client bundle** in a `<details>` disclosure (`INT-011`) |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| Passwords are stored in **cleartext** in `mock.users.v1` | The worst security defect in the repo | `INT-011` / `REQ-071` |
| The session is a plaintext `localStorage` blob | Any script on the origin can take the session over | `INT-005` / `REQ-070` |
| The demo credential list is in the client bundle | A deliberate demo affordance the template's security section forbids | `INT-011` |
| **No sign-out** | A session can never be ended | `INT-010` / `REQ-032` |
| The OTP is never delivered | The verification step proves nothing | `INT-005` / `REQ-072` |
| No rate limiting | Sign-in and OTP can be brute-forced | `REQ-073` |
| `/login` **and** `/auth/login` both render `LoginPage` | Two public URLs for one screen | `INT-026` |
| `LoginMethod` is declared in **three** places and narrowed to `'email'`, while the country picker, phone input and Telegram field all remain | Dead scaffolding for phone/Telegram login | `INT-026` |
| The auth copy is inline rather than centralised | Inconsistent with `profile/labels.ts` | `INT-025` |

## 9. Diagrams — UML class diagram

The **principal** and the **session** are server concepts; the client keeps only the
two read hooks.

```mermaid
classDiagram
    class LoginPage {
        +AuthState authState
        +string error
        +onSubmit(credentials) void
        +render() JSX
    }

    class SignUp {
        +SignUpForm form
        +FieldError[] errors
        +onSubmit(form) void
    }

    class OtpVerification {
        +string email
        +string code
        +number resendIn
        +onVerify(code) void
    }

    class ForgetPassword {
        +number step
        +string email
        +onSubmit(step) void
    }

    class CountrySelect {
        +Country[] countries
        +string selected
        +onSelect(code) void
    }

    class PhoneInput {
        +string dial
        +string number
        +number maxLength
        +validate() boolean
    }

    class PasswordStrength {
        +PasswordLevel level
        +string[] unmet
        +evaluate(pw) PasswordLevel
    }

    class AuthState {
        <<enumeration>>
        guest
        authenticated
    }

    class User {
        +UUID id
        +string email
        +string firstname
        +string lastname
        +string phone
        +string telegramName
        +UserRole role
        +ProfileFields profile
        +timestamptz createdAt
    }

    class UserRole {
        <<enumeration>>
        student
        faculty
        staff
    }

    class ProfileFields {
        +string dateOfBirth
        +string gender
        +string nationality
        +string residence
        +string education
        +boolean participated
        +string participatedDetails
        +string howKnew
        +string howKnewOther
    }

    class Session {
        +string id "hashed opaque token"
        +UUID userId
        +Instant expiresAt
        +Instant lastSeenAt
        +String ip
    }

    class Country {
        +string code
        +string name
        +string nameAr
        +string dial
        +string flagCode
    }

    class PhoneRule {
        +string dial
        +int length
        +Pattern pattern
    }

    class PasswordLevel {
        <<enumeration>>
        empty
        veryWeak
        weak
        medium
        strong
        veryStrong
    }

    class RegisterResult {
        <<union>>
        ok
        duplicate_email
    }

    class AuthApi {
        +register(form) RegisterResult
        +login(credentials) Session
        +logout() void
        +verifyOtp(email, code) boolean
    }

    LoginPage --> AuthState
    LoginPage ..> AuthApi : calls
    SignUp --> PhoneInput
    SignUp --> CountrySelect
    SignUp --> PasswordStrength
    SignUp ..> AuthApi : calls
    OtpVerification ..> AuthApi : calls
    ForgetPassword ..> AuthApi : calls
    CountrySelect --> Country
    PhoneInput --> PhoneRule
    PhoneInput --> Country
    PasswordStrength --> PasswordLevel
    AuthApi ..> User : creates / resolves
    AuthApi ..> Session : issues / destroys
    Session --> User
```

## 10. Diagrams — sequence diagram

**Registration** (the longest flow) and **sign-in**. The cookie is set by the API; the
client never sees the token.

```mermaid
sequenceDiagram
    actor Visitor
    participant Page as SignUp
    participant Api as gears-academy-api
    participant Hash as PasswordHasher
    participant Mail as E-mail provider
    participant Db as PostgreSQL

    Visitor->>Page: fill the form and submit
    Page->>Page: zod validation (client convenience)
    Page->>Api: POST /api/auth/register
    Api->>Api: Bean Validation (authoritative)
    Api->>Db: SELECT by email → duplicate?
    alt email exists
        Db-->>Api: found
        Api-->>Page: 400 validation { field: "email", reason: "duplicate_email" }
        Page-->>Visitor: field error
    else new
        Api->>Hash: hash(password)
        Hash-->>Api: password_hash
        Api->>Db: INSERT users
        Api->>Api: generate a one-time code (signed, single-use, expiring)
        Api->>Mail: send the code
        Api-->>Page: 201 { email }
        Page-->>Visitor: navigate to /auth/otpverification?email=
    end
```

```mermaid
sequenceDiagram
    actor Visitor
    participant Page as LoginPage
    participant Api as gears-academy-api
    participant Db as PostgreSQL
    participant Browser

    Visitor->>Page: submit e-mail + password
    Page->>Api: POST /api/auth/login
    Api->>Db: SELECT user by email
    Api->>Api: verify the password hash
    alt invalid
        Api-->>Page: 401 authorisation (identical for an unknown account and a wrong password)
        Page-->>Visitor: form-level error
    else valid
        Api->>Db: INSERT sessions (hashed token, expires_at, ip)
        Api-->>Browser: Set-Cookie: session=…; HttpOnly; Secure; SameSite=Lax
        Api-->>Page: 200 { id, firstname, lastname }
        Page->>Page: useAuthState → authenticated
        Page-->>Visitor: the header switches to "لوحتي"
    end
```

## 11. Diagrams — Postgres ERD

This feature **owns** `users` and `sessions`. `users` is the only table holding PII
(`D4`), and `sessions` holds no credential material at all — only a **hash** of the
opaque token.

```mermaid
erDiagram
    users {
        uuid id PK
        citext email UK "the only login method"
        text password_hash "argon2id or bcrypt"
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
    users ||--o{ sessions : "holds"
```

**JPA notes.** `User` is a `@Entity` with `@Column(unique = true)` on a `citext`
`email`; `password_hash` is `@JsonIgnore` and never serialised; `deleted_at` implements
the **anonymising** delete (`REQ-082`) — the row survives so `orders` and
`lesson_progress` keep a valid reference (`D10`). `Session` uses a `@ManyToOne` to
`User` with `cascade = ALL, orphanRemoval = true`; `expires_at` is indexed and swept
daily. Full schema: `../../phase-3/DATABASE-DESIGN.md` §2, §9.

## Cross-feature links

| Direction | What |
|---|---|
| Called by `FEAT-01` | The header's registration and sign-in CTAs |
| Supplies the principal to `FEAT-03` | the session the watch page's progress is written against |
| Supplies the session to `FEAT-05` | The dashboard's binding to the user (`REQ-042`) |
| Triggers the cart merge in `FEAT-06` | `REQ-081` — sign-in is the merge point |
| Will consume `FEAT-11` | The server session, the hash store, the e-mail provider, the rate limiter |
| Consumes `FEAT-09` | The auth split layout and the token layer |
| Owns 2 tables | `users`, `sessions` — `plans/phase-3/DATABASE-DESIGN.md` §3.1–§3.2 |
