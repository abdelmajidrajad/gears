# Development Plan — Gheras Academy · FEAT-04 Authentication (Next.js 16 App Router)

> **Scope.** `FEAT-04` only: the five auth routes, the registration, sign-in, one-time-code and password-reset flows, and the session contract every surface reads. Template: `docs/development-plan-template.md`, headings and order unchanged.
> **Inputs.** INVENTORY = `.kilo/plans/1796217979258-feature-inventory.md` §4, plus §11.3 and the §12 rows that touch this feature. PLANS = `plans/old-old-docs/`, current generation.
> **As-built rule.** Mounted → `Implemented`. Built but not mounted, or not implemented → `Draft` + an `INT-xxx`. `Verified` only with test evidence. Code decides as-is, PLANS decides approved intent, INVENTORY decides scope; every disagreement becomes an `INT-xxx`.

| Alias | File |
|---|---|
| PH1 / PH2 / PH3 / PH4 / PH5 / LOG | `plans/old-old-docs/`: `REQUIREMENTS.md 16-50-00-381.md` · `USER-STORIES.md 16-50-00-386.md` · `TECHNICAL-SPEC.md` · `DESIGN-SYSTEM.md 16-50-00-388.md` · `VERIFICATION-REPORT.md` · `INTAKE-LOG.md` |
| F-REQ | `plans/old-old-docs/REQUIREMENTS.md 16-50-00-403.md` |
| F-SPEC | `plans/old-old-docs/SPECIFICATION.md 16-50-00-404.md` |
| F-US | `plans/old-old-docs/USER-STORIES.md 16-50-00-407.md` |
| F-DESIGN | `plans/old-old-docs/DESIGN.md 16-50-00-403.md` |

**Interpretation / assumptions (confirm before execution):** The five auth pages are built and mounted against a browser-side mock. Nothing here authenticates anyone for real: the password is stored in cleartext and the one-time code is the constant `123456`. This document states what the code does, what PLANS approved, and where they disagree; none of the disagreements is decided here.

**Guardrails (non-negotiable, apply to every phase)**
- Product guardrails unchanged — PH1 L69–97.
- No user-visible behaviour changes without an approved intake decision (guardrail 5).
- A second set of validation rules on the server is forbidden: the planned handlers reuse the same zod schemas (F-SPEC L55–56).
- A toast kit must not be introduced on the auth pages; errors report at form level (F-DESIGN L105, L131–133).
- `useAuthState()` and `useCurrentUser()` keep their shape when the session moves server-side (F-SPEC L73–76).

**ID conventions** — PH1 L101–113. Next free when written: `INT-045`. This document raises `INT-045`…`INT-049` and no `REQ`, `US`, `FEAT`, `SPEC` or `DEC`.

---

### Phase 1 — Requirements Analysis & Specifications (the WHAT & WHY) → `phase-1/REQUIREMENTS.md`

Owning documents: PH1 and F-REQ.

*Analysis*

**1. Project overview.** Authentication lets a visitor create an account, sign in, confirm an e-mail and recover a forgotten password, and gives every other surface one answer to "who is signed in".
- **Success criterion:** `REQ-021`…`REQ-033` pass on the support matrix; `REQ-070`…`REQ-073` once the backend is built. None is shown to pass today (PH5 L65).
- **Out of scope:** phone or Telegram sign-in (`LoginMethod` is `'email'` only — `auth/config/loginMethods.ts` L4; `INT-026`); an access rule (`DEC-008`); a backend inside this app (`DEC-007`, `DEC-010`).

**2. Starting point — the product as built** (PH1 L161–325)

*Entry-point inventory* (PH1 L167–198; F-REQ L14–20). No new entry point requested; one existing one is a duplicate.

| # | Address | Purpose | Persona access | Data dependency | Rendering |
|---|---|---|---|---|---|
| 6 | `/login` | Sign-in | Public | `auth/data/mockData.ts` | server shell → client — **duplicate** of #7 (`INT-026`) |
| 7 | `/auth/login` | Sign-in (canonical) | Public | same | server shell → client |
| 8 | `/auth/signup` | Registration | Public | `mock.users.v1` | client |
| 9 | `/auth/otpverification` | One-time-code verification | Public | `?email=` query | client, `useSearchParams` in `<Suspense>` |
| 10 | `/auth/forgetpassword` | Password reset | Public | `auth/data/mockData.ts` | client |

*Feature inventory* — INVENTORY §4 rows with as-built status.

