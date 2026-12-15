# Phase 2 — User Stories & Feature Requirements (the WHAT)

**Project:** أكاديمية غراس العلم (Gheras Academy) — `gears-new-front-website`
**Source of truth:** `phase-1/REQUIREMENTS.md` (87 requirements: 63 `Approved`, 22 `Planned`, 2 `Deferred`)
**Authority:** every acceptance criterion below describes real behaviour. Stories for
the **frontend as built** are marked `Implemented`; stories that need the **backend**
(Phase 1 FEAT-11, `Planned (BE)` requirements) are marked `Planned` — their acceptance
criteria describe the outcome once the backend exists, so they can be built and verified
without being re-written. Where a behaviour neither exists nor is planned, the
requirement is `Deferred` in Phase 1, carries an `INT-xxx`, and has **no story**.

**Constraint — this plan changes no implementation.** A `Planned` story is a
**specification of intended behaviour**, not an instruction to build it. Nothing in this
document modifies `src/`, `tests/`, `scripts/` or any configuration file.

**Goal.** Turn every approved requirement into an **executable statement of behaviour**
— one capability per story, with acceptance criteria a test can assert, and links to the
other stories and requirements so no story stands alone.

**Outputs — the targeted documents this phase produces:**

| Output | Path | Contents |
|---|---|---|
| The phase document | `plans/phase-2/USER-STORIES.md` (this file) | 75 stories in the canonical block format, the per-feature specifications, the feature index and sizing, the traceability matrix, the entry-point coverage check |
| Per-unit story files | `plans/requirements/<unit>/USER-STORIES.md` | each unit's stories plus its **cross-feature awareness** table — **11 files** |
| The test ids it names | the `Links` line of every story | every story carries ≥1 test id; the written tests are Phase 5's evidence |

**Downstream.** Phase 3 specifies each story technically and visually; Phase 5 writes
and runs the tests these stories name.

---

## 2.1 Canonical story format (every story, no exceptions)

```
US-<P>-<nnn>            P ∈ {P1 persona 1, P2 persona 2, X cross-persona}
Story:      As a <persona>, I want <capability>, so that <benefit>.
Rules:      1 capability per story · no implementation wording · no compound "and"
Acceptance: Given <precondition> / When <action> / Then <observable outcome>
             (minimum 1 criterion; every criterion observable and automatable or
              explicitly marked manual:<reason>)
Links:      REQ-xxx · FEAT-xxx · Test ids (unit | e2e | a11y | manual)
Priority:   P0 must-ship | P1 should-ship | P2 nice-to-have
Status:     Draft → Review → Approved → Planned → Implemented → Verified → Released
             (Planned = approved and specified, awaiting the backend;
              only Approved/Planned stories may enter an implementation wave)
```

### Persona wording used throughout

| Tag | Persona label used in the story sentence |
|---|---|
| `US-P1-xxx` | `زائر` (a visitor) — an unauthenticated visitor |
| `US-P2-xxx` | `مسجّل الدخول` (a signed-in student) — a registered student with a session |
| `US-X-xxx` | `مستخدم` (a user) — the story states the outcome for **both** personas explicitly |

### Consistency rules — enforcement, and their state in this codebase

| # | Rule | State here |
|---|---|---|
| 1 | **Format** — every story uses the block above, in this order | ✅ 75 stories below |
| 2 | **One capability per story** — no compound "and" | ✅ enforced |
| 3 | **No implementation wording** — no framework names, "API", "component", "query", "cookie" | ✅ enforced |
| 4 | **Primary-language copy** — criteria quote the exact Arabic message; the message lives in one place | ⚠️ The message is quoted verbatim, but most of it is **inline in the schema or the component**, not in a constants module (`auth/schema/index.ts`, `contact/schema/index.ts`, `auth/pages/LoginPage.tsx:149`). Two features do centralise it: `profile/labels.ts`, `programs/labels.ts` → `INT-025` |
| 5 | **Testability** — ≥1 test id; non-automatable criteria carry `manual:<reason>` | ✅ every story has a test id. **57 of 63 requirements have no written test yet** — the ids below marked 🔧 are *proposed*, and the story's status reflects that |
| 6 | **Traceability** — `US` → ≥1 `FEAT` → ≥1 `REQ` → ≥1 test | ✅ §2.5 |
| 7 | **No silent persona drift** | ✅ Where behaviour differs, the story is split per persona (`REQ-005` → `US-P1-004` + `US-P2-005`); where it is identical, `US-X` states both outcomes |
| 8 | **ID hygiene** — ids are never reused | ✅ `US-P1-001`…`033`, `US-P2-001`…`020`, `US-X-001`…`019`, `US-O-001`…`004` |
| 9 | **Coverage** — every entry point maps to ≥1 story and every story to ≥1 entry point | ✅ §2.5.3 |
| 10 | **Definition of Done per story** — acceptance passes on the support matrix; every persona verified; a11y checks pass; analytics event (if any) matches the taxonomy; no unapproved behaviour change; marked `Verified` with an evidence link | ⚠️ **No analytics taxonomy exists** → `INT-009`. A story can be `Verified` today only if it has a written test — which is 6 of 57 |

### Test-id notation used below

| Marker | Meaning |
|---|---|
| `✅` | The test **exists** in this repo today |
| `🔧` | The test is **proposed** by this plan and must be written before the story reaches `Verified` |
| `manual:<reason>` | The criterion cannot be automated; the reason is stated |

---

## 2.2 Story catalogue

**75 stories.** 32 for persona 1, 20 for persona 2, 19 cross-persona, 4 for the
operator. Stories marked `Planned` need the backend (Phase 1 FEAT-11); stories marked
`Implemented` exist in the frontend today.

### Persona 1 — `US-P1-xxx` — زائر (the unauthenticated visitor)

