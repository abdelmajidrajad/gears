# FEAT-04 — Authentication — user stories

**16 stories.** 9 for persona 1, 3 for persona 2, 4 cross-persona.
12 `Implemented` (frontend as built) · 4 `Planned` (need the backend).
**Derived from:** `plans/phase-2/USER-STORIES.md` §2.2 · `plans/phase-1/REQUIREMENTS.md` §9

```
US-P1-013
Story:      As a visitor, I want to create an account, so that the academy can recognise me.
Rules:      1 capability per story
Acceptance: Given I am on /auth/signup, When I submit a valid first name, last name, e-mail, phone, password and confirmation, Then the account is created and I am sent to the one-time-code step for that e-mail.
Links:      REQ-021 · FEAT-04 · 🔧 tests/unit/features/auth/signUp.test.tsx › creates an account from a valid form
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-014
Story:      As a visitor, I want to be told why my password was refused, so that I can choose a usable one.
Rules:      1 capability per story
Acceptance: Given I submit a password that fails the strength rule, When the form is validated, Then the password field shows "كلمة المرور ضعيفة. اجعلها أقوى بإضافة حروف كبيرة وأرقام ورموز." and the account is not created.
Links:      REQ-022 · FEAT-04 · 🔧 tests/unit/features/auth/signUp.test.tsx › rejects a weak password with the approved message
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-015
Story:      As a visitor, I want to be told when an e-mail is already registered, so that I do not create a second account.
Rules:      1 capability per story
Acceptance: Given I submit an e-mail that already exists, When the form is validated, Then the duplicate is reported and the account is not created.
Links:      REQ-023 · FEAT-04 · 🔧 tests/unit/features/auth/signUp.test.tsx › reports a duplicate e-mail
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-016
Story:      As a visitor, I want my phone number checked against the country I picked, so that I do not enter a number the academy cannot call.
Rules:      1 capability per story
Acceptance: Given I pick a country and enter a number, When the field is validated, Then the number must match that country's expected length and mobile pattern, and the expected length is shown while typing.
Links:      REQ-024 · FEAT-04 · 🔧 tests/unit/features/auth/phoneInput.test.tsx › validates the number against the selected country
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-017
Story:      As a visitor, I want to sign in with my e-mail and password, so that I can reach my account.
Rules:      1 capability per story
Acceptance: Given I am on /auth/login, When I submit a registered e-mail with the correct password, Then the session is written and the header stops offering registration.
Links:      REQ-025 · FEAT-04 · 🔧 tests/unit/features/auth/login.test.tsx › signs in and writes the session
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-018
Story:      As a visitor, I want to be told when my credentials are wrong, so that I know to try again.
Rules:      1 capability per story
Acceptance: Given I submit a password that does not match, When the sign-in is refused, Then the form shows "بيانات الدخول غير صحيحة، يرجى التحقق وإعادة المحاولة" at form level, and no field-level error replaces it.
Links:      REQ-026 · FEAT-04 · 🔧 tests/unit/features/auth/login.test.tsx › shows the form-level error for invalid credentials
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-019
Story:      As a visitor, I want to confirm my one-time code, so that I know my e-mail is right.
Rules:      1 capability per story
Acceptance: Given I am on the one-time-code step, When I submit the code 123456, Then the step is completed and I am returned to the sign-in screen with my e-mail filled in.
Links:      REQ-027, REQ-072 · FEAT-04, FEAT-11 · 🔧 tests/unit/features/auth/otp.test.tsx › verifies the one-time code
Priority:   P0 must-ship
Status:     Implemented (frontend) — the **delivery** half is `Planned` with REQ-072
```