| INV | Capability | Status | Trace | Key file |
|---|---|---|---|---|
| 4.1 | Sign in with e-mail + password | Implemented | `REQ-025`, `REQ-026` · `US-P1-017`, `US-P1-018` | `pages/LoginPage.tsx` |
| 4.2 | Multi-mode auth container | Implemented | none — `INT-049` | `pages/LoginPage.tsx`, `animations.css` |
| 4.3 | Split-screen auth layout | Implemented | none — `INT-049` | `components/AuthSplitLayout.tsx` |
| 4.4 | Mock credential disclosure | Implemented — **a security concern** | none — `INT-049`; `INT-011` | `pages/LoginPage.tsx`, `data/mockData.ts` |
| 4.5 | Account registration | Implemented | `REQ-021` · `US-P1-013` | `pages/SignUp.tsx` |
| 4.6 | Duplicate-account prevention | Implemented | `REQ-023` · `US-P1-015` | `data/mockData.ts` |
| 4.7 | Telegram handle capture | Implemented — **its validation rule is not applied** | `REQ-021` → `INT-046` | `pages/SignUp.tsx`, `schema/index.ts` |
| 4.8 | OTP e-mail verification | Implemented (verification); delivery **Draft** | `REQ-027`, `REQ-072` · `US-P1-019` | `pages/OtpVerification.tsx` |
| 4.9 | OTP input box | Implemented | `REQ-033` (partly) | `components/OtpInput.tsx`, `src/utils/digits.ts` |
| 4.10 | Password recovery | Implemented in form — **the new password is never stored** | `REQ-028` · `US-P1-020` → `INT-045` | `pages/ForgetPassword.tsx` L104–113 |
| 4.11 | Password strength meter | Implemented | `REQ-029` · `US-P1-021` | `logic/passwordStrength.ts`, `components/PasswordStrength.tsx` |
| 4.12 | International phone input | Implemented | `REQ-024` · `US-P1-016` | `components/CountrySelect.tsx`, `PhoneInput.tsx`, `data/authOptions.ts` |
| 4.13 | Per-country mobile validation | Implemented | `REQ-024` | `data/authOptions.ts`, `hooks/usePhoneInput.ts` |
| 4.14 | Reusable form field primitives | Implemented | none — `INT-049` | `components/Field.tsx`, `src/components/Input/Input.tsx` |
| 4.15 | Mock backend seam | Implemented — a mock | none — `INT-049` | `data/mockData.ts` |
| 4.16 | Auth animation layer | Implemented | none — `INT-049` | `animations.css` |

Attached from other sections: §11.3 (phone / Telegram login not implemented) → `INT-026`; §12.1 → `INT-045`; §12.2 → `INT-046`; §12.3 → `INT-047`; §12.9 → `INT-048`; §0.8 (same-tab storage bus) is consumed here.

*Data & content inventory.* Browser state: `mock.users.v1` (the seeded and registered users, **passwords in cleartext** — `data/mockData.ts` L17–31, L157) and `mock.session.v1` (`{ email, userId, firstname, lastname }` — `pages/LoginPage.tsx` L19). Reference data: 44 countries with dial codes and mobile patterns (`data/authOptions.ts`). No content to author; all copy is inline in the pages and schemas (`INT-025`).

*Content readiness* (PH1 L278–291): not applicable — the feature owns no authored content. Its validation messages are inline, not in a copy module (`INT-025`).

*Planning inputs* — PH1 L293–306.

**3. Audience & goal analysis — personas** (PH1 L329–376)

| | **Persona 1** (`US-P1-xxx`) — زائر | **Persona 2** (`US-P2-xxx`) — مسجّل الدخول |
|---|---|---|
| Primary goal here | Create an account, sign in, recover access | Stay signed in, see every surface agree, sign out |
| Capabilities | Registration, sign-in, one-time code, reset, strength meter | Session read; sign-out — **missing** (`INT-010`) |
| Key question | "Can I get in, and back in if I forget the password?" | "Am I still signed in, and can I end it on a shared device?" |

**Persona rules:** the five flows belong to persona 1 (PH2 L1018–1019); persona 2's only auth behaviour is the session contract and the header CTA. Persona 3: no role.

**4. Support matrix** — by reference: PH1 L380–403. Delta: none specific; the matrix itself is unapproved (`INT-018`).

**5. Constraints** — by reference: PH1 L407–429. Delta: `zod` is imported but not declared in `package.json` → `INT-016`.

**6. Integration path classification** (PH1 L433–465)

| Capability | Path | Provider | Support-matrix coverage | Notes |
|---|---|---|---|---|
| E-mail delivery of the one-time code — **planned** | external API | undecided | — | nothing exists today → `INT-005` |
| Account and session store — **planned** | external API | `gears-academy-api` | — | `DEC-007`; nothing exists today |

Nothing is business-critical today because nothing is real; both become so with the backend.

**7. Scope baseline** — by reference: PH1 L469–482. Feature slice: "the account can be opened and closed cleanly" (account deletion is `REQ-082`, owned by `FEAT-11`).

**8. Change-control note** — by reference: PH1 L486–498. Requests are in the intake table below.

*Specifications*

**9. Requirement catalogue (`REQ-xxx`)** — verbatim from PH1 L554–568 and F-REQ L26–42.