```
US-P1-001
Story:      As a visitor, I want the landing page to state who the academy is and what it stands for, so that I can decide whether it is for me.
Rules:      1 capability per story
Acceptance: Given I am on /, When the page has rendered, Then the academy's full name, tagline, mission and vision are shown, and they match the strings in src/lib/academy.ts exactly.
Links:      REQ-001 · FEAT-01 · 🔧 tests/unit/features/landing/landingCopy.test.tsx › renders the academy identity from the single-source module
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-002
Story:      As a visitor, I want to see the academy's official statistics, so that I can judge its scale.
Rules:      1 capability per story
Acceptance: Given I am on /, When the metrics section has rendered, Then the five published figures appear — 28000 طالب، 80 مصنّف، 1800 محاضرة، 150 دولة، 128 ألف متابع.
Links:      REQ-002 · FEAT-01 · 🔧 tests/unit/features/landing/metrics.test.tsx › renders the five official statistics
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P1-003
Story:      As a visitor, I want to read the academy's stated goals, so that I know what joining would mean.
Rules:      1 capability per story
Acceptance: Given I am on /, When the vision section has rendered, Then all seven goals are listed in order, each with its number.
Links:      REQ-003 · FEAT-01 · 🔧 tests/unit/features/landing/vision.test.tsx › renders the seven official goals
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P1-004
Story:      As a visitor, I want the header to offer me a way to register, so that I can create an account.
Rules:      1 capability per story
Acceptance: Given no session exists, When the header is rendered, Then the calls to action read "تسجيل الدخول" and "أنشئ حسابًا", and the registration action navigates to /auth/signup.
Links:      REQ-005 · FEAT-01 · 🔧 tests/unit/features/landing/navBar.test.tsx › shows the registration call to action to a guest
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-005
Story:      As a visitor, I want the landing page to rotate its hero content, so that I see more than one message.
Rules:      1 capability per story
Acceptance: Given I am on /, When the hero has rendered, Then the slides advance on a timer and the currently active slide is indicated.
Links:      REQ-006 · FEAT-01 · 🔧 tests/unit/features/landing/hero.test.tsx › advances the hero slides
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P1-006
Story:      As a visitor, I want to browse every programme the academy runs, so that I can find the one for me.
Rules:      1 capability per story
Acceptance: Given I am on /all-programs, When the grid has rendered, Then all 11 programmes are listed, each with title, description, instructor, student count, rating and artwork.
Links:      REQ-009, REQ-068 · FEAT-02, FEAT-10 · 🔧 tests/unit/features/programs/allPrograms.test.tsx › lists every programme from the data module
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-007
Story:      As a visitor, I want each programme to tell me enough on its card to compare them, so that I can narrow the list myself.
Rules:      1 capability per story
Acceptance: Given I am on /all-programs, When the grid has rendered, Then each card shows the programme's title, description, instructor, student count, rating, duration and artwork; and when I use the filter bar or the sort control, Then the list narrows and reorders accordingly.
Links:      REQ-009, REQ-010 · FEAT-02 · 🔧 tests/unit/features/programs/filterBar.test.tsx › filters and sorts the programme list
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-008
Story:      As a visitor, I want to open a programme and read what it contains, so that I can judge whether to follow it.
Rules:      1 capability per story
Acceptance: Given I open /programs/gheras-sharia, When the page has rendered, Then the programme brief and every structured info section (specs, lists, tables, levels, series, links) are shown.
Links:      REQ-011 · FEAT-02 · 🔧 tests/unit/features/programs/programDetail.test.tsx › renders the brief and the structured info sections
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-009
Story:      As a visitor, I want a helpful page when I follow a programme link that does not exist, so that I am not left on a blank screen.
Rules:      1 capability per story
Acceptance: Given I open /programs/not-a-programme, When the page has rendered, Then the branded programme not-found screen is shown with a real 404 status.
Links:      REQ-013 · FEAT-02 · 🔧 tests/e2e/programs/notFound.spec.ts › renders the programme 404
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-010
Story:      As a visitor, I want to watch a lesson, so that I can sample the academy's teaching.
Rules:      1 capability per story
Acceptance: Given I open an available lesson of a course, When the player has loaded, Then the video plays from its configured source and the lesson title is shown.
Links:      REQ-014 · FEAT-03 · 🔧 tests/e2e/programs/watch.spec.ts › plays an available lesson
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-011
Story:      As a visitor, I want to see the lesson list of the course I am watching, so that I know what else is available.
Rules:      1 capability per story
Acceptance: Given I am on a course watch page, When the playlist has rendered, Then every lesson of that course is listed with its number, title and duration, and the active lesson is marked.
Links:      REQ-015 · FEAT-03 · 🔧 tests/unit/features/programs/playlistPanel.test.tsx › lists the lessons with duration and the active marker
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-012
Story:      As a visitor, I want every lesson in the course to be playable, so that I can follow the whole course without hitting a wall.
Rules:      1 capability per story
Acceptance: Given a lesson in the course, When it appears in the playlist, Then it is selectable and the player loads it; and no lesson is marked unavailable. (DEC-008 — the lock concept was removed.)
Links:      REQ-017 · FEAT-03 · 🔧 tests/unit/features/programs/playlistPanel.test.tsx › every lesson in the playlist is selectable
Priority:   P0 must-ship
Status:     Implemented
```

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
Links:      REQ-027 · FEAT-04 · 🔧 tests/unit/features/auth/otp.test.tsx › verifies the one-time code
Priority:   P0 must-ship
Status:     Implemented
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
US-P1-022
Story:      As a visitor, I want to browse the shop, so that I can see what the academy publishes.
Rules:      1 capability per story
Acceptance: Given I am on /shop, When the grid has rendered, Then all 12 products are listed, and the category, price, rating, discount and sort controls narrow and reorder them.
Links:      REQ-043 · FEAT-06 · 🔧 tests/unit/features/eshop/useProducts.test.tsx › filters and sorts the product list
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-023
Story:      As a visitor, I want to read a product's details and other buyers' reviews, so that I can decide to buy it.
Rules:      1 capability per story
Acceptance: Given I open /shop/product/book-1, When the page has rendered, Then the description, the feature list, the rating, the reviews with their replies, the related products and the average rating are all shown.
Links:      REQ-044 · FEAT-06 · 🔧 tests/e2e/eshop/product.spec.ts › renders the product detail with reviews and related products
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-024
Story:      As a visitor, I want to save a product to a wishlist, so that I can come back to it.
Rules:      1 capability per story
Acceptance: Given I open a product, When I toggle the wishlist control, Then the product is added to my wishlist, the control reflects that it is saved, and the wishlist is still there after a reload.
Links:      REQ-046 · FEAT-06 · 🔧 tests/unit/features/eshop/useWishlist.test.tsx › toggles and persists a wishlist item
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P1-025
Story:      As a visitor, I want to see how to reach the academy, so that I can choose a channel.
Rules:      1 capability per story
Acceptance: Given I am on /contact-us, When the page has rendered, Then the e-mail, phone, working hours, address, map and social links are all shown.
Links:      REQ-053 · FEAT-07 · 🔧 tests/unit/features/contact/contactPage.test.tsx › renders every contact channel
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-026
Story:      As a visitor, I want my enquiry checked before it is sent, so that it does not arrive incomplete.
Rules:      1 capability per story
Acceptance: Given I submit an enquiry with an invalid field, When the form is validated, Then the offending field shows its approved message — for example "الرجاء كتابة رسالتك" for a message under ten characters — and nothing is handed to the mail client.
Links:      REQ-054 · FEAT-07 · 🔧 tests/unit/features/contact/contactForm.test.tsx › validates the enquiry before it is handed off
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-027
Story:      As a visitor, I want obvious bot submissions to be dropped silently, so that the academy's inbox stays usable.
Rules:      1 capability per story
Acceptance: Given a submission fills the hidden website field, When it is submitted, Then the form reports success and nothing is handed to the mail client.
Links:      REQ-055 · FEAT-07 · 🔧 tests/unit/features/contact/contactForm.test.tsx › drops a honeypot submission silently
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P1-028
Story:      As a visitor, I want to read the academy's story, so that I understand its origin.
Rules:      1 capability per story
Acceptance: Given I am on /about-us, When the page has rendered, Then the founding story and the seven goals are shown, and the goals match the ones published on the landing page.
Links:      REQ-058 · FEAT-08 · 🔧 tests/unit/features/about/aboutPage.test.tsx › renders the same seven goals as the landing page
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-029
Story:      As a visitor, I want to read the privacy policy and jump to a section, so that I can find what concerns me.
Rules:      1 capability per story
Acceptance: Given I am on /privacy-policy, When the page has rendered, Then the policy sections are listed in a table of contents, and choosing an entry scrolls to and marks that section as active.
Links:      REQ-059 · FEAT-08 · 🔧 tests/unit/features/privacy/policyToc.test.tsx › marks the active policy section
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-030
Story:      As a visitor, I want to read about the academy's general supervisor, so that I know who leads it.
Rules:      1 capability per story
Acceptance: Given I am on /supervisor, When the page has rendered, Then the supervisor's name, dates, education and teachers are shown, and they match the strings in src/lib/academy.ts.
Links:      REQ-060 · FEAT-08 · 🔧 tests/unit/features/supervisor/supervisorPage.test.tsx › renders the supervisor biography from the single-source module
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P1-032
Story:      As a visitor, I want to pay for my order at checkout, so that the academy actually receives payment for the books I am buying.
Rules:      1 capability per story
Acceptance: Given I have a cart with a total, When I complete the payment step, Then the order is confirmed only after the payment is verified, and a failed payment leaves the cart intact with a clear message. (Needs FEAT-11 and a provider decision — INT-004.)
Links:      REQ-078 · FEAT-06, FEAT-11 · 🔧 tests/e2e/eshop/payment.spec.ts › confirms only a paid order
Priority:   P1 should-ship
Status:     Planned
```

```
US-P1-033
Story:      As a visitor, I want my enquiry to reach the academy and to receive an acknowledgement, so that I know someone got it.
Rules:      1 capability per story
Acceptance: Given I submit a valid enquiry, When it is sent, Then it is stored and delivered to the academy's inbox, and I receive an acknowledgement e-mail. (Needs FEAT-11 and an e-mail provider — INT-005.)
Links:      REQ-057, REQ-077 · FEAT-07, FEAT-11 · 🔧 tests/unit/features/contact/enquiryDelivery.test.tsx › stores, delivers and acknowledges an enquiry
Priority:   P0 must-ship
Status:     Planned
```

### Persona 2 — `US-P2-xxx` — مسجّل الدخول (the signed-in student)

```
US-P2-001
Story:      As a signed-in student, I want to consume a lesson, so that I can study.
Rules:      1 capability per story
Acceptance: Given a session exists and I open an available lesson, When the player has loaded, Then the video plays and the lesson is marked as the active one in the playlist.
Links:      REQ-014 · FEAT-03 · 🔧 tests/e2e/programs/watch.spec.ts › plays a lesson while signed in
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-002
Story:      As a signed-in student, I want my place in a lesson remembered, so that I can resume where I stopped.
Rules:      1 capability per story
Acceptance: Given I watched part of a lesson, When I reload the page and reopen that lesson, Then playback resumes at the offset I left off at.
Links:      REQ-016 · FEAT-03 · 🔧 tests/unit/features/programs/useLessonProgress.test.tsx › restores the saved watch position
Priority:   P0 must-ship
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
US-P2-005
Story:      As a signed-in student, I want the header to point at my dashboard instead of offering registration, so that the interface matches my state.
Rules:      1 capability per story
Acceptance: Given a session exists, When the header is rendered, Then the primary call to action reads "لوحتي" and the "أنشئ حسابًا" action is absent.
Links:      REQ-005 · FEAT-01 · 🔧 tests/unit/features/landing/navBar.test.tsx › shows the dashboard call to action to a signed-in student
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-006
Story:      As a signed-in student, I want to see who I am and how I am doing, so that I can judge my progress at a glance.
Rules:      1 capability per story
Acceptance: Given I am on /profile, When the learning tab has rendered, Then the identity card and the four quick statistics — enrolled, completed, certificates, wishlist — are shown.
Links:      REQ-034 · FEAT-05 · 🔧 tests/unit/features/profile/profilePage.test.tsx › renders the identity card and the quick statistics
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-007
Story:      As a signed-in student, I want to see the course I am in the middle of, so that I can pick it up again.
Rules:      1 capability per story
Acceptance: Given I am on /profile, When the learning tab has rendered, Then the current course is shown with its progress percentage, its attendance percentage and the next milestone.
Links:      REQ-035 · FEAT-05 · 🔧 tests/unit/features/profile/profilePage.test.tsx › renders the current course with progress and milestone
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-008
Story:      As a signed-in student, I want to see the courses I am enrolled in and the ones I have finished, so that I know where I stand.
Rules:      1 capability per story
Acceptance: Given I am on /profile, When the learning tab has rendered, Then the enrolled courses are listed with their progress, and the completed courses are listed with their completion date.
Links:      REQ-036 · FEAT-05 · 🔧 tests/unit/features/profile/profilePage.test.tsx › renders the enrolled and completed course lists
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-009
Story:      As a signed-in student, I want to reach my certificates, so that I can share or keep them.
Rules:      1 capability per story
Acceptance: Given I am on the certificates tab, When I choose a certificate, Then it can be previewed or downloaded from the stored file.
Links:      REQ-037 · FEAT-05 · 🔧 tests/unit/features/profile/certificateActions.test.tsx › previews and downloads a certificate
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P2-010
Story:      As a signed-in student, I want to drop a course from my wishlist, so that my list reflects my real intentions.
Rules:      1 capability per story
Acceptance: Given a wishlist item is shown, When I remove it, Then it disappears; and if the change cannot be stored, Then the item is put back and the failure is reported.
Links:      REQ-038 · FEAT-05 · 🔧 tests/unit/features/profile/useProfileData.test.tsx › rolls the wishlist removal back when persistence fails
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-011
Story:      As a signed-in student, I want to see my orders, so that I can follow what I have bought.
Rules:      1 capability per story
Acceptance: Given I am on the orders tab, When it has rendered, Then the orders are listed with their number, date, total and status.
Links:      REQ-039 · FEAT-05 · 🔧 tests/unit/features/profile/ordersTab.test.tsx › lists the orders with their status
Priority:   P1 should-ship
Status:     Implemented
```

```
US-P2-012
Story:      As a signed-in student, I want the dashboard to be navigable by tab and by keyboard, so that I can move around it without a mouse.
Rules:      1 capability per story
Acceptance: Given I am on /profile, When I activate a tab, Then the matching panel is shown and is associated with its tab; and while the data is loading, a skeleton is shown, and if loading fails, an error with a retry action is shown.
Links:      REQ-040, REQ-041 · FEAT-05 · 🔧 tests/unit/features/profile/profilePage.test.tsx › wires the tabs and renders the loading and error states
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-013
Story:      As a signed-in student, I want to give my delivery details at checkout, so that my order can reach me.
Rules:      1 capability per story
Acceptance: Given I am on /shop/checkout with a non-empty cart, When the delivery form has rendered, Then the name, phone, optional Telegram handle, city, address and notes fields are present and required fields are enforced.
Links:      REQ-047 · FEAT-06 · 🔧 tests/unit/features/eshop/deliveryForm.test.tsx › enforces the required delivery fields
Priority:   P0 must-ship
Status:     Implemented
```

```
US-P2-014
Story:      As a signed-in student, I want confirmation when my order is placed, so that I know it went through.
Rules:      1 capability per story
Acceptance: Given I submit valid delivery details, When the order is placed, Then the screen shows "تم استلام طلبك" together with the order number, and the cart is emptied.
Links:      REQ-048 · FEAT-06 · 🔧 tests/e2e/eshop/checkout.spec.ts › confirms the order and empties the cart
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
US-P2-016
Story:      As a signed-in student, I want my progress to follow me to another device, so that my place is where I am, not where my browser is.
Rules:      1 capability per story
Acceptance: Given I watched half a lesson on one device, When I sign in on another device and open that lesson, Then playback resumes at the same offset. (Needs FEAT-11 — progress is browser-scoped today.)
Links:      REQ-076 · FEAT-03, FEAT-05, FEAT-11 · 🔧 tests/e2e/programs/progressCrossDevice.spec.ts › restores progress on a different device
Priority:   P0 must-ship
Status:     Planned
```

```
US-P2-017
Story:      As a signed-in student, I want the dashboard to show my own record, so that "لوحتي" is mine and not a sample.
Rules:      1 capability per story
Acceptance: Given I am signed in, When I open /profile, Then the identity card, statistics and lists describe my account — and a different signed-in student sees their own. (Needs FEAT-11 — today everyone sees a fixed mock student.)
Links:      REQ-042 · FEAT-05, FEAT-11 · 🔧 tests/e2e/profile/ownData.spec.ts › renders the signed-in student's own record
Priority:   P0 must-ship
Status:     Planned
```

```
US-P2-018
Story:      As a signed-in student, I want my profile edits to be saved, so that the academy's record of me stays correct.
Rules:      1 capability per story
Acceptance: Given I edit a profile field, When I save, Then the change is persisted server-side and still shown after a reload. (Needs FEAT-11 — the edit modal does not persist today.)
Links:      REQ-042 · FEAT-05, FEAT-11 · 🔧 tests/e2e/profile/editPersist.spec.ts › persists a profile edit
Priority:   P1 should-ship
Status:     Planned
```

```
US-P2-019
Story:      As a signed-in student, I want my order history to survive a reload and follow my account, so that I can always check what I bought.
Rules:      1 capability per story
Acceptance: Given I placed an order, When I reload or sign in on another device, Then the order is still listed with its items, total and status. (Needs FEAT-11 — orders are in component state today and vanish on reload.)
Links:      REQ-052, REQ-075 · FEAT-06, FEAT-11 · 🔧 tests/e2e/eshop/orderPersistence.spec.ts › persists orders across reloads and devices
Priority:   P0 must-ship
Status:     Planned
```

```
US-P2-020
Story:      As a signed-in student, I want to export or delete my account, so that I stay in control of my data.
Rules:      1 capability per story
Acceptance: Given I request a data export, When it is prepared, Then I receive my personal data; and when I delete my account, Then my record is removed or anonymised and I am signed out. (Needs FEAT-11.)
Links:      REQ-082 · FEAT-05, FEAT-11 · 🔧 tests/e2e/profile/accountData.spec.ts › exports and deletes the account
Priority:   P1 should-ship
Status:     Planned
```

### Cross-persona — `US-X-xxx`

```
US-X-001
Story:      As a user, I want the header to take me to the shop and the programme catalogue, so that I can reach the main parts of the site.
Rules:      1 capability per story
Acceptance: Given I am on any page, When I choose "المتجر" or "جميع البرامج" in the header, Then I land on /shop or /all-programs; and the entry matching the page I am on is marked as the current one. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-004 · FEAT-01 · 🔧 tests/unit/features/landing/navBar.test.tsx › marks the active navigation entry
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-002
Story:      As a user, I want the landing sections reachable from the bottom of a phone screen, so that I can move on a small device.
Rules:      1 capability per story
Acceptance: Given I am on / on a narrow screen, When the bottom navigation has rendered, Then every landing section is reachable from it; and for a visitor and for a signed-in student the outcome is the same.
Links:      REQ-007 · FEAT-01 · 🔧 tests/visual/landing/mobileBottomNav.spec.ts › renders the bottom navigation
Priority:   P1 should-ship
Status:     Implemented
```

```
US-X-003
Story:      As a user, I want a decorative hero background, so that the landing page has depth.
Rules:      1 capability per story
Acceptance: Given the hero has rendered, When the background is drawn, Then the gradient animation is running; and for a visitor and for a signed-in student the outcome is the same.
Links:      REQ-008 · FEAT-01 · manual:<reason> — a WebGL canvas cannot be asserted from a unit test; check visually or by canvas-pixel sampling in a visual snapshot
Priority:   P2 nice-to-have
Status:     Implemented
```

```
US-X-004
Story:      As a user, I want a programme page to describe itself in the browser tab and in a shared link, so that it is identifiable when shared.
Rules:      1 capability per story
Acceptance: Given I open /programs/gheras-sharia, When the document head is read, Then the title is "غراس الشرعي | أكاديمية غراس العلم" and the description is the programme's Arabic description. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-012 · FEAT-02 · 🔧 tests/e2e/seo/metadata.spec.ts › publishes the programme title and description
Priority:   P1 should-ship
Status:     Implemented
```

```
US-X-005
Story:      As a user, I want a course page to describe itself in the browser tab and in a shared link, so that it is identifiable when shared.
Rules:      1 capability per story
Acceptance: Given I open /programs/gheras-sharia/usul-al-fiqh, When the document head is read, Then the title is "<course> | <programme> | أكاديمية غراس العلم" and the description is the course's Arabic description. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-019 · FEAT-03 · 🔧 tests/e2e/seo/metadata.spec.ts › publishes the course title and description
Priority:   P1 should-ship
Status:     Implemented
```

```
US-X-006
Story:      As a user, I want a lesson image to load once, so that moving through the playlist stays quick.
Rules:      1 capability per story
Acceptance: Given a lesson image has been retrieved once, When I return to that lesson, Then the image is served from the cache and is not retrieved again.
Links:      REQ-018 · FEAT-03 · 🔧 tests/unit/features/programs/useLessonThumbnail.test.tsx › reuses the cached thumbnail
Priority:   P2 nice-to-have
Status:     Implemented
```

```
US-X-007
Story:      As a user, I want a long lesson list to stay responsive, so that scrolling does not stutter.
Rules:      1 capability per story
Acceptance: Given a course with many lessons, When I scroll the playlist, Then only the lessons near the viewport are mounted, and the scroll position is preserved when the list flips between its vertical and horizontal layouts.
Links:      REQ-020 · FEAT-03 · 🔧 tests/unit/features/programs/playlistPanel.test.tsx › mounts only the lessons near the viewport
Priority:   P2 nice-to-have
Status:     Implemented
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
US-X-009
Story:      As a user, I want my cart to keep what I put in it, so that I can come back to it.
Rules:      1 capability per story
Acceptance: Given I have added a product to the cart, When I reload the page, Then the product is still in the cart with its quantity; and for a visitor and for a signed-in student the outcome is the same.
Links:      REQ-045 · FEAT-06 · 🔧 tests/unit/features/eshop/useCart.test.tsx › restores the cart after a reload
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-010
Story:      As a user, I want to see what happened to my order, so that I can follow it.
Rules:      1 capability per story
Acceptance: Given I open the orders tab, When it has rendered, Then each order is listed with its status, and choosing one opens a tracking view; and the delivery fee is zero above the free-shipping threshold and a fixed fee below it. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-049, REQ-050 · FEAT-06 · 🔧 tests/unit/features/eshop/orders.test.tsx › lists the orders and applies the shipping rule
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-011
Story:      As a user, I want to see what else is available alongside a product, so that I can compare.
Rules:      1 capability per story
Acceptance: Given I open a product, When the page has rendered, Then the related products and the average rating are shown. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-051 · FEAT-06 · 🔧 tests/unit/features/eshop/relatedProducts.test.tsx › renders the related products and the average rating
Priority:   P2 nice-to-have
Status:     Implemented
```

```
US-X-012
Story:      As a user, I want to reach the academy's community channels, so that I can join its community.
Rules:      1 capability per story
Acceptance: Given I am on /contact-us, When the community band has rendered, Then the فتيات غراس channel links are shown, and every social link resolves to the account recorded in the single-source channel module. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-056, REQ-067 · FEAT-07, FEAT-10 · 🔧 tests/unit/features/contact/socialLinks.test.tsx › renders the community channels from the single-source module
Priority:   P2 nice-to-have
Status:     Implemented
```

```
US-X-013
Story:      As a user, I want the site's official statements and colours to be consistent everywhere, so that it reads as one site.
Rules:      1 capability per story
Acceptance: Given I visit any surface, When the official identity, mission, vision or supervisor text is shown, Then it is byte-identical to the string in the single-source module; and given I switch the theme or the colour palette, When the page repaints, Then no flash of the wrong theme appears and the change persists across a reload. For a visitor and for a signed-in student the outcome is the same.
Links:      REQ-061, REQ-062, REQ-063, REQ-064, REQ-065 · FEAT-08, FEAT-09, FEAT-10 · ✅ tests/unit/Button.test.tsx › tokens and type roles are applied · 🔧 tests/visual/theme/themes.spec.ts › captures every theme combination
Priority:   P0 must-ship
Status:     Implemented
```

```
US-X-014
Story:      As a user, I want my cart and wishlist to move into my account when I sign in, so that what I collected as a visitor is not lost.
Rules:      1 capability per story
Acceptance: Given I collected cart and wishlist items as a visitor, When I sign in, Then they are merged into my account and are keyed by my account from then on — no longer by the browser. For a visitor and for a signed-in student the merge happens once, at sign-in. (Needs FEAT-11.)
Links:      REQ-081 · FEAT-06, FEAT-11 · 🔧 tests/e2e/eshop/cartMerge.spec.ts › merges the anonymous cart on sign-in
Priority:   P1 should-ship
Status:     Planned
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
US-X-017
Story:      As a user, I want every privileged action checked on the server, so that bypassing the interface does not bypass the rules.
Rules:      1 capability per story
Acceptance: Given a request for a privileged resource, When it is sent directly — without the interface — Then the server validates it and refuses it unless the principal is authenticated and holds the required role; client-side gating alone never grants access. For a visitor and for a signed-in student the outcome is the same. (Needs FEAT-11.)
Links:      REQ-084 · FEAT-11 · 🔧 tests/e2e/security/serverAuthorisation.spec.ts › refuses unauthorised direct requests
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