```
US-P1-020
Story:      As a visitor, I want to reset a password I have forgotten, so that I can get back in.
Rules:      1 capability per story
Acceptance: Given I am on /auth/forgetpassword, When I complete the e-mail, code and new-password steps, Then the new password is stored and I am returned to the sign-in screen.
Links:      REQ-028 · FEAT-04 · 🔧 tests/unit/features/auth/forgetPassword.test.tsx › resets the password through the three-step flow
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-021
Story:      As a visitor, I want to see how strong my password is while I type it, so that I can improve it before submitting.
Rules:      1 capability per story
Acceptance: Given I type into the password field, When the value changes, Then the meter shows one of the five levels and lists the requirements that are not yet met.
Links:      REQ-029 · FEAT-04 · 🔧 tests/unit/features/auth/passwordStrength.test.tsx › reports the strength level and the unmet requirements
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P2-003
Story:      As a signed-in student, I want to stay signed in after a reload, so that I am not asked again.
Rules:      1 capability per story
Acceptance: Given I have signed in, When I reload any page, Then the header still shows the signed-in state rather than the registration call to action.
Links:      REQ-030 · FEAT-04 · 🔧 tests/unit/features/landing/useAuthState.test.tsx › reports the signed-in state after a reload
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-004
Story:      As a signed-in student, I want every surface to agree about whether I am signed in, so that the interface never contradicts itself.
Rules:      1 capability per story
Acceptance: Given a session is written or cleared in one tab, When any surface reads the session, Then they all report the same state, including in the tab that changed it.
Links:      REQ-031 · FEAT-04 · 🔧 tests/unit/features/landing/useCurrentUser.test.tsx › reports the same session state to every subscriber
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-015
Story:      As a signed-in student, I want to sign out, so that nobody else using my device can act as me.
Rules:      1 capability per story
Acceptance: Given a session exists, When I sign out, Then the server session is destroyed, the cookie is cleared, and the header returns to the guest state. (Needs FEAT-11 — there is no sign-out today.)
Links:      REQ-032 · FEAT-04, FEAT-11 · 🔧 tests/e2e/auth/signOut.spec.ts › destroys the session and returns to the guest state
Priority:   P0 must-ship
Status:     Planned
```

```
US-X-008
Story:      As a user, I want the sign-in screens to work with a keyboard and be announced correctly, so that I can sign in without a mouse.
Rules:      1 capability per story
Acceptance: Given I am on the sign-in screen, When I tab through it, Then every control takes focus in a sensible order with a visible focus ring; and the country list responds to Arrow, Enter, Space, Escape and Tab; and the code boxes are announced as "الرقم N". For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-033 · FEAT-04 · 🔧 a11y/auth/auth.spec.ts › has no keyboard traps and announces the code boxes
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-015
Story:      As a user, I want my session carried in a cookie that scripts on the page cannot read, so that my account cannot be taken over by malicious code.
Rules:      1 capability per story
Acceptance: Given I am signed in, When the session is inspected, Then it is an `httpOnly`, `Secure` cookie and `document.cookie` does not contain it. For a visitor and for a signed-in student the mechanism is the same. (Needs FEAT-11.)
Links:      REQ-070 · FEAT-04, FEAT-11 · 🔧 tests/e2e/auth/sessionCookie.spec.ts › sets an httpOnly session cookie
Priority:   P0 must-ship
Status:     Planned
```

```
US-X-016
Story:      As a user, I want repeated failed sign-in attempts to be throttled, so that my password cannot be guessed by brute force.
Rules:      1 capability per story
Acceptance: Given many failed attempts against one account, When the limit is exceeded, Then further attempts are refused for a defined window and the refusal is the same for a valid and an invalid account. For a visitor and for a signed-in student the outcome is the same. (Needs FEAT-11.)
Links:      REQ-073 · FEAT-04, FEAT-11 · 🔧 tests/e2e/auth/rateLimit.spec.ts › throttles repeated failed attempts
Priority:   P0 must-ship
Status:     Planned
```

```
US-X-018
Story:      As a user, I want my password never stored in a readable form, so that a leak of the academy's data cannot expose my account anywhere else.
Rules:      1 capability per story
Acceptance: Given I set a password, When the credential store is inspected, Then only a salted hash exists and no plaintext or reversible form is recoverable. For a visitor and for a signed-in student the outcome is the same. (Needs FEAT-11 — today `mock.users.v1` stores cleartext.)
Links:      REQ-071 · FEAT-04, FEAT-11 · 🔧 tests/unit/features/auth/passwordStorage.test.tsx › stores only a salted hash
Priority:   P0 must-ship
Status:     Planned
```