| ID | Statement | Layer | Pri | Personas | Story | PLANS status | As-built status |
|---|---|---|---|---|---|---|---|
| REQ-021 | A visitor can register with first name, last name, e-mail, phone, optional Telegram handle and a password | FE | P0 | P1 | US-P1-013 | Approved | Implemented |
| REQ-022 | Registration rejects a password that fails the strength rule, and reports the failure on the password field | FE | P0 | P1 | US-P1-014 | Approved | Implemented |
| REQ-023 | Registration rejects an e-mail that already exists | FE | P0 | P1 | US-P1-015 | Approved | Implemented |
| REQ-024 | The phone number is validated against the selected country's length and mobile pattern | FE | P0 | P1 | US-P1-016 | Approved | Implemented |
| REQ-025 | A visitor signs in with e-mail and password | FE | P0 | P1 | US-P1-017 | Approved | Implemented |
| REQ-026 | Invalid credentials produce a form-level error, never a field-level one | FE | P0 | P1 | US-P1-018 | Approved | Implemented |
| REQ-027 | A visitor verifies a one-time code | FE | P0 | P1 | US-P1-019 | Approved | Implemented — the code is never delivered (`REQ-072`) |
| REQ-028 | A visitor resets a forgotten password through e-mail and a one-time code | FE | P0 | P1 | US-P1-020 | Approved | **Draft** — the new password is never stored (`INT-045`) |
| REQ-029 | The password strength meter reports five levels and its requirements | FE | P1 | P1 | US-P1-021 | Approved | Implemented |
| REQ-030 | A successful sign-in persists the session in the browser and the UI reflects it | FE | P0 | P2 | US-P2-003 | Approved | Implemented |
| REQ-031 | The session state is readable by any surface through one contract | FE | P0 | P2 | US-P2-004 | Approved | Implemented |
| REQ-032 | A user can end their session | **BE** | P0 | P2 | US-P2-015 | Planned | **Draft** — no sign-out exists (`INT-010`) |
| REQ-033 | The auth surface is operable by keyboard and screen reader | FE | P0 | P1, P2 | US-X-008 | Approved | Implemented, unverified |
| REQ-070 | A session is created server-side on sign-in and carried in an `httpOnly`, `Secure`, `SameSite` cookie that client JavaScript cannot read | **BE** | P0 | P1, P2 | US-X-015 | Planned | **Draft** (`INT-005`) |
| REQ-071 | Passwords are stored only as salted hashes (argon2id or bcrypt); plaintext or reversible storage is prohibited | **BE** | P0 | P1, P2 | US-X-018 | Planned | **Draft** — cleartext today (`INT-011`) |
| REQ-072 | The one-time code is generated server-side, delivered to the user's e-mail, expires after a fixed window, and is single-use | **BE** | P0 | P1 | US-P1-019 | Planned | **Draft** (`INT-005`) |
| REQ-073 | Registration, sign-in, OTP verification and password-reset attempts are rate-limited server-side per account and per IP | **BE** | P0 | P1, P2 | US-X-016 | Planned | **Draft** (`INT-011`) |

*Glossary* (PH1 L679–699): **Principal** — who the caller is (`{ email, userId, firstname, lastname }`). **Session** — the record that proves it; a plaintext `localStorage` blob today. **OTP / one-time code** — the constant `123456` today. **Login method** — `'email'` only. **`AuthState`** — `'guest' | 'authenticated'`.

**10. Access & entitlement model** (PH1 L703–763)

| # | Capability | Persona 1 | Persona 2 | Gate |
|---|---|---|---|---|
| 1 | Register | Full | Reachable — no redirect away | Public |
| 2 | Sign in | Full → becomes persona 2 | Reachable — no redirect away | Public |
| 3 | Verify the one-time code, reset a password | Full | Reachable | Public |
| 4 | Stay signed in across reloads and tabs | n/a | Full — browser-scoped | Session, readable and writable by any script |
| 5 | Sign out | n/a | **Not available** | `REQ-032` not built (`INT-010`) |

**11. Non-functional requirements** — targets by reference PH1 L767–861. Feature state:
- **Accessibility:** labelled OTP boxes (`الرقم N`) and a keyboard-operable country list exist; `autocomplete` tokens, focus-first-error, status regions and the combobox ARIA pattern are unverified or missing (F-DESIGN L168–199). No scan → `INT-009`.
- **Performance:** three animation libraries are not used here; the pages are plain client forms.
- **Discoverability & content:** the auth routes are indexable by default; `noindex` is not set (PH1 L803).
- **Security & privacy:** cleartext passwords, a client-readable session, a demo credential list in the bundle and no rate limiting — the four worst defects in the repository (F-SPEC L113–125) → `INT-011`, `INT-005`.
- **Content governance:** validation messages inline → `INT-025`.

**12. Traceability rules** — PH1 L865–876. Here: 13 FE + 4 BE `REQ` → 16 `US` → `FEAT-04` → `SPEC-04` → tests (all 🔧).

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement ID'd, prioritised, planned or deferred | ✅ 17 of 17; `REQ-028` is approved but not met (`INT-045`) |
| Personas and access model defined | ✅ |
| Support matrix and non-functional targets approved | ❌ Unmet — `INT-018` |
| Integration classification complete, no unresolved `none` on a business-critical integration | ⚠️ classified; providers undecided (`INT-005`) |
| Scope baseline signed | ❌ Unmet — `INT-016`, `INT-017`, `INT-024` |

---

### Phase 2 — User Stories & Feature Requirements (the WHAT) → `phase-2/USER-STORIES.md`

#### 2.1 Canonical story format (every story, no exceptions)
By reference: PH2 L33–78.

#### 2.2 Story catalogue (baseline — extended only through approved intake)
Sixteen stories, verbatim from F-US.