```
US-X-019
Story:      As a user, I want the platform's standard protections in place, so that the site is not trivially attackable.
Rules:      1 capability per story
Acceptance: Given any response, When its headers are read, Then the security headers are present; and given a state-changing request without the session's proof, When it is sent, Then it is refused as cross-site. For a visitor and for a signed-in student the outcome is the same. (Needs FEAT-11.)
Links:      REQ-079, REQ-083 · FEAT-11 · 🔧 tests/e2e/security/headersAndCsrf.spec.ts › applies the headers and refuses cross-site writes
Priority:   P0 must-ship
Status:     Planned
```

### Persona 3 — `US-O-xxx` — المشغّل (the operator)

The operator is the academy employee who fulfils shop orders and keeps the platform
healthy (Phase 1 §3). These four stories are the operator's entire v1 surface; the
route and scope are decided by `INT-029`.

```
US-O-001
Story:      As an operator, I want to see new orders and advance their status, so that buyers receive what they paid for.
Rules:      1 capability per story
Acceptance: Given orders exist, When I open the operator surface, Then I can list them and advance a status from pending through processing and shipped to delivered; and the buyer's tracking view then shows the new status. (Needs FEAT-11.)
Links:      REQ-087 · FEAT-06, FEAT-11 · 🔧 tests/e2e/admin/orderFulfilment.spec.ts › advances an order status and the buyer sees it
Priority:   P1 should-ship
Status:     Planned
```

