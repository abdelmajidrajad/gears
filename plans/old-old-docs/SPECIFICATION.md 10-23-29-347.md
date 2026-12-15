# SPEC-07 — FEAT-07 Contact & enquiry

**Purpose.** Give a visitor every way to reach the academy, and let them send an enquiry
that actually **arrives**.
**Layer:** `FE` (frontend, as built) + `BE` (store, delivery, acknowledgement)
**Requirements:** `REQ-053`…`057`, `REQ-077` · **Stories:** `US-P1-025`…`027`, `033`

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/contact-us` | Public, both personas, identical | server shell → client | The only public **submission** form in the product |

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `Enquiry` | `src/features/contact/schema/index.ts` | `fullName`, `email`, `phone?`, `subject`, `message` (≤ 2000), `honeypot` |
| `ContactChannel` | `src/features/contact/data/contact.ts` | `CONTACT_CHANNELS` — e-mail, phone, address, hours, and a `href` per channel |
| `SocialLink` | same | `SOCIAL_LINKS` — a **second** export of the same name (see §8) |
| `FatayatGheras` | same | `FATAYAT_GHERAS` — the فتيات غراس community channels (label, description, 4 channels) |
| `SubmitState` | `contact/components/ContactForm.tsx:14` | `'idle' \| 'submitting' \| 'submitted' \| 'error'` — one of the app's eight status vocabularies |

**Validation** (`contact/schema/index.ts`):

| Field | Rule | Message |
|---|---|---|
| `fullName` | 2–100 characters | "الاسم قصير جداً" / "الاسم طويل جداً" / "الرجاء إدخال الاسم الكامل" |
| `email` | valid e-mail | "الرجاء إدخال البريد الإلكتروني" / "البريد الإلكتروني غير صحيح" |
| `phone` | optional; `/^[\d\s\-\+\(\)]{7,20}$/` | "رقم الهاتف غير صحيح" |
| `subject` | non-empty (one of `INQUIRY_TYPES`) | "الرجاء اختيار نوع الاستفسار" |
| `message` | 10–2000 characters | "الرسالة قصيرة جداً" / "الرسالة طويلة جداً (الحد الأقصى 2000 حرف)" / "الرجاء كتابة رسالتك" |
| `honeypot` | must be **empty** | `z.string().max(0)` — a non-empty value fails the whole schema |

## 3. Server contracts

**None as built** — the submission is handed to the visitor's own mail client via
`mailto:` (`ContactForm.tsx:88`).

**Planned** (`REQ-077`):

| Contract | Purpose |
|---|---|
| `POST /api/enquiries` | validate, store the enquiry, deliver it, acknowledge it |
| `GET /api/enquiries` | the operator's inbox (staff only) — `INT-029` |

## 4. Session & entitlement

**None.** The enquiry form works for a guest and for a signed-in student identically,
and no personal data is written anywhere today.

## 5. Integration contracts

| Contract | As built | Planned |
|---|---|---|
| Google Maps | `MAP_EMBED_URL` — an embed iframe; `DIRECTIONS_URL` for directions | unchanged |
| E-mail | **`mailto:`** — the visitor's own mail client opens with a pre-filled subject and body | A real delivery: the enquiry reaches the academy's inbox and the sender is acknowledged (`REQ-077`) |
| Anti-spam | The honeypot field | unchanged — and complemented by the platform's rate limiting (`REQ-073`) |

## 6. State model

| State | Where | Shape |
|---|---|---|
| Form values, touched flags, per-field errors | `ContactForm` | local `useState`; a field error appears only after it has been touched |
| Submit state | `ContactForm` | `SubmitState` — `idle → submitting → submitted \| error` |
| Honeypot | `ContactForm` | a hidden `website` field; a filled value makes the submit "succeed" while handing nothing off |

**Deliberate decision:** a blocked submit shows an **inline summary**, never a toast.
There is no toast kit in the app at all (`INT-023`).

## 7. Content & copy sources

| What | Source |
|---|---|
| The form's copy | `src/features/contact/config/contact-config.ts` — centralised ✅ |
| The validation messages | `src/features/contact/schema/index.ts` — **inline with the rules** (`INT-025`) |
| Channels, hours, address, map | `src/features/contact/data/contact.ts` |
| The social hrefs | `src/lib/academySocial.ts` — the single source (`US-X-012`, owned by FEAT-10) |

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **The enquiry never reaches the academy's inbox.** `mailto:` opens the *visitor's* mail client | The academy's only public lead channel is unreliable — and the visitor is not told | `INT-005` / `REQ-057`, `REQ-077` |
| **No consent gate** | The privacy policy is not linked from the form and no consent is captured | `INT-012` |
| Two contact e-mail addresses | `privacy@gheras.academy` (privacy policy) vs `info@gheras-3elm.com` (contact page) — two addresses for one organisation | `INT-028` |
| `SOCIAL_LINKS` exported twice | Same name, two shapes, 4 channels here vs 5 in the footer — the `x` channel is dropped | `INT-025` |
| The `mailto:` handoff leaks the enquiry to the visitor's mail provider | The message leaves the site through a channel the academy does not control | `REQ-077` |
| No operator inbox | Nobody receives an enquiry in a list they can work from | `INT-029` |

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-10` | The social channel URLs (`US-X-012`) |
| Shares an identity with `FEAT-08` | The academy's contact address — currently contradictory (`INT-028`) |
| Will consume `FEAT-11` | The enquiry store, the delivery provider and the operator inbox |
| Consumes `FEAT-09` | Tokens and both theme axes for the form and the map |