**Persona 1 — `US-P1-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P1-013 | As a visitor, I want to create an account, so that the academy can recognise me. | G: on /auth/signup / W: I submit a valid first name, last name, e-mail, phone, password and confirmation / T: the account is created and I am sent to the one-time-code step for that e-mail | P0 | REQ-021 · FEAT-04 | 🔧 signUp | Implemented — `SignUp.tsx` L94–145; the hand-off waits 5 s (`INT-047`) |
| US-P1-014 | As a visitor, I want to be told why my password was refused, so that I can choose a usable one. | G: I submit a password that fails the strength rule / W: the form is validated / T: the password field shows "كلمة المرور ضعيفة. اجعلها أقوى بإضافة حروف كبيرة وأرقام ورموز." and the account is not created | P0 | REQ-022 · FEAT-04 | 🔧 signUp | Implemented — `schema/index.ts` L29–32 |
| US-P1-015 | As a visitor, I want to be told when an e-mail is already registered, so that I do not create a second account. | G: I submit an e-mail that already exists / W: the form is validated / T: the duplicate is reported and the account is not created | P0 | REQ-023 · FEAT-04 | 🔧 signUp | Implemented — `data/mockData.ts` |
| US-P1-016 | As a visitor, I want my phone number checked against the country I picked, so that I do not enter a number the academy cannot call. | G: I pick a country and enter a number / W: the field is validated / T: the number must match that country's expected length and mobile pattern, and the expected length is shown while typing | P0 | REQ-024 · FEAT-04 | 🔧 phoneInput | Implemented — `hooks/usePhoneInput.ts`, `data/authOptions.ts` |
| US-P1-017 | As a visitor, I want to sign in with my e-mail and password, so that I can reach my account. | G: on /auth/login / W: I submit a registered e-mail with the correct password / T: the session is written and the header stops offering registration | P0 | REQ-025 · FEAT-04 | 🔧 login | Implemented — `pages/LoginPage.tsx` |
| US-P1-018 | As a visitor, I want to be told when my credentials are wrong, so that I know to try again. | G: I submit a password that does not match / W: the sign-in is refused / T: the form shows "بيانات الدخول غير صحيحة، يرجى التحقق وإعادة المحاولة" at form level, and no field-level error replaces it | P0 | REQ-026 · FEAT-04 | 🔧 login | Implemented — `pages/LoginPage.tsx` |
| US-P1-019 | As a visitor, I want to confirm my one-time code, so that I know my e-mail is right. | G: on the one-time-code step / W: I submit the code 123456 / T: the step is completed and I am returned to the sign-in screen with my e-mail filled in | P0 | REQ-027, REQ-072 · FEAT-04, FEAT-11 | 🔧 otp | Implemented (verification). **Delivery is Draft** — nothing is sent (`INT-005`) |
| US-P1-020 | As a visitor, I want to reset a password I have forgotten, so that I can get back in. | G: on /auth/forgetpassword / W: I complete the e-mail, code and new-password steps / T: **the new password is stored** and I am returned to the sign-in screen | P0 | REQ-028 · FEAT-04 | 🔧 forgetPassword | **Draft** — `ForgetPassword.tsx` L104–113 sets "done" and returns to sign-in; nothing is written to `mock.users.v1` → `INT-045` |
| US-P1-021 | As a visitor, I want to see how strong my password is while I type it, so that I can improve it before submitting. | G: I type into the password field / W: the value changes / T: the meter shows one of the five levels and lists the requirements that are not yet met | P1 | REQ-029 · FEAT-04 | 🔧 passwordStrength | Implemented — `logic/passwordStrength.ts`, `components/PasswordStrength.tsx` |

**Persona 2 — `US-P2-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-P2-003 | As a signed-in student, I want to stay signed in after a reload, so that I am not asked again. | G: I have signed in / W: I reload any page / T: the header still shows the signed-in state rather than the registration call to action | P0 | REQ-030 · FEAT-04 | 🔧 useAuthState | Implemented — `src/features/landing/hooks/useAuthState.ts` |
| US-P2-004 | As a signed-in student, I want every surface to agree about whether I am signed in, so that the interface never contradicts itself. | G: a session is written or cleared in one tab / W: any surface reads the session / T: they all report the same state, including in the tab that changed it | P0 | REQ-031 · FEAT-04 | 🔧 useCurrentUser | Implemented — `src/features/landing/hooks/useCurrentUser.ts`, `src/lib/storageEvents.ts`; **non-conformant on `/profile`**, whose header is hard-wired to the guest state (`ProfilePage.tsx` L112–113) → `INT-053` (`FEAT-05`) |
| US-P2-015 | As a signed-in student, I want to sign out, so that nobody else using my device can act as me. | G: a session exists / W: I sign out / T: the server session is destroyed, the cookie is cleared, and the header returns to the guest state | P0 | REQ-032 · FEAT-04, FEAT-11 | 🔧 e2e signOut | **Draft** — no sign-out exists (`INT-010`) |

**Cross-persona — `US-X-xxx`**

| ID | Story | Acceptance (Given / When / Then) | Pri | Links | Test | As-built |
|---|---|---|---|---|---|---|
| US-X-008 | As a user, I want the sign-in screens to work with a keyboard and be announced correctly, so that I can sign in without a mouse. | G: on the sign-in screen / W: I tab through it / T: every control takes focus in a sensible order with a visible focus ring; the country list responds to Arrow, Enter, Space, Escape and Tab; the code boxes are announced as "الرقم N"; same for both personas | P0 | REQ-033 · FEAT-04 | 🔧 a11y auth | Implemented, unverified — `components/CountrySelect.tsx`, `OtpInput.tsx` |
| US-X-015 | As a user, I want my session carried in a cookie that scripts on the page cannot read, so that my account cannot be taken over by malicious code. | G: signed in / W: the session is inspected / T: it is an `httpOnly`, `Secure` cookie and `document.cookie` does not contain it; same mechanism for both personas | P0 | REQ-070 · FEAT-04, FEAT-11 | 🔧 e2e sessionCookie | **Draft** (`INT-005`) |
| US-X-016 | As a user, I want repeated failed sign-in attempts to be throttled, so that my password cannot be guessed by brute force. | G: many failed attempts against one account / W: the limit is exceeded / T: further attempts are refused for a defined window and the refusal is the same for a valid and an invalid account; same for both personas | P0 | REQ-073 · FEAT-04, FEAT-11 | 🔧 e2e rateLimit | **Draft** (`INT-011`) |
| US-X-018 | As a user, I want my password never stored in a readable form, so that a leak of the academy's data cannot expose my account anywhere else. | G: I set a password / W: the credential store is inspected / T: only a salted hash exists and no plaintext or reversible form is recoverable; same for both personas | P0 | REQ-071 · FEAT-04, FEAT-11 | 🔧 passwordStorage | **Draft** — `mock.users.v1` stores cleartext (`INT-011`) |