## Cross-feature awareness

This unit is the **hub** of the persona model: four other units read its principal, and
one writes its session.

| This unit's story | Touches | The sibling story it must stay consistent with |
|---|---|---|
| `US-P1-013` (registration) | **FEAT-01 Landing** | `US-P1-004` — the CTA lands on `/auth/signup`, which is this unit's page |
| `US-P1-017`, `US-P2-003`, `US-P2-004` (sign in, session) | **FEAT-01**, **FEAT-05**, **FEAT-06** | `US-P2-005` (header), `US-P2-017` (dashboard binding), `US-X-014` (cart merge) |
| `US-P1-018` (invalid credentials) | **FEAT-11 Platform** | `US-X-016` — the same refusal must be rate-limited and identical for valid and invalid accounts |
| `US-P1-019` (the code) | **FEAT-11 Platform** | `US-O-002` — the delivery provider is the platform's e-mail integration |
| `US-P2-015` (sign out) | **FEAT-01**, **FEAT-06** | `US-P2-005` — the header returns to the guest state; the merged cart must survive the sign-out |
| `US-X-015` (httpOnly cookie) | **FEAT-11**, **FEAT-03** | `US-X-017` — the server must then be able to authorise from it (`REQ-084`) |
| `US-X-016` (rate limiting) | **FEAT-11** | `US-X-019` — headers and CSRF are the same platform contract |
| `US-X-018` (password hashing) | **FEAT-11** | `US-O-002` — secrets management covers the hash salt and pepper |
| `US-X-008` (keyboard & screen reader) | **FEAT-09 Theming** | `US-X-013` — the auth layout must render in all four theme combinations |

**Inbound:** FEAT-01 sends visitors here; FEAT-03, FEAT-05 and FEAT-06 consume this
unit's principal and session.

## Coverage

| REQ | Story | Test | Table |
|---|---|---|---|
| REQ-021 | US-P1-013 | 🔧 signUp | `users` |
| REQ-022 | US-P1-014 | 🔧 signUp | — |
| REQ-023 | US-P1-015 | 🔧 signUp | `users` (unique constraint) |
| REQ-024 | US-P1-016 | 🔧 phoneInput | — |
| REQ-025 | US-P1-017 | 🔧 login | `sessions` |
| REQ-026 | US-P1-018 | 🔧 login | — |
| REQ-027 | US-P1-019 | 🔧 otp | — (the code is not stored) |
| REQ-028 | US-P1-020 | 🔧 forgetPassword | `users` |
| REQ-029 | US-P1-021 | 🔧 passwordStrength | — |
| REQ-030 | US-P2-003 | 🔧 useAuthState | `sessions` |
| REQ-031 | US-P2-004 | 🔧 useCurrentUser | `sessions` |
| REQ-032 | US-P2-015 | 🔧 e2e signOut | `sessions` |
| REQ-033 | US-X-008 | 🔧 a11y auth | — |
| REQ-070 | US-X-015 | 🔧 e2e sessionCookie | `sessions` |
| REQ-071 | US-X-018 | 🔧 passwordStorage | `users.password_hash` |
| REQ-072 | US-P1-019 | 🔧 otp (extended) | — (signed, single-use) |
| REQ-073 | US-X-016 | 🔧 e2e rateLimit | `sessions.ip` |

**Database tables touched:** `users`, `sessions` — defined in
`plans/phase-3/DATABASE-DESIGN.md` §3.1–§3.2.

## Open questions

`INT-005` — the remaining providers (e-mail provider, session lifetime); the approach is
**decided** (`DEC-007`: a separate Spring Boot API owns the session) · `INT-010` — sign-out
· `INT-011` — the cleartext passwords and the in-bundle credential list · `INT-026` — the
duplicate `/login` route and the dead phone/Telegram login scaffolding · `INT-025` —
inline auth copy.