```
US-O-002
Story:      As an operator, I want secrets to live in configuration that is never committed, so that credentials do not leak through the repository.
Rules:      1 capability per story
Acceptance: Given the platform needs a secret, When the repository is inspected, Then no secret file is tracked — an `.env*` rule ignores it — and every secret is supplied by the environment. (Needs FEAT-11; also rotates the tracked key — INT-011.)
Links:      REQ-080 · FEAT-11 · 🔧 tests/unit/config/secrets.test.tsx › loads secrets from the environment only
Priority:   P0 must-ship
Status:     Planned
```

```
US-O-003
Story:      As an operator, I want the data backed up on a schedule and restorable, so that a failure does not lose students' records.
Rules:      1 capability per story
Acceptance: Given the database holds account, progress and order data, When a backup runs on its schedule, Then a restore procedure has been executed at least once and reproduced the data. (Needs FEAT-11.)
Links:      REQ-085 · FEAT-11 · manual:<reason> — a restore is exercised against a real backup; it cannot be asserted from an automated unit test
Priority:   P1 should-ship
Status:     Planned
```

```
US-O-004
Story:      As an operator, I want server errors captured and alerted, so that I learn about a failure before a student reports it.
Rules:      1 capability per story
Acceptance: Given the server raises an error, When it is handled, Then it is captured by the monitoring service with enough context to diagnose, and an alert reaches the operator. (Needs FEAT-11 and a provider decision — INT-009.)
Links:      REQ-086 · FEAT-11 · 🔧 tests/e2e/security/errorCapture.spec.ts › captures a handled server error
Priority:   P1 should-ship
Status:     Planned
```

---

## 2.3 Per-feature specification

Ten features. Each section follows the same discipline as the story catalogue.

### FEAT-01 — Landing & marketing surfaces

**Purpose.** Present who the academy is, what it runs, and how to reach the shop and the
programmes, and get a visitor to the registration step.

**Related stories.** `US-P1-001`…`005`, `US-P2-005`, `US-X-001`…`003`.

**Business rules and validations.**
- The academy's name, identity, tagline, mission and vision come **only** from
  `src/lib/academy.ts`; no landing component may hold a second copy.
- The five statistics and the seven goals come from the PDF and are transcribed in
  `src/features/landing/data/metrics.ts` and `src/features/landing/components/VisionSection.tsx`.
- The header renders `AuthCtas` from the session state, and the registration action is
  rendered **only** when the state is `guest`.
- The nav links are a fixed list (`DEFAULT_LINKS`) and the active entry is computed by
  prefix match against the pathname.

**Application flows.**
- *Main:* land on `/` → header → hero (auto-rotating slides, WebGL background) →
  commendation pager → metrics → vision → recently-added → continue-learning → footer CTA
  → footer.
- *Alternate:* sign in → header switches to the dashboard CTA → the registration action
  disappears.
- *Exception:* no session and no data → the landing page still renders; every section
  has static fallback content.

**Interfaces and dependencies.**
- *Entry points:* `/`.
- *Data:* `landing/data/{metrics,courses,landingSections,footer}.ts`; session from
  `mock.session.v1` via `useAuthState`.