#### 2.3 Per-feature specification
- **Purpose.** Let a visitor create an account, sign in, confirm an e-mail and recover a forgotten password (PH2 L983–984).
- **Related stories.** `US-P1-013`…`021`, `US-P2-003`…`005`, `US-X-008` (and the planned `US-P2-015`, `US-X-015`, `US-X-016`, `US-X-018`).
- **Business rules and validations.** Login method is e-mail only. The password rule is `strong` or `veryStrong` on a five-level ladder (length ≥ 8, lower case, upper case, digit, special). The phone is validated against the selected dial code over 44 countries. The one-time code is the constant `123456`; the resend cooldown is 60 s. A duplicate e-mail is refused with `reason: 'duplicate_email'`. The session blob is `{ email, userId, firstname, lastname }` (PH2 L988–1001). As built, `registerSchema` names three fields differently from the form — `firstName`, `lastName`, `telegramId` against `firstname`, `lastname`, `telegramName` — so those schema rules never surface (`schema/index.ts` L15–19; `SignUp.tsx` L27, L114–118) → `INT-046`.
- **Application flows.** *Main:* `/auth/signup` → validate → register → `/auth/otpverification?email=` → verify → `/auth/login` → session written. *Alternate:* `/auth/forgetpassword` → e-mail → code → new password → sign-in. *Exception:* duplicate e-mail reported; credentials refused at form level (PH2 L1003–1008).
- **Interfaces and dependencies.** Entry points #6–#10; data `auth/data/{mockData,authOptions}.ts`; validation `auth/schema/index.ts`; no integrations — the code is never sent and the password is stored in cleartext (PH2 L1010–1019).
- **Non-functional notes.** OTP boxes labelled `الرقم N`; the password toggle labelled `إظهار كلمة المرور` / `إخفاء كلمة المرور`.
- **Open questions.** `INT-005`, `INT-010`, `INT-011`, `INT-025`, `INT-026`, and `INT-045`…`INT-049` raised here.

#### 2.4 Feature index and sizing
`FEAT-04` — 5 entry points · 1 persona + session · 0 integration buckets · 12 stories · size **L** (PH2 L1321).

#### 2.5 Traceability matrix and coverage

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-021 | US-P1-013 | FEAT-04 | SPEC-04 | `/auth/signup` | 🔧 signUp |
| REQ-022 | US-P1-014 | FEAT-04 | SPEC-04 | `/auth/signup` | 🔧 signUp |
| REQ-023 | US-P1-015 | FEAT-04 | SPEC-04 | `/auth/signup` | 🔧 signUp |
| REQ-024 | US-P1-016 | FEAT-04 | SPEC-04 | `/auth/signup` | 🔧 phoneInput |
| REQ-025 | US-P1-017 | FEAT-04 | SPEC-04 | `/auth/login` | 🔧 login |
| REQ-026 | US-P1-018 | FEAT-04 | SPEC-04 | `/auth/login` | 🔧 login |
| REQ-027 | US-P1-019 | FEAT-04 | SPEC-04 | `/auth/otpverification` | 🔧 otp |
| REQ-028 | US-P1-020 | FEAT-04 | SPEC-04 | `/auth/forgetpassword` | 🔧 forgetPassword |
| REQ-029 | US-P1-021 | FEAT-04 | SPEC-04 | `/auth/signup` | 🔧 passwordStrength |
| REQ-030 | US-P2-003 | FEAT-04 | SPEC-04 | `/` | 🔧 useAuthState |
| REQ-031 | US-P2-004 | FEAT-04 | SPEC-04 | `/` | 🔧 useCurrentUser |
| REQ-033 | US-X-008 | FEAT-04 | SPEC-04 | `/auth/*` | 🔧 a11y auth |
| REQ-032 | US-P2-015 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | `/auth/*` | 🔧 e2e signOut |
| REQ-070 | US-X-015 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | `/auth/*` | 🔧 e2e sessionCookie |
| REQ-071 | US-X-018 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | `/auth/*` | 🔧 passwordStorage |
| REQ-072 | US-P1-019 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | `/auth/otpverification` | 🔧 otp (extended for delivery) |
| REQ-073 | US-X-016 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | `/auth/*` | 🔧 e2e rateLimit |

Rows verbatim from PH2 L1362–1373, L1398 and L1402–1405. Coverage: `/login`, `/auth/login` carry `US-P1-017`, `US-P1-018`, `US-X-008` (PH2 L1455); no orphan story.

**Output rules:** IDs consistent; facts separated from assumptions; unknowns carry an `INT-xxx`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ |
| Every entry point covered | ✅ 5 of 5 |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ on paper; **no test written** — `tests/unit/auth/` is an empty directory |
| Every persona's behaviour stated for every capability | ⚠️ stated; capabilities without a story → `INT-049` |
| All ambiguities listed as `INT-xxx` | ✅ |
| No orphan stories in either direction | ✅ |

