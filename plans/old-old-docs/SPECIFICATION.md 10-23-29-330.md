# SPEC-04 — FEAT-04 Authentication

**Purpose.** Let a visitor create an account, sign in, confirm an e-mail and recover a
forgotten password — and, once the backend lands, hold that identity in a session the
browser cannot read.
**Layer:** `FE` (frontend, as built) + `BE` (session, hashing, delivery, rate limiting)
**Requirements:** `REQ-021`…`033`, `REQ-070`…`073` · **Stories:** `US-P1-013`…`021`, `US-P2-003`, `004`, `015`, `US-X-008`, `015`, `016`, `018`

> All five auth pages are **one unit**. They share one principal type, one credential
> store, one set of zod schemas, one session contract and one layout.

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/login` | Public | server shell → client | **Duplicate** of `/auth/login` (`INT-026`) |
| `/auth/login` | Public | server shell → client | Canonical |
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
| `RegisterResult` | `auth/data/mockData.ts:137` | `{ ok: true } \| { ok: false, reason: 'duplicate_email' }` — the one closed error type in the app |
| `PasswordStrength` | `auth/logic/passwordStrength.ts` | Five levels: `empty`, `veryWeak`, `weak`, `medium`, `strong`, `veryStrong` |

**Domain functions** (`auth/data/mockData.ts`): `getAllUsers`, `findMockUser`,
`emailExists`, `phoneExists`, `telegramExists`, `verifyMockOtp`, `registerUser`,
`resetMockUsers`. Phone helpers in `auth/hooks/usePhoneInput.ts`:
`phoneMaxLength`, `validatePhoneForDial`.

**Validation** (`auth/schema/index.ts`): `loginSchema` (a discriminated union with **one**
member — `email`), `registerSchema`, `forgotPasswordSchema`.

**Planned domain modules** (`REQ-070`…`073`): credential hashing, session creation and
destruction, OTP generation/verification/expiry, and a rate limiter.

## 3. Server contracts

**None as built.** Planned:

| Contract | Purpose |
|---|---|
| `POST /api/auth/register` | create the account; hash the password; issue the OTP |
| `POST /api/auth/login` | verify the hash; create the session; set the cookie |
| `POST /api/auth/logout` | destroy the session; clear the cookie (`REQ-032`) |
| `POST /api/auth/otp` | send (or re-send) the code; enforce the 60 s cooldown and the rate limit |
| `POST /api/auth/otp/verify` | verify, expire and consume the code (`REQ-072`) |
| `POST /api/auth/request-reset` · `POST /api/auth/reset` | the two halves of the password-reset flow |

Every handler reuses the **same zod schemas** the frontend already uses, and every
handler is rate-limited per account **and** per IP (`REQ-073`).

## 4. Session & entitlement

**As built:**

| Property | Value |
|---|---|
| Storage | `localStorage['mock.session.v1']`, plaintext JSON |
| Writer | `auth/pages/LoginPage.tsx:139` — the only writer |
| Readers | `useAuthState()` → `guest \| authenticated`; `useCurrentUser()` → the fields or `null` |
| Cross-tab | The `storage` event; same-tab writes via `onStorageWrite` (`src/lib/storageEvents.ts`) |
| Destroy | ❌ **No sign-out anywhere** (`REQ-032`, `INT-010`) |
| Expiry | ❌ None |
| Client-readable | ✅ Yes — readable and writable by any script on the origin |

**Planned** (`REQ-070`): the session becomes an `httpOnly`, `Secure`, `SameSite`
cookie created server-side; the client reads it only through the server's session
endpoint. The two React hooks stay as the **client-facing contract** — they change their
implementation, not their shape (`US-P2-004`).

**Entitlement:** this unit owns the **principal**, not the entitlement. The seeded roles
`student | faculty | staff` (`auth/data/mockData.ts:4`) become the enforcement hook that
`FEAT-03`'s `REQ-074` queries.

## 5. Integration contracts

**None as built** — the code is the constant `123456` and is never sent anywhere.

**Planned** (`REQ-072`): an e-mail provider delivers the OTP. The delivery contract is
a *business* one — the code expires after a fixed window and is single-use — and the
provider choice is open (`INT-005`).

## 6. State model

| State | Where | Shape |
|---|---|---|
| Form values, touched flags, per-field errors | each auth page | local `useState` |
| Sign-in error | `LoginPage.tsx:149` | `authError.server` — **form-level**, never field-level (`REQ-026`) |
| Resend cooldown | `OtpVerification.tsx` | 60 s, client-side |
| Password strength | `PasswordStrength.tsx` | one of five levels, plus the unmet requirements |
| Country + dialled code | `usePhoneInput.ts` | drives the expected length and the regex |
| Session | `useAuthState` / `useCurrentUser` | see §4 |

## 7. Content & copy sources

| What | Source |
|---|---|
| Validation rules **and** their Arabic messages | `src/features/auth/schema/index.ts` — **inline, not in a constants module** (`INT-025`) |
| The login method list | `src/features/auth/config/loginMethods.ts` — `LoginMethod = 'email'` only |
| Country names, flags, dial codes | `src/features/auth/data/authOptions.ts` (flags from `flagcdn.com`) |
| The demo credential list | `auth/pages/LoginPage.tsx:270-289` — **shipped in the client bundle** in a `<details>` disclosure (`INT-011`) |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| Passwords are stored in **cleartext** in `mock.users.v1` | The single worst security defect in the repo | `INT-011` / `REQ-071` |
| The session is a plaintext `localStorage` blob | Any script on the origin can take the session over | `INT-005` / `REQ-070` |
| The demo credential list is in the client bundle | Deliberate demo affordance; the template's security section forbids it | `INT-011` |
| **No sign-out** | A session can never be ended | `INT-010` / `REQ-032` |
| The OTP is never delivered | The verification step proves nothing | `INT-005` / `REQ-072` |
| No rate limiting | Sign-in and OTP can be brute-forced | `REQ-073` |
| `/login` **and** `/auth/login` both render `LoginPage` | Two public URLs for one screen; the landing pushes one, the auth pages push the other | `INT-026` |
| `LoginMethod` is declared in **three** places (`auth/type/index.ts`, `auth/config/loginMethods.ts:4`, `auth/schema/index.ts:6`) and narrowed to `'email'` — while the country picker, phone input and Telegram field all remain | Dead scaffolding for phone/Telegram login | `INT-026` |
| The auth copy is inline rather than centralised | Two features centralise their copy; auth does not | `INT-025` |

## Cross-feature links

| Direction | What |
|---|---|
| Called by `FEAT-01` | The header's registration and sign-in CTAs |
| Supplies the principal to `FEAT-03` | `REQ-074`'s entitlement check |
| Supplies the session to `FEAT-05` | The dashboard's binding to the user (`REQ-042`) |
| Triggers the cart merge in `FEAT-06` | `REQ-081` — sign-in is the merge point |
| Will consume `FEAT-11` | The server session, the hash store, the e-mail provider, the rate limiter |
| Consumes `FEAT-09` | The auth split layout and the token layer |
