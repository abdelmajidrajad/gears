# SPEC-07 — FEAT-07 Contact & enquiry

**Purpose.** Give a visitor every way to reach the academy, and let them send an enquiry
that actually **arrives**.
**Layer:** `FE` (frontend, as built) + `BE` (store, delivery, acknowledgement) · **Requirements:** `REQ-053`…`057`, `REQ-077` · **Stories:** `US-P1-025`…`027`, `033`
**Derived from:** `plans/phase-3/TECHNICAL-SPEC.md` §3.3–§3.5 · `plans/phase-3/DATABASE-DESIGN.md` §3.7 · `plans/phase-1/REQUIREMENTS.md` §9
**No implemented code changes.**

## 1. Entry points & access

| Address | Persona access | Rendering | Notes |
|---|---|---|---|
| `/contact-us` | Public, both personas, identical | server shell → client | `metadata` + `robots: index/follow`. **No account is required** — and none should be |

## 2. Data & domain model

| Type | Source | Notes |
|---|---|---|
| `Enquiry` | `src/features/contact/schema/index.ts` | `fullName`, `email`, `phone?`, `subject`, `message` (≤ 2000), `honeypot` |
| `ContactChannel` | `src/features/contact/data/contact.ts` | `CONTACT_CHANNELS` — e-mail, phone, address, hours, each with a `href` |
| `SocialLink` | same | `SOCIAL_LINKS` — a **second** export of the same name (see §8) |
| `FatayatGheras` | same | `FATAYAT_GHERAS` — the فتيات غراس community channels (label, description, 4 channels) |
| `SubmitState` | `contact/components/ContactForm.tsx:14` | `'idle' \| 'submitting' \| 'submitted' \| 'error'` — one of the app's eight status vocabularies |

**Validation** (`contact/schema/index.ts`):

| Field | Rule | Message |
|---|---|---|
| `fullName` | 2–100 characters | `الاسم قصير جداً` / `الاسم طويل جداً` / `الرجاء إدخال الاسم الكامل` |
| `email` | a valid e-mail | `الرجاء إدخال البريد الإلكتروني` / `البريد الإلكتروني غير صحيح` |
| `phone` | optional; `/^[\d\s\-\+\(\)]{7,20}$/` | `رقم الهاتف غير صحيح` |
| `subject` | non-empty, one of `INQUIRY_TYPES` | `الرجاء اختيار نوع الاستفسار` |
| `message` | 10–2000 characters | `الرسالة قصيرة جداً` / `الرسالة طويلة جداً (الحد الأقصى 2000 حرف)` / `الرجاء كتابة رسالتك` |
| `honeypot` | must be **empty** | `z.string().max(0)` — a non-empty value fails the whole schema |

## 3. Server contracts

**None as built** — the submission is handed to the visitor's mail client via `mailto:`
(`ContactForm.tsx:88`). Planned — **on the Spring Boot API** (`gears-academy-api`, `DEC-007`):

| Contract | Purpose |
|---|---|
| `POST /api/enquiries` | validate, store the enquiry, deliver it, acknowledge it, and set `delivered_at` / `acked_at` |
| `GET /api/enquiries` | the operator's inbox (staff only) — scoped by `INT-029` |

## 4. Session & access

**None.** The enquiry form works for a guest and for a signed-in student identically,
and no personal data is written anywhere today. The enquiry is **not** linked to a
user — an enquiry may be anonymous.

## 5. Integration contracts

| Contract | As built | Planned |
|---|---|---|
| Google Maps | `MAP_EMBED_URL` — an embed iframe; `DIRECTIONS_URL` for directions | unchanged |
| E-mail | **`mailto:`** — the visitor's own mail client opens with a pre-filled subject and body | A real delivery: the enquiry reaches the academy's inbox and the sender is acknowledged (`REQ-077`) |
| Anti-spam | the honeypot field | unchanged — and complemented by the platform's rate limiting (`REQ-073`) |

## 6. State model

| State | Where | Shape |
|---|---|---|
| Form values, touched flags, per-field error map | `ContactForm` | local `useState`; a field error appears **only after** the field has been touched |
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
| `SOCIAL_LINKS` exported twice | Same name, different shape, 4 channels here vs 5 in the footer — the `x` channel is dropped | `INT-025` |
| The `mailto:` handoff leaks the enquiry to the visitor's mail provider | The message leaves the site through a channel the academy does not control | `REQ-077` |
| No operator inbox | Nobody receives an enquiry in a list they can work from | `INT-029` |
| No textarea component | The message field is the longest text input in the app | `INT-023` |