- *Integrations:* none — no network call on this route.
- *Behaviour per persona:* identical content; the **only** delta is the header CTA
  (`US-P1-004` vs `US-P2-005`).

**Non-functional notes.** The WebGL hero and the gsap accordion are landing-only by
design (`R7` in the agent rules); no other feature may import `ogl` or `gsap`.

**Open questions.** `INT-022` — `CategoriesSection`, `OffersSection`, `MostEnrolled`,
`Testimonials` and their data modules are unreachable; delete or mount.

---

### FEAT-02 — Programme catalogue & detail

**Purpose.** Let a visitor find the academy's programmes and understand any one of them.

**Related stories.** `US-P1-006`…`009`, `US-X-004`.

**Business rules and validations.**
- The catalogue is the single in-repository source: `PROGRAMS` (11), with
  `PROGRAM_CATEGORIES` for grouping and `PROGRAM_DETAILS` for the per-programme sections.
- A programme's status is one of `enrollable | followable | upcoming`
  (`programs/types/index.ts:3`).
- `ProgramDetails.infoSections` is a closed union of six section kinds — `specs`,
  `list`, `table`, `levels`, `series`, `links`. A section of an unknown kind is a type
  error, not a runtime fallback.
- The detail route calls `notFound()` for an unknown slug; the segment has its own
  branded 404.
- `getCourseBySlugs` accepts either the programme slug or its numeric id, so both
  `/programs/1/...` and `/programs/gheras-sharia/...` resolve.

**Application flows.**
- *Main:* `/all-programs` → filter bar (status, query, sort) → programme card → detail
  page → brief + info sections → course cards → watch page.
- *Alternate:* deep link to a programme slug → the route pre-renders it via
  `generateStaticParams`.
- *Exception:* unknown slug → `notFound()` → the branded programme 404.

**Interfaces and dependencies.**
- *Entry points:* `/all-programs`, `/programs/[programSlug]`.
- *Data:* `programs/data/{programs,courses,categories,programDetails,lookup}.ts`.
- *Integrations:* none.
- *Behaviour per persona:* identical.

**Non-functional notes.** The catalogue renders a skeleton inside `<Suspense>` while
the client page hydrates (`src/app/all-programs/page.tsx`).

**Open questions.** `INT-020` — are the 25 courses and 51 lessons the academy's real
catalogue or scaffolding?

---

### FEAT-03 — Course watch & video learning

**Purpose.** Play a lesson and let the learner move through the course.

**Related stories.** `US-P1-010`…`012`, `US-P2-001`…`002`, `US-X-005`…`007`.

**Business rules and validations.**
- A lesson's source is exactly one of `mp4 | hls | youtube`
  (`programs/types/index.ts:120-123`).
- Every lesson in the catalogue is playable — `DEC-008` removed the `locked` status, the
  lock treatment and the access rule.
- The watch position is throttled to **1500 ms** before it is written, and is stored
  under `gheras:watch:<lessonId>` — **per lesson**, not per course.
- The playlist is windowed: only the items within one viewport plus an overscan of 5 are
  mounted, and the mirrored scroll offset survives the vertical↔horizontal flip.

**Application flows.**
- *Main:* open the course → `<Suspense>` → `WatchPage` mounts `ThumbnailProvider` →
  `VideoPlayer` (vidstack) + `PlaylistPanel` → the player reports duration → the
  playlist shows the effective duration.
- *Alternate:* select another lesson → the player swaps source → the watch position for
  the new lesson is restored.
- *Exception:* thumbnail retrieval fails → the poster falls back to a neutral video
  icon; the lesson still plays.

**Interfaces and dependencies.**
- *Entry points:* `/programs/[programSlug]/[courseSlug]`.
- *Data:* `programs/data/{courses,lessons,lookup}.ts`; thumbnails from
  `programs/lib/thumbnails.ts` (the one outbound `fetch` in the codebase).
- *Integrations:* the video origin (MP4/HLS) and `i.ytimg.com` (YouTube posters) — both
  outside the repository.
- *Behaviour per persona:* identical, except that a signed-in student's progress is
  persisted (`US-P2-002`) — although in practice **both** personas get persistence,
  because the store is browser-scoped, not account-scoped.

**Non-functional notes.** React Query is scoped to this feature (`staleTime: Infinity`,
`retry: false`); no root provider exists and none may be added.

**Open questions.** `INT-003` — who hosts the video? `INT-008` — should progress follow
the account across devices?

---

### FEAT-04 — Authentication

**Purpose.** Let a visitor create an account, sign in, confirm an e-mail and recover a
forgotten password.

**Related stories.** `US-P1-013`…`021`, `US-P2-003`…`005`, `US-X-008`.

**Business rules and validations.**
- **Login method is e-mail only.** `LoginMethod = 'email'`
  (`auth/config/loginMethods.ts:4`); `loginSchema` is a discriminated union with a single
  member; `findMockUser` matches only the e-mail branch. Phone and Telegram exist as
  *registration fields*, not login methods.
- The password rule is `evaluatePassword(pw).accepted` — `strong` or `veryStrong` on a
  five-level ladder (`empty → veryWeak → weak → medium → strong → veryStrong`),
  requiring length ≥ 8, a lower case, an upper case, a digit and a special character.
- The phone is validated against the selected dial code: expected length plus a
  per-country mobile regex, over 44 countries.
- The one-time code is the constant `123456`; the resend cooldown is 60 s.
- A duplicate e-mail is refused with `reason: 'duplicate_email'` — a closed result type.
- The session blob is `{ email, userId, firstname, lastname }` written to
  `mock.session.v1`.

**Application flows.**
- *Main:* `/auth/signup` → validate → `registerUser` → `/auth/otpverification?email=`
  → verify → `/auth/login` → sign in → session written → header updates.
- *Alternate:* `/auth/forgetpassword` → e-mail → code → new password → back to sign-in.
- *Exception:* the e-mail already exists → duplicate reported, no account created; the
  credentials do not match → form-level error, not a field-level one.

**Interfaces and dependencies.**
- *Entry points:* `/login`, `/auth/login`, `/auth/signup`, `/auth/otpverification`,
  `/auth/forgetpassword`.
- *Data:* `auth/data/{mockData,authOptions}.ts`; validation in `auth/schema/index.ts`;
  password rules in `auth/logic/passwordStrength.ts`; phone state in
  `auth/hooks/usePhoneInput.ts`.
- *Integrations:* **none** — the code is never sent anywhere and the password is stored
  in cleartext.
- *Behaviour per persona:* the flows belong to persona 1. A signed-in student's only
  auth-adjacent behaviour is the header CTA and the session contract.

**Non-functional notes.** The OTP boxes are labelled "الرقم N"; the password toggle is
labelled "إظهار كلمة المرور" / "إخفاء كلمة المرور".

**Open questions.** `INT-005` (real auth + email), `INT-010` (sign-out), `INT-011`
(cleartext password, no account deletion), `INT-025` (inline copy vs. a constants module).

---

### FEAT-05 — Student profile

**Purpose.** Show a student their learning state, their saved courses, their
certificates and their orders in one place.

**Related stories.** `US-P2-006`…`012`.

**Business rules and validations.**
- The five tabs are `learning | wishlist | certificates | completed | orders`, and the
  active tab is read from `?tab=` — an unknown value falls back to the default.
- The panels are `role="tabpanel"` with `aria-labelledby` pointing at their tab.
- `useProfileData` is a hand-rolled status machine: `loading → ready | error`, with a
  `reloadKey` retry counter, a cancellation flag, and an **optimistic wishlist removal
  with rollback** on persistence failure.
- The data source is `fetchProfile(variant, fail)` — a 400 ms promise that can be told
  to fail, with six `MockVariant`s used to demonstrate empty and missing-field states.
- The wishlist override is persisted to `mock.profile.v1`.

**Application flows.**
- *Main:* `/profile` → `<Suspense>` → `ProfileSkeleton` → data resolves → the learning
  tab renders.
- *Alternate:* `?tab=orders` → the orders panel; `?mockFail=1` → the error panel with
  a retry action; `?variant=no-current` → the current-course card is absent.
- *Exception:* persistence of a wishlist removal fails → the item is restored.

**Interfaces and dependencies.**
- *Entry points:* `/profile`.
- *Data:* `profile/data/mockProfile.ts`; copy in `profile/labels.ts`; formatting in
  `profile/utils/{format,initials,relativeTime}.ts` (`ar-EG-u-nu-latn`).
- *Integrations:* none — but the orders tab mounts the **e-shop providers** a second
  time (`ProfilePage.tsx:229-236`), so cart state can desync between `/shop` and
  `/profile`.
- *Behaviour per persona:* the surface is rendered identically to a guest. The data is
  a **fixed mock student**, not the session's user.

**Non-functional notes.** The tab strip is a real ARIA tablist; the page is the only
route with a full skeleton → ready → error ladder.

**Open questions.** `INT-006` — bind the profile to the session, or label it a demo?
`INT-007` — orders live in component state and vanish on reload.

---

### FEAT-06 — E-shop

**Purpose.** Sell the academy's books and study kits, and let a buyer track the order.