---

### Phase 3 — Technical Specification (the HOW we will build) → `phase-3/TECHNICAL-SPEC.md`

#### 3.1 Stack, dependencies & licensing
By reference: PH3 L38–115. Feature delta:

| Capability | Used here | Note |
|---|---|---|---|
| Validation | `zod` 4.1.12 (MIT) | mandated; imported but **not declared** in the manifest → `INT-016` |
| Icons, class merge | `lucide-react`, `clsx` + `tailwind-merge` | mandated |

Selection process and fallback rule: N/A — nothing outside the mandated stack is selected. For the planned server side — password hashing and e-mail delivery — the backend stack decides (PH3 L60–73); the e-mail provider is `Needs confirmation` → `INT-005`.

#### 3.2 Architecture & codebase design
By reference: PH3 L188–548 and the data design PH3 L883–963. Feature delta, as built:
- **Modules.** `src/features/auth/{pages,components,hooks,data,logic,schema,config,type}`.
- **Key abstractions.** `loginSchema` (a discriminated union with one member), `registerSchema`, `forgotPasswordSchema`; `evaluatePassword`; `RegisterResult` — the only closed error type in the app; the two session hooks, owned here and consumed everywhere.
- **State adapters.** `usePhoneInput` (country, dial code, validation), `lib/storageEvents.ts` (same-tab session propagation).
- **Planned server layer** — six auth endpoints on the Spring Boot API and the tables `users`, `sessions`; the one-time code is signed, single-use and never stored (F-SPEC L42–56, L377–382) → **Draft**.
- **Deviation P8 (single source).** `LoginMethod` is declared three times; auth copy is inline → `INT-025`.
- **Deviation P1 (product, not scaffold).** A demo credential list ships in the client bundle (`INT-011`).
- **Diagrams.** By reference: F-SPEC L127–372 (UML, sequence, ERD).

#### 3.3 Per-feature technical specification (SPEC-04 — PH3 L614–626, F-SPEC)

1. **Entry points & access.** Five public routes, no middleware, no guard, no server action. `/login` duplicates `/auth/login` (`INT-026`).
2. **Data & domain model.** `User` (with `password` in cleartext), `Country` (44), `PhoneRule`, `Session`, `RegisterResult`, `PasswordStrength`, `AuthMethod`. Domain functions in `auth/data/mockData.ts`.
3. **Server contracts.** None as built; six planned — register, login, logout, otp, otp/verify, request-reset + reset. **Draft.**
4. **Session & entitlement model.** Principal `{ email, userId, firstname, lastname }` in `localStorage['mock.session.v1']`, written only by `LoginPage`; no expiry, no destroy, fully client-readable. No access rule (`DEC-008`). Enforcement point for the planned version: the Spring Boot session filter.
5. **Integration contracts.** None as built; planned e-mail delivery for the one-time code.
6. **State model per entry point.** Each page: form values, touched flags, per-field errors, submitting, form status; sign-in error is form-level; resend cooldown 60 s.
7. **Content & copy sources.** Validation rules and Arabic messages in `auth/schema/index.ts` (inline); country data in `auth/data/authOptions.ts` with flags from `flagcdn.com`; the demo credential list in `LoginPage`.
8. **Gaps and conflicts.** The nine rows of F-SPEC L113–125 stand. New in this pass: `INT-045` (reset never stores), `INT-046` (schema keys), `INT-047` (5 s delay), `INT-048` (dead branch), `INT-049` (capabilities without a story).

**Output rules:** every statement traces to a story, requirement or decision; gaps routed, never filled.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every `FEAT-xxx` has a `SPEC-xxx` section | ✅ SPEC-04 |
| Entity and entry-point inventories reconcile with Phase 1 | ✅ |
| Every gated capability has a server-side enforcement point | ✅ N/A — no access rule (`DEC-008`); the planned session enforcement point is named |
| Stack, licences and version pins recorded and compliance-checked | ⚠️ `zod` undeclared (`INT-016`); `INT-019` open |
| Zero unexplained gaps | ❌ Unmet — nine existing plus five new |

---

## Decision Intake & Routing (cross-cutting, applies from Phase 2 onward) → `intake/INTAKE-LOG.md`

- **Principles.** LOG L23–31. **Intake form:** LOG L50–68.
- **Question trees by request type.** LOG L85–98, project letters (LOG L33–46); the template's trees differ — `INT-033`.
- **Routing destinations.** LOG L33–46. **Governance rules.** Freeze gates LOG L72–81 (none closed); one line per decision; the Phase 5 orphan check. **Wiring into the other phases.** LOG L208–216.
- Design-review additions (➕) in F-DESIGN are backlog candidates under `INT-012`, `INT-018` and `INT-023`.

**Intake table for FEAT-04.** Existing items: IDs, types, destinations and statuses are carried from LOG L127–157; request texts are condensed — the log's wording governs. New items take the next free numbers.