## 9. Diagrams — UML class diagram

The enquiry is a **record the academy owns**; the visitor's mail client is only the
current, temporary delivery route.

```mermaid
classDiagram
    class ContactPage {
        +ContactChannel[] channels
        +render() JSX
    }

    class ContactForm {
        +Enquiry enquiry
        +FieldError[] errors
        +SubmitState state
        +onSubmit(enquiry) void
        +onReset() void
    }

    class Enquiry {
        +string fullName
        +string email
        +string phone
        +string subject
        +string message
        +string honeypot
    }

    class InquiryType {
        <<enumeration>>
        general
        programs
        shop
        certificates
        other
    }

    class ContactChannel {
        +string id
        +string label
        +string value
        +string href
        +IconName iconName
    }

    class FatayatGheras {
        +string label
        +string description
        +ContactChannel[] channels
    }

    class SubmitState {
        <<enumeration>>
        idle
        submitting
        submitted
        error
    }

    class EnquiryApi {
        +submit(enquiry) EnquiryReceipt
    }

    class EnquiryReceipt {
        +UUID id
        +Instant createdAt
        +Instant deliveredAt
        +Instant ackedAt
    }

    class MailProvider {
        +deliver(enquiry) void
        +acknowledge(enquiry) void
    }

    ContactPage --> ContactChannel
    ContactPage --> ContactForm
    ContactPage --> FatayatGheras
    ContactForm --> Enquiry
    ContactForm --> SubmitState
    Enquiry --> InquiryType
    EnquiryApi ..> MailProvider : calls
    EnquiryApi ..> EnquiryReceipt : returns
```

## 10. Diagrams — sequence diagram

The **delivery guarantee** flow — what `REQ-057` / `REQ-077` change.

```mermaid
sequenceDiagram
    actor Visitor
    participant Form as ContactForm
    participant Api as gears-academy-api
    participant Db as PostgreSQL
    participant Mail as MailProvider

    Visitor->>Form: fill and submit
    Form->>Form: zod validation (name, e-mail, phone, subject, message, honeypot)
    alt a field is invalid
        Form-->>Visitor: the field error + a form summary
    else the honeypot is filled
        Form->>Api: POST /api/enquiries
        Api->>Api: the honeypot check → silently accept, deliver nothing
        Api-->>Form: 201 (looks identical to a real send)
        Form-->>Visitor: the success panel
    else valid
        Form->>Api: POST /api/enquiries
        Api->>Api: Bean Validation (authoritative)
        Api->>Db: INSERT enquiries
        Api->>Mail: deliver to the academy's inbox
        Mail-->>Api: accepted → delivered_at
        Api->>Mail: acknowledge the sender
        Mail-->>Api: accepted → acked_at
        Api-->>Form: 201 { id, created_at, delivered_at, acked_at }
        Form-->>Visitor: "تم استلام رسالتك" + "سنتواصل معك قريبًا."
    end
```

**Today** the same form ends at `mailto:` — the visitor's own mail client opens and the
academy receives nothing it controls. That is the whole of `REQ-057`.

## 11. Diagrams — Postgres ERD

This feature **owns** `enquiries`. There is deliberately **no** `user_id`: an enquiry may
be anonymous, and linking it would make the table's PII surface depend on whether the
visitor happens to be signed in.

```mermaid
erDiagram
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

    FEAT_07_VIEW {
        uuid user_id "not linked — an enquiry may be anonymous"
    }
```

**JPA notes.** `Enquiry` is a standalone `@Entity` with **no** relation to `User`; `email`
is a `citext` column; `delivered_at` and `acked_at` are nullable timestamps that make
the delivery state observable — `delivered_at IS NULL` is the operator's work queue.
Full schema: `../../phase-3/DATABASE-DESIGN.md` §2, §9.

## Cross-feature links

| Direction | What |
|---|---|
| Reads from `FEAT-10` | The social channel URLs (`US-X-012`) |
| Shares an identity with `FEAT-08` | The academy's contact address — currently contradictory (`INT-028`) |
| Will consume `FEAT-11` | The enquiry store, the delivery provider and the operator inbox |
| Consumes `FEAT-09` | Tokens and both theme axes for the form and the map |
| Owns 1 table | `enquiries` — `plans/phase-3/DATABASE-DESIGN.md` §3.7 |