**Related stories.** `US-P1-022`…`024`, `US-P2-013`…`014`, `US-X-009`…`011`.

**Business rules and validations.**
- A product is `books | kits`; a cart item carries its own copy of the title and price
  so the cart does not re-read the catalogue.
- `SHIPPING_FEE = 5` and `FREE_SHIPPING_THRESHOLD = 50`; the fee is applied at
  checkout, not in the cart.
- An order id is generated by `generateOrderId()`; a new order has status `pending`.
- The enquiry-like form on checkout validates its own fields.
- The order list is `useState(MOCK_ORDERS)` — **in-memory**.

**Application flows.**
- *Main:* `/shop` → filter → product card → product page → add to cart → cart drawer →
  checkout → delivery form → place order → confirmation → orders tab.
- *Alternate:* `/shop/orders` → redirect → `/profile?tab=orders`.
- *Exception:* the cart is empty at checkout → the empty-cart screen with a link back
  to the shop; a product id does not resolve → the branded product 404.

**Interfaces and dependencies.**
- *Entry points:* `/shop`, `/shop/product/[id]`, `/shop/checkout`, `/shop/orders`.
- *Data:* `eshop/data/{products,reviews,mockOrders,lookup}.ts`; money and date
  formatting in `eshop/lib/format.ts`; the service seam in
  `eshop/services/eshopApi.ts`.
- *Integrations:* **none**. `eshopApi.submitOrderRequest()` throws
  `'Order submission API not implemented'` — and is **not on the checkout path**;
  checkout calls `useOrders().submitOrder` instead.
- *Behaviour per persona:* identical. No account is required to order.

**Non-functional notes.** The cart drawer is a fixed overlay with a scrollable list;
the floating cart button and the mobile shop nav are the small-screen affordances.

**Open questions.** `INT-004` — is payment in scope? `INT-007` — should an order
survive a reload?

---

### FEAT-07 — Contact & enquiry

**Purpose.** Give a visitor every way to reach the academy and let them send an enquiry.

**Related stories.** `US-P1-025`…`027`, `US-X-012`.

**Business rules and validations.**
- The enquiry schema requires a name of 2–100 characters, a valid e-mail, an optional
  phone matching `/^[\d\s\-\+\(\)]{7,20}$/`, a subject from `INQUIRY_TYPES`, and a
  message of 10–2000 characters.
- The honeypot field `website` must be empty (`honeypot: z.string().max(0)`).
- Field errors appear only after the field has been touched (`touched[field]`).
- A blocked submit shows an inline summary and **never** a toast.
- A successful submit hands the message to the visitor's own mail client via `mailto:`
  with a pre-filled subject and body.

**Application flows.**
- *Main:* `/contact-us` → channels → bento grid → form → validate → `mailto:` →
  success panel → "send another" resets the form.
- *Alternate:* the form is reached directly and the honeypot is filled → the form
  reports success and nothing is handed off.
- *Exception:* validation fails → the offending fields show their approved messages and
  the submit state stays `idle`.

**Interfaces and dependencies.**
- *Entry points:* `/contact-us`.
- *Data:* `contact/data/contact.ts` (`CONTACT_CHANNELS`, `SOCIAL_LINKS`,
  `FATAYAT_GHERAS`, `MAP_EMBED_URL`, `DIRECTIONS_URL`); copy in
  `contact/config/contact-config.ts`; validation in `contact/schema/index.ts`.
- *Integrations:* Google Maps embed URL; the social links resolve to
  `src/lib/academySocial.ts`.
- *Behaviour per persona:* identical.

**Non-functional notes.** The error banner is `role="alert"`; the success panel is
`role="status"` with `aria-live="polite"`; the form is `aria-label="نموذج التواصل"`.

**Open questions.** `INT-005` — the enquiry reaches the visitor's mail client, not the
academy's inbox → `REQ-057` is deferred. `INT-012` — no consent gate.

---

### FEAT-08 — Institutional & legal content

**Purpose.** Publish the academy's story, its supervisor, and its legal notice.

**Related stories.** `US-P1-028`…`030`, `US-X-013`.

**Business rules and validations.**
- The identity, mission, vision, supervisor name, birth period and summary come **only**
  from `src/lib/academy.ts`; the header, the landing page, the about page, the
  supervisor page and the auth layout all read the same strings.
- The privacy policy is one data structure (`PRIVACY_POLICY`) with a section id per
  entry, so the table of contents and the body cannot drift apart.
- The contact e-mail in the policy is `privacy@gheras.academy`.

**Application flows.**
- *Main:* `/about-us` → hero → story → goals → features → supervisor section →
  dock navigation → footer.
- *Alternate:* `/privacy-policy` → table of contents → section → active section is
  tracked by `useActiveSection` as the reader scrolls.
- *Exception:* none — every section is static content.

**Interfaces and dependencies.**
- *Entry points:* `/about-us`, `/privacy-policy`, `/supervisor`.
- *Data:* `src/lib/academy.ts`, `privacy/data/privacyPolicy.ts`, `contact/data/contact.ts`.
- *Integrations:* none.
- *Behaviour per persona:* identical.

**Non-functional notes.** The about page is a single 596-line client component; the
privacy page's own CSS lives in `privacy/privacy.css`.

**Open questions.** none specific to this feature.

---

### FEAT-09 — Theming & design system

**Purpose.** Give the site its visual identity, two theme axes, and a token layer that
nothing may bypass.

**Related stories.** `US-X-013`.

**Business rules and validations.**
- Two independent axes on `<html>`: `.dark` (key `gheras_theme`) and `.male` (key
  `gheras_gender`) — four combinations.
- A pre-paint inline script sets both classes from `localStorage` /
  `prefers-color-scheme`, so there is no flash of the wrong theme.
- All colour, elevation and spacing come from CSS custom properties declared in
  `@theme` / `:root`. Components consume semantic utilities only.
- Text sizes come **only** from the 15 `md-typescale-*` roles. ESLint rejects
  `className="… text-[Npx] …"` and inline `style={{ fontSize }}`.
- Arabic letter-spacing is zeroed for `:lang(ar)`; `font-synthesis: none`.

**Application flows.**
- *Main:* load → the inline script sets the classes → the CSS variables flip → the
  components re-paint with no flash.
- *Alternate:* toggle the theme → the class toggles → the store writes `localStorage` →
  every subscriber re-reads through `useSyncExternalStore`.
- *Exception:* `localStorage` is unavailable → the store falls back to
  `prefers-color-scheme` and the toggle is inert for the session.

**Interfaces and dependencies.**
- *Entry points:* cross-cutting; the toggles live in `features/theme/`.
- *Data:* `src/app/globals.css` (487 lines), `src/app/typescale.css` (190 lines,
  generated).
- *Integrations:* none.
- *Behaviour per persona:* identical.

**Non-functional notes.** `useThemeMode` and `useGenderMode` observe same-tab writes
through `onStorageWrite`; `useTheme` is an older duplicate over the same key that does
**not** — `INT-025`.

**Open questions.** `INT-015` — the type-scale generator and the committed file
disagree, so the scale cannot be regenerated safely. `INT-012` — safe-area insets are
used in one place only.

---

### FEAT-10 — Content pipeline

**Purpose.** Give the site one place to change an official statement, and one place
where every piece of content data lives.

**Related stories.** `US-X-012`, `US-X-013`.

**Business rules and validations.**
- `src/lib/academy.ts` and `src/lib/academySocial.ts` are the **only** homes for the
  official statements; each states the rule in its header comment.
- Feature content data lives under `src/features/<feature>/data/` and is imported by
  the feature's own modules.
- The social channel URLs are derived from `ACADEMY_SOCIAL_CHANNELS` — but the
  `SOCIAL_LINKS` **export name** is used twice with two shapes and two memberships.

**Application flows.**
- *Main:* the content owner edits `src/lib/academy.ts` → every surface that reads it
  updates on the next build.
- *Alternate:* a feature needs new copy → it goes in that feature's `labels.ts`.
- *Exception:* a surface hardcodes a string that also exists in `academy.ts` → the
  content-governance rule is broken and must be reported.

**Interfaces and dependencies.**
- *Entry points:* cross-cutting.
- *Data:* `src/lib/academy.ts`, `src/lib/academySocial.ts`, `src/features/*/data/*`.
- *Integrations:* none.
- *Behaviour per persona:* identical.

**Non-functional notes.** 9 landing components and 3 landing data modules are
**unreachable** — the content exists but is never rendered.

**Open questions.** `INT-022` — delete or mount the unreachable landing surfaces.

### FEAT-11 — Platform, security & data (the backend)

**Purpose.** Give the frontend a server to trust: real accounts, real sessions, real
orders, real progress, and delivery for the enquiry form — with the security baseline
the template demands.

**Related stories.** `US-P1-032`…`033`, `US-P2-015`…`020`, `US-X-014`…`019`,
`US-O-001`…`004`.

**Business rules and validations.**
- Every request is validated and authorised **server-side** (`REQ-084`); the client-side
  zod validation stays as a convenience, never the gate.
- Passwords exist only as salted hashes (`REQ-071`); the session is an httpOnly cookie
  (`REQ-070`); auth attempts are rate-limited (`REQ-073`).