| INT | Origin | Type | Request | Affects | Destination | Status |
|---|---|---|---|---|---|---|
| INT-005 | existing | C | Choose the remaining providers: database host, e-mail provider, session lifetime | one-time-code delivery, the session store | Phase 1 §6 + Phase 3 §3.1.6 | Open — approach decided (`DEC-007`) |
| INT-010 | existing | A | Add sign-out (and account deletion) | `REQ-032`, `US-P2-015` | Phase 2 §2.3 + Phase 4 §9 | Open |
| INT-011 | existing | C | Set the security baseline: hashing, rate limiting, account deletion, CSRF | `REQ-071`, `REQ-073`; cleartext passwords; demo credentials in the bundle | Phase 1 §11.5 + Phase 5 | Open |
| INT-016 | existing | F | Clean the dependency manifest | `zod` used and undeclared | Phase 3 §3.1 | Open |
| INT-018 | existing | E | Fix the support matrix and the numeric accessibility and performance targets | auth forms | Phase 1 §4 | Open |
| INT-023 | existing | E | Adopt one shared state model and one error taxonomy, and enforce the import bans | no shared dialog, no error taxonomy | Phase 3 §3.2 | Open |
| INT-025 | existing | C | Remove the duplication and decide the copy-externalisation rule | `LoginMethod` ×3, inline auth copy | Phase 3 §3.2.10 | Open |
| INT-026 | existing | B | Decide the fate of `/login` and of the phone / Telegram login scaffolding | two sign-in addresses; `LoginMethod` narrowed | Phase 2 §2.3 + Phase 4 §9 | Open |
| INT-045 | **new** | B | Make the password reset store the new password. `handleResetSubmit` reports success and returns to sign-in; nothing is written to `mock.users.v1`, so the old password keeps working. Not in F-SPEC §8. | `REQ-028`, `US-P1-020`, F-DESIGN L122, INVENTORY 12.1 | Phase 2 — conformance (defect) | Open — recommended default: write through the mock store now and through `POST /api/auth/reset` later |
| INT-046 | **new** | B | Align `registerSchema` with the signup form. The schema's `firstName`, `lastName` and `telegramId` do not exist on the form (`firstname`, `lastname`, `telegramName`), so the name and Telegram rules never surface. Not in F-SPEC §8. | `REQ-021`, INVENTORY 12.2 | Phase 3 — schema conformance | Open — recommended default: rename the schema keys to the form's; keep the 5–32 rule |
| INT-047 | **new** | D | Decide the registration hand-off delay. A successful registration waits a 700 ms simulated request and then a further **5 s** before opening the one-time-code step. | `US-P1-013`, INVENTORY 12.3 | Phase 4 §3 | Open — recommended default: proceed as soon as the simulated request resolves |
| INT-048 | **new** | C | Remove the unreachable `'not_digits'` phone-validation branch, or make `validatePhoneForDial` produce it. | `hooks/usePhoneInput.ts` L35; `data/authOptions.ts` L153; INVENTORY 12.9 | Phase 3 — dead code | Open — recommended default: remove |
| INT-049 | **new** | A | Confirm, or retire, auth capabilities that no approved requirement or story describes: multi-mode auth container, split layout, demo credential disclosure, OTP input behaviour, field primitives, mock backend seam, auth animations. | INVENTORY 4.2–4.4, 4.9, 4.14–4.16 | Phase 1 §9 + Phase 2 — gap-fill | Open — recommended default: keep as built except the disclosure, which `INT-011` retires with the backend |

**Exit criteria:** every request has exactly one destination ✅; zero unclassified ✅; freeze respected ✅; approved scope changes reflected in Phase 1 — N/A, nothing approved.

---

### Phase 4 — UI/UX & Design System → `phase-4/DESIGN-SYSTEM.md`

Tokens, theme set and component map are product-wide (PH4). Feature delta only.

1. **Identity audit** — PH4 L55–159. Delta: the split layout's brand panel repeats the academy identity from `src/lib/academy.ts`.
2. **Audience & goal alignment** — PH4 L161–175. Delta: one system; the flows are persona 1's; no persona-specific density.
3. **Theming strategy** — PH4 L177–207. Delta: none specific.
4. **Design tokens** — PH4 L209–251. Delta: none specific.
5. **Component mapping** — PH4 L253–297. Delta (F-DESIGN L90–107): `Input`, `Button`, `CountrySelect`, `PhoneInput`, `OtpInput`, `PasswordStrength`, `AuthSplitLayout`, inline form error; no toast. The demo-credential disclosure must go before the backend lands (`INT-011`). No sign-out control exists (`INT-010`).
6. **Platform adaptation rules** — PH4 L299–315. Delta: the split layout collapses to one column on narrow screens.
7. **Assets & fonts** — PH4 L317–330. Delta: country flags come from `flagcdn.com` — an external asset.
8. **Accessibility & localisation** — PH4 L332–357. Delta (F-DESIGN L168–199, none verified by a scan): `autocomplete` tokens, `inputmode`, `spellcheck={false}`, focus-first-error, the combobox ARIA pattern and status regions are missing or unverified; OTP boxes and the country trigger below 44 px.
9. **Surface states and how errors are shown** — PH4 L359–402. Field error under the field with `aria-invalid` / `aria-describedby`; form error as a summary above the fields, `role="alert"`; focus does not move to the first error (F-DESIGN L137–150).
10. **Design proof** — PH4 L405–424. The auth screens are not proof surfaces; no snapshot, no scan → `INT-009`, `INT-014`.

**Exit criteria:**