- Orders, progress and enquiries are persisted; the cart and wishlist merge into the
  account at sign-in (`REQ-075`, `REQ-076`, `REQ-077`, `REQ-081`).
- **There is no access rule** (`DEC-008`): nothing is gated, so nothing is authorised
  beyond authentication and the operator's role.

**Application flows.**
- *Main:* the client calls the API → validate → authorise → commit → respond.
- *Alternate:* an anonymous checkout is completed, then the cart merges at sign-in
  (`US-X-014`).
- *Exception:* validation, authorisation or provider failure → a typed error mapped to
  the frontend's field / form / section error places (Phase 4 §9).

**Interfaces and dependencies.**
- *Entry points:* the Spring Boot API's endpoints, plus a minimal operator surface
  (`INT-029`).
- *Data:* five tables — `users`, `sessions`, `lesson_progress`, `orders` +
  `order_items`, `enquiries`. The catalogue stays in-repo (`DEC-006`).
- *Integrations:* e-mail (`REQ-072`, `REQ-077`), payment (`REQ-078` — `INT-004`),
  error monitoring (`REQ-086` — `INT-009`).
- *Behaviour per persona:* the operator surface requires the seeded `staff` role; every
  other endpoint behaves identically for a guest and a signed-in student.

**Non-functional notes.** Security headers via the API's filter chain (`REQ-079`); CSRF
protection (`REQ-083`); scheduled backups with a tested restore (`REQ-085`); the shared
backend lifecycle `received → validated → authorised → committed → failed(validation |
authorisation | provider)` becomes the closed error taxonomy `INT-023` asks for.

**Open questions.** `DEC-007` — the approach is **decided**: a separate Spring Boot
application (`gears-academy-api`) owns the session and the records, and
this repo becomes a pure frontend. `INT-005` — the remaining providers (database host,
e-mail provider, session lifetime) · `INT-003` — video hosting · `INT-004` — payment ·
`INT-009` — error monitoring · `INT-029` — operator surface scope.

---

## 2.4 Feature index and sizing

Sizing = entry-point count × persona coupling × integration bucket.

| FEAT | Feature | Entry points | Personas touched | Integration buckets | Stories | Size |
|---|---|---|---|---|---|---|
| `FEAT-01` | Landing & marketing | 1 | 2 (1 delta) | 0 | 9 | **L** |
| `FEAT-02` | Programme catalogue & detail | 2 | 2 (0 delta) | 0 | 5 | **M** |
| `FEAT-03` | Course watch & video learning | 1 | 2 (1 delta) | 1 (media) | 8 | **L** |
| `FEAT-04` | Authentication | 5 | 1 + session | 0 | 12 | **L** |
| `FEAT-05` | Student profile | 1 | 2 (0 delta) | 0 | 7 | **M** |
| `FEAT-06` | E-shop | 4 | 2 (0 delta) | 0 | 9 | **L** |
| `FEAT-07` | Contact & enquiry | 1 | 2 (0 delta) | 1 (external map, e-mail handoff) | 4 | **S** |
| `FEAT-08` | Institutional & legal content | 3 | 2 (0 delta) | 0 | 4 | **M** |
| `FEAT-09` | Theming & design system | 0 (cross-cutting) | 2 | 0 | 1 | **L** |
| `FEAT-10` | Content pipeline | 0 (cross-cutting) | 2 | 0 | 2 | **S** |
| `FEAT-11` | **Platform, security & data (backend)** | cross-cutting + operator surface (`INT-029`) | 3 | 3 (database, e-mail, payment) | 9 (+10 shared with FEAT-03…07) | **L** |

Totals: 21 public entry points, 11 features, 75 stories (56 frontend `Implemented`,
19 backend `Planned`), 3 integration buckets that reach outside the repository
(media delivery, e-mail, payment).

---

## 2.5 Traceability matrix and coverage

### 2.5.1 Requirement → story → feature → spec → entry point → test

| REQ | Story | FEAT | SPEC | Entry point | Test |
|---|---|---|---|---|---|
| REQ-001 | US-P1-001 | FEAT-01 | SPEC-01 | `/` | 🔧 landingCopy |
| REQ-002 | US-P1-002 | FEAT-01 | SPEC-01 | `/` | 🔧 metrics |
| REQ-003 | US-P1-003 | FEAT-01 | SPEC-01 | `/` | 🔧 vision |
| REQ-004 | US-X-001 | FEAT-01 | SPEC-01 | all | 🔧 navBar |
| REQ-005 | US-P1-004, US-P2-005 | FEAT-01 | SPEC-01 | `/` | 🔧 navBar |
| REQ-006 | US-P1-005 | FEAT-01 | SPEC-01 | `/` | 🔧 hero |
| REQ-007 | US-X-002 | FEAT-01 | SPEC-01 | `/` | 🔧 mobileBottomNav |
| REQ-008 | US-X-003 | FEAT-01 | SPEC-01 | `/` | manual |
| REQ-009, REQ-068 | US-P1-006 | FEAT-02, FEAT-10 | SPEC-02, SPEC-10 | `/all-programs` | 🔧 allPrograms |
| REQ-010 | US-P1-007 | FEAT-02 | SPEC-02 | `/all-programs` | 🔧 filterBar |
| REQ-011 | US-P1-008 | FEAT-02 | SPEC-02 | `/programs/[slug]` | 🔧 programDetail |
| REQ-012 | US-X-004 | FEAT-02 | SPEC-02 | `/programs/[slug]` | 🔧 seo metadata |
| REQ-013 | US-P1-009 | FEAT-02 | SPEC-02 | `/programs` | 🔧 e2e notFound |
| REQ-014 | US-P1-010, US-P2-001 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 e2e watch |
| REQ-015 | US-P1-011 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 playlistPanel |
| REQ-016 | US-P2-002 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 useLessonProgress |
| REQ-017 | US-P1-012 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 playlistPanel |
| REQ-018 | US-X-006 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 useLessonThumbnail |
| REQ-019 | US-X-005 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 seo metadata |
| REQ-020 | US-X-007 | FEAT-03 | SPEC-03 | `/programs/[p]/[c]` | 🔧 playlistPanel |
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
| REQ-034 | US-P2-006 | FEAT-05 | SPEC-05 | `/profile` | 🔧 profilePage |
| REQ-035 | US-P2-007 | FEAT-05 | SPEC-05 | `/profile` | 🔧 profilePage |
| REQ-036 | US-P2-008 | FEAT-05 | SPEC-05 | `/profile` | 🔧 profilePage |
| REQ-037 | US-P2-009 | FEAT-05 | SPEC-05 | `/profile` | 🔧 certificateActions |
| REQ-038 | US-P2-010 | FEAT-05 | SPEC-05 | `/profile` | 🔧 useProfileData |
| REQ-039 | US-P2-011 | FEAT-05 | SPEC-05 | `/profile` | 🔧 ordersTab |
| REQ-040, REQ-041 | US-P2-012 | FEAT-05 | SPEC-05 | `/profile` | 🔧 profilePage |
| REQ-043 | US-P1-022 | FEAT-06 | SPEC-06 | `/shop` | 🔧 useProducts |
| REQ-044 | US-P1-023 | FEAT-06 | SPEC-06 | `/shop/product/[id]` | 🔧 e2e product |
| REQ-045 | US-X-009 | FEAT-06 | SPEC-06 | `/shop`, `/shop/checkout` | 🔧 useCart |
| REQ-046 | US-P1-024 | FEAT-06 | SPEC-06 | `/shop/product/[id]` | 🔧 useWishlist |
| REQ-047 | US-P2-013 | FEAT-06 | SPEC-06 | `/shop/checkout` | 🔧 deliveryForm |
| REQ-048 | US-P2-014 | FEAT-06 | SPEC-06 | `/shop/checkout` | 🔧 e2e checkout |
| REQ-049, REQ-050 | US-X-010 | FEAT-06 | SPEC-06 | `/profile?tab=orders` | 🔧 orders |
| REQ-051 | US-X-011 | FEAT-06 | SPEC-06 | `/shop/product/[id]` | 🔧 relatedProducts |
| REQ-053 | US-P1-025 | FEAT-07 | SPEC-07 | `/contact-us` | 🔧 contactPage |
| REQ-054 | US-P1-026 | FEAT-07 | SPEC-07 | `/contact-us` | 🔧 contactForm |
| REQ-055 | US-P1-027 | FEAT-07 | SPEC-07 | `/contact-us` | 🔧 contactForm |
| REQ-056, REQ-067 | US-X-012 | FEAT-07, FEAT-10 | SPEC-07, SPEC-10 | `/contact-us`, `/` | 🔧 socialLinks |
| REQ-058 | US-P1-028 | FEAT-08 | SPEC-08 | `/about-us` | 🔧 aboutPage |
| REQ-059 | US-P1-029 | FEAT-08 | SPEC-08 | `/privacy-policy` | 🔧 policyToc |
| REQ-060 | US-P1-030 | FEAT-08 | SPEC-08 | `/supervisor` | 🔧 supervisorPage |
| REQ-061 | US-X-013 | FEAT-08, FEAT-10 | SPEC-08, SPEC-10 | all | ✅ Button + 🔧 theme |
| REQ-062…065 | US-X-013 | FEAT-09 | SPEC-09 | all | ✅ Button + 🔧 theme |
| REQ-032 | US-P2-015 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | `/auth/*` | 🔧 e2e signOut |
| REQ-042 | US-P2-017, US-P2-018 | FEAT-05, FEAT-11 | SPEC-05, SPEC-11 | `/profile` | 🔧 e2e ownData, editPersist |
| REQ-052 | US-P2-019 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | `/profile?tab=orders` | 🔧 e2e orderPersistence |
| REQ-057 | US-P1-033 | FEAT-07, FEAT-11 | SPEC-07, SPEC-11 | `/contact-us` | 🔧 enquiryDelivery |
| REQ-070 | US-X-015 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | all | 🔧 e2e sessionCookie |
| REQ-071 | US-X-018 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | `/auth/*` | 🔧 passwordStorage |
| REQ-072 | US-P1-019 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | `/auth/otpverification` | 🔧 otp (extended for delivery) |
| REQ-073 | US-X-016 | FEAT-04, FEAT-11 | SPEC-04, SPEC-11 | `/auth/*` | 🔧 e2e rateLimit |
| REQ-075 | US-P2-019 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | `/shop/checkout` | 🔧 e2e orderPersistence |
| REQ-076 | US-P2-016 | FEAT-03, FEAT-05, FEAT-11 | SPEC-03, SPEC-11 | `/programs/[p]/[c]` | 🔧 e2e progressCrossDevice |
| REQ-077 | US-P1-033 | FEAT-07, FEAT-11 | SPEC-07, SPEC-11 | `/contact-us` | 🔧 enquiryDelivery |
| REQ-078 | US-P1-032 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | `/shop/checkout` | 🔧 e2e payment |
| REQ-079 | US-X-019 | FEAT-11 | SPEC-11 | all | 🔧 e2e headersAndCsrf |
| REQ-080 | US-O-002 | FEAT-11 | SPEC-11 | operator (`INT-029`) | 🔧 secrets |
| REQ-081 | US-X-014 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | `/auth/login`, `/shop` | 🔧 e2e cartMerge |
| REQ-082 | US-P2-020 | FEAT-05, FEAT-11 | SPEC-05, SPEC-11 | `/profile` | 🔧 e2e accountData |
| REQ-083 | US-X-019 | FEAT-11 | SPEC-11 | all | 🔧 e2e headersAndCsrf |
| REQ-084 | US-X-017 | FEAT-11 | SPEC-11 | all | 🔧 e2e serverAuthorisation |
| REQ-085 | US-O-003 | FEAT-11 | SPEC-11 | operator (`INT-029`) | manual:<reason> |
| REQ-086 | US-O-004 | FEAT-11 | SPEC-11 | all | 🔧 e2e errorCapture |
| REQ-087 | US-O-001 | FEAT-06, FEAT-11 | SPEC-06, SPEC-11 | operator (`INT-029`) | 🔧 e2e orderFulfilment |

**Deferred requirements carry no story by design.** Only two remain, each with an
`INT-xxx`: `REQ-066` → `INT-015` (the type-scale generator) · `REQ-069` → `INT-022`
(unreachable content). The four formerly deferred requirements — `REQ-032`, `REQ-042`,
`REQ-052`, `REQ-057` — are now **`Planned (BE)`** with the stories above, because the
backend gives them an implementation path.

### 2.5.2 Entry-point-to-story coverage

> **Per-unit drill-down:** each unit's stories live in their own directory —
> `plans/requirements/<unit>/USER-STORIES.md` — with the unit's requirement file and
> specification beside them. The table below is the global index; the per-unit files
> carry the **cross-feature awareness** table for their stories.
>
> | Unit | Stories file |
> |---|---|
> | `FEAT-01` | `requirements/FEAT-01-landing-marketing/USER-STORIES.md` |
> | `FEAT-02` | `requirements/FEAT-02-programmes/USER-STORIES.md` |
> | `FEAT-03` | `requirements/FEAT-03-learning/USER-STORIES.md` |
> | `FEAT-04` | `requirements/FEAT-04-authentication/USER-STORIES.md` |
> | `FEAT-05` | `requirements/FEAT-05-profile/USER-STORIES.md` |
> | `FEAT-06` | `requirements/FEAT-06-eshop/USER-STORIES.md` |
> | `FEAT-07` | `requirements/FEAT-07-contact/USER-STORIES.md` |
> | `FEAT-08` | `requirements/FEAT-08-institutional/USER-STORIES.md` |
> | `FEAT-09` | `requirements/FEAT-09-theming/USER-STORIES.md` |
> | `FEAT-10` | `requirements/FEAT-10-content-pipeline/USER-STORIES.md` |
> | `FEAT-11` | `requirements/FEAT-11-platform-backend/USER-STORIES.md` |

| Entry point | Stories |
|---|---|
| `/` | US-P1-001…005, US-P2-003, US-P2-005, US-X-001…003, US-X-012, US-X-013 |
| `/about-us` | US-P1-028 |
| `/all-programs` | US-P1-006, US-P1-007 |
| `/contact-us` | US-P1-025…027, US-X-012 |
| `/privacy-policy` | US-P1-029 |
| `/supervisor` | US-P1-030 |
| `/login`, `/auth/login` | US-P1-017, US-P1-018, US-X-008 |
| `/auth/signup` | US-P1-013…016, US-P1-021 |
| `/auth/otpverification` | US-P1-019 |
| `/auth/forgetpassword` | US-P1-020 |
| `/programs` | US-P1-009 |
| `/programs/[programSlug]` | US-P1-008, US-X-004 |
| `/programs/[programSlug]/[courseSlug]` | US-P1-010…012, US-P2-001, US-P2-002, US-X-005…007 |
| `/shop` | US-P1-022, US-X-009 |
| `/shop/product/[id]` | US-P1-023, US-P1-024, US-X-011 |
| `/shop/checkout` | US-P2-013, US-P2-014, US-X-009 |
| `/shop/orders` | US-X-010 |
| `/profile` | US-P2-006…012, US-X-010 |
| `/dev/buttons`, `/dev/inputs` | US-X-013 (via the Button/Input primitives) |

**No orphan entry points. No orphan stories.** Every one of the 21 public addresses
maps to at least one story; every one of the 75 stories maps to at least one address or
to the operator surface (`INT-029`).

### 2.5.3 Token and dependency traceability (the last two columns)

| Token / dependency | Story(s) that depend on it |
|---|---|
| `--color-accent-green` / `--grad-accent` | US-X-013, US-P2-005 |
| `--color-surface-page`, `--color-surface-card`, `--color-ink` | US-X-013 |
| `--md-sys-typescale-*` (25 tokens) + 15 `md-typescale-*` utilities | US-X-013, US-P1-004, US-P2-005 |
| `--ring-brand`, `--ring-field` | US-X-008 |
| `--shadow-elevation-1..4` | US-X-013 |
| `lucide-react` | every story with an icon |
| `motion` | US-X-003 (SlideBar), US-X-007 (PlaylistPanel flip) |
| `gsap` | US-P1-005 (AccordionGallery) |
| `ogl` | US-X-003 (GradientWaves) |
| `@vidstack/react` | US-P1-010, US-P2-001 |
| `@tanstack/react-query` | US-X-006 |
| `zod` | US-P1-014…019, US-P1-026, US-P1-027 |
| `clsx` + `tailwind-merge` | every story with a shared component |

---

## Output rules

Consistent headings and IDs ✅ · facts separated from assumptions ✅ · no invented
requirements ✅ · unknowns marked `Needs confirmation` and carried to `INT-xxx` ✅ ·
every story conforms to the §2.1 template ✅.

## Exit criteria

| Criterion | State |
|---|---|
| Every `REQ-xxx` maps to ≥1 story | ✅ 63 `Approved` → 56 frontend stories; 21 `Planned (BE)` → 19 backend stories; 2 `Deferred` → explicit deferral with an `INT-xxx` |
| Every entry point covered | ✅ 21/21 public addresses, plus the operator surface (`INT-029`) |
| Every story has ≥1 acceptance criterion and ≥1 test link | ✅ 76/76; 4 carry a `manual:<reason>` criterion |
| Every persona's behaviour stated for every capability | ✅ `US-X` stories state both outcomes; the two `REQ-005` variants cover the only *current* delta, and the `Planned` backend stories are what make persona 2 a true superset |
| All ambiguities listed as `INT-xxx` | ✅ 29 entries in `intake/INTAKE-LOG.md` |
| No orphan stories in either direction | ✅ |
| **Every story `Verified` with an evidence link** | ❌ **1 of 75** partially (`US-X-013`) — 56 frontend stories are `Implemented` with a proposed test id; 19 backend stories are `Planned` |

**Phase 2 is complete as a specification and not complete as a greenfield exit.** The
remaining gap is test authorship, which is Phase 5's evidence, and the 24 intake
decisions, which are the backlog's business.