| Criterion | State |
|---|---|
| Token layer implemented | ✅ (`INT-012`) |
| Proof surfaces correct in every theme and direction | N/A — not a proof surface |
| Tokens and component map approved | ❌ Unmet — `INT-012` |
| Every entry point has a state × error-place × persona row, every gap marked | ✅ states designed for every story (F-DESIGN L111–133); focus-first-error gap → `INT-018` |
| The shared state components are built | ❌ Unmet — `INT-023` |

---

### Phase 5 — Verification & Acceptance → `phase-5/VERIFICATION-REPORT.md`

- **Sources of truth.** PH5 L39–52; F-REQ, F-SPEC, F-US, F-DESIGN; the implementation; the backend does not exist.
- **Conformance matrix** (PH5 L99–111 and L149–177, with this pass's corrections):

| REQ | Story | Verdict | Evidence | Gap |
|---|---|---|---|---|
| REQ-021 | US-P1-013 | 🟡 Implemented, unverified | `pages/SignUp.tsx` | no test |
| REQ-022 | US-P1-014 | 🟡 Implemented, unverified | `auth/schema/index.ts` | no test |
| REQ-023 | US-P1-015 | 🟡 Implemented, unverified | `auth/data/mockData.ts` | no test |
| REQ-024 | US-P1-016 | 🟡 Implemented, unverified | `auth/hooks/usePhoneInput.ts` | no test |
| REQ-025 | US-P1-017 | 🟡 Implemented, unverified | `pages/LoginPage.tsx` | no test |
| REQ-026 | US-P1-018 | 🟡 Implemented, unverified | `pages/LoginPage.tsx` | no test |
| REQ-027 | US-P1-019 | 🟡 Implemented, unverified | `pages/OtpVerification.tsx` | code never delivered (`INT-005`) |
| REQ-028 | US-P1-020 | 🔴 **Not as approved** | `pages/ForgetPassword.tsx` L104–113 | `INT-045`; no test |
| REQ-029 | US-P1-021 | 🟡 Implemented, unverified | `auth/logic/passwordStrength.ts` | no test |
| REQ-030 | US-P2-003 | 🟡 Implemented, unverified | `landing/hooks/useAuthState.ts` | no test |
| REQ-031 | US-P2-004 | 🟡 Implemented, unverified — **does not hold on `/profile`** | `landing/hooks/useCurrentUser.ts`, `src/lib/storageEvents.ts`; `ProfilePage.tsx` L112–113 | `INT-053` (`FEAT-05`); no test |
| REQ-033 | US-X-008 | 🟡 Implemented, unverified | `components/CountrySelect.tsx`, `OtpInput.tsx` | no test, no scan |
| REQ-032 | US-P2-015 | 🔧 Planned | — | `INT-010` |
| REQ-070 | US-X-015 | 🔧 Planned | — | `INT-005` |
| REQ-071 | US-X-018 | 🔧 Planned | cleartext in `mock.users.v1` | `INT-011` |
| REQ-072 | US-P1-019 | 🔧 Planned | `MOCK_OTP = '123456'` | `INT-005` |
| REQ-073 | US-X-016 | 🔧 Planned | — | `INT-011` |

- **Definition of Done for FEAT-04** (PH5 L192): lint ✅ · typecheck ✅ · unit ❌ · visual ❌ · accessibility scan ❌ · licence ✅ · migration n/a → **Not done**.
- **Machine-checked evidence.** Story-driven E2E: none. Persona matrix test: none. Contract replay: none (the planned auth endpoints have no fixtures). Analytics diff: N/A. Accessibility gate: none. Visual regression: none. Performance gate: none.
- **Dependency verification.** `zod` undeclared (`INT-016`); advisory record absent (`INT-019`).
- **Capability verification.** The flows are confirmed by reading the code only.
- **State-transition verification.** idle → submitting → success / error by inspection; no offline path.
- **Security and privacy verification.** Cleartext passwords, client-readable session, credentials in the bundle, no rate limiting (`INT-011`, `INT-005`).
- **Discoverability verification.** Auth routes carry no `noindex` (PH1 L803).
- **Content verification.** Inline copy; messages match the approved strings in `schema/index.ts` L30 (`INT-025`).
- **Accessibility conformance review.** Not performed.
- **Intake check.** All `INT-xxx` cited here have a destination.

**Exit criteria:**

| Criterion | State |
|---|---|
| Every requirement, story and specification verified with machine-checked evidence | ❌ Unmet — 0 of 17 |
| Traceability matrix has no orphans | ✅ |
| Every release blocker clear | ❌ Unverified — security and accessibility on a core journey (`INT-011`) |
| Intake log has no unclassified request | ✅ |

---

### Roles & Risk Register (summary)

- **Roles.** All roles collapse onto the human owner (LOG L102–117; `INT-016`); a security owner is named by the template but not by the project.
- **Top risks for FEAT-04:**
  - Security and privacy exposure — cleartext passwords, a client-readable session, credentials shipped in the bundle, no rate limiting (`INT-011`, `INT-005`).
  - Transaction or entitlement failure — the reset flow reports success without changing the password (`INT-045`).
  - Building on an assumption — the plan's gap list omits four defects the code contains (`INT-045`…`INT-048`).
  - A provider with no credible path found late — e-mail delivery is undecided (`INT-005`).
  - Conformance verified by humans only — no test, snapshot or scan (`INT-009`, `INT-014`).

**For FEAT-04 the five auth pages are built and mounted, but they authenticate no one: passwords are cleartext, the code is a constant, sign-out does not exist, and the reset flow never stores the new password. Each is routed with the nine existing intake items; none is decided here.**
