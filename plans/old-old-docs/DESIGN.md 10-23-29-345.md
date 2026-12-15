# DESIGN — FEAT-07 Contact & enquiry

**Unit:** `FEAT-07` · **Directory:** `plans/requirements/FEAT-07-contact/`
**Requirements:** `REQ-053`…`057`, `REQ-077` · **Stories:** `US-P1-025`…`027`, `033`
**Design system:** `src/app/globals.css` · `src/app/typescale.css` · `src/components/{Button,Input,PageHero}`
**Rules applied:** Web Interface Guidelines — forms (labels, autocomplete, focus-first-error, paste), accessibility, error placement, content handling, images, copy, locale & i18n, safe areas, hydration safety.

> The contact page carries the academy's only public submission form. Its design has one
> hard rule: **the visitor must always know whether their message was sent.**

---

## 1. Screens & layout

### 1.1 `/contact-us`

```
┌──────────────────────────────────────────────────────────────┐
│  [ContactHero: title · subtitle · channel chips]             │
├──────────────────────────────────────────────────────────────┤
│  CHANNELS (4 cards)                                          │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                 │
│  │📧      │ │📱      │ │🕐      │ │📍      │                 │
│  │info@…  │ │+966 …  │ │ hours  │ │ address│                 │
│  └────────┘ └────────┘ └────────┘ └────────┘                 │
├──────────────────────────────────────────────────────────────┤
│  CONTACT BENTO GRID                                         │
│  ┌───────────────┬──────────────┐                            │
│  │  ENQUIRY FORM │     MAP      │                            │
│  │  (the form)   │   (embed)    │                            │
│  └───────────────┴──────────────┘                            │
├──────────────────────────────────────────────────────────────┤
│  SOCIAL LINKS  ·  فتيات غراس COMMUNITY BAND                  │
└──────────────────────────────────────────────────────────────┘
```

| Region | Content | Type role | Tokens |
|---|---|---|---|
| Contact hero | title, subtitle, channel chips | `md-typescale-headline-large` | `bg-surface-page` |
| Channel cards | e-mail, phone, hours, address | `md-typescale-title-medium` | `bg-surface-card`, `shadow-elevation-1` |
| Enquiry form | 5 fields + a submit | `md-typescale-body-medium` | `bg-surface-card`, `border-divider` |
| Map | the Google Maps embed | — | `border-divider`, `rounded-2xl` |
| Social links | 5 channels | `md-typescale-body-medium` | `text-accent-green` |
| Community band | the فتيات غراس channels | `md-typescale-title-medium` | `bg-surface-card-alt` |
| Form success | the acknowledgement | `md-typescale-title-medium` | `bg-surface-card` |

**Responsive.** Above `lg` the form and the map sit side by side (the form wider).
Below `lg` the form comes first, then the map. The channel cards become a 2 × 2 grid
below `sm` and a single column below 360 px.

**RTL.** The bento grid's asymmetry must be expressed with logical properties so it
mirrors correctly — the map is on the inline-end in RTL, not "the right".

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Field inputs | `Input` (`iconPosition: prefix`, `hasError`) | ✓ exists |
| Textarea for the message | — | ➕ **there is no textarea component** — the message field is the longest text input in the app; it needs a multi-line variant with a visible character count |
| Subject select | `contact/components/*` | ✓ exists — ➕ per the guidelines a native `<select>` needs explicit `background-color`/`color` in both themes |
| Submit | `Button variant="elevated" tone="primary"` | ✓ exists |
| Honeypot | a visually hidden `website` field | ✓ exists — ➕ it must be `aria-hidden="true"` **and** `tabIndex={-1}` **and** `autoComplete="off"`, otherwise a screen reader announces a phantom field |
| Channel card | `ChannelCard` | ✓ exists |
| Bento grid | `ContactBentoGrid` | ✓ exists |
| Map | `ContactMap` | ✓ exists |
| Social icons | `ContactSocialLinks`, `SocialIcons` | ✓ exists |
| Community band | `ContactCommunityBand` | ✓ exists |
| Success panel | the form's `submitted` state | ✓ exists — `role="status"` + `aria-live="polite"` |
| Error summary | the form's blocked state | ✓ exists — `role="alert"` |
| Field error | `Input`'s `hasError` | ✓ exists |
| Toast | — | ❌ **no toast kit** — and the contact form deliberately uses an inline summary instead. Do not introduce one |

---

## 3. Interaction & state design — the required logic

| Story | Trigger | State | UI | Copy (Arabic) |
|---|---|---|---|---|
| `US-P1-025` | page render | content | 4 channel cards + the map + the social links | `البريد الإلكتروني` · `الهاتف` · `ساعات العمل` · `العنوان` |
| `US-P1-026` | blur / submit | `invalid` | the message under each failing field | `الرجاء إدخال الاسم الكامل` · `البريد الإلكتروني غير صحيح` · `رقم الهاتف غير صحيح` · `الرجاء اختيار نوع الاستفسار` · `الرسالة قصيرة جداً` · `الرسالة طويلة جداً (الحد الأقصى 2000 حرف)` · `الرجاء كتابة رسالتك` |
| `US-P1-026` | submit with errors | `blocked` | a summary **above** the fields listing what to fix, `role="alert"`; the first error takes focus | `يرجى تصحيح الحقول المميزة أدناه` |
| `US-P1-027` | a filled honeypot | `submitted` | the form reports success and **nothing is sent** | the same success panel as a real send |
| `US-P1-033` | a valid submission | `sending` → `sent` | the button spins, then the success panel with a "send another" action | `تم استلام رسالتك` · `سنتواصل معك قريبًا.` · `إرسال رسالة أخرى` |
| `US-X-012` | page render | content | the community channels + the social links | — |

**The required logic is the delivery guarantee.** Today the success panel means *"the
message was handed to your mail client"* — which is not the same as *"the academy has
your message"*. `REQ-077` changes what the success panel is allowed to claim. Until
then, the panel's copy must not overstate it.

**The honeypot is a silent path.** It must look identical to a real success — otherwise
a bot can detect it.

---

## 4. The four error places

| Place | When | What shows | Rule |
|---|---|---|---|
| **Field** | a value fails its rule | the message under the field; `aria-invalid` + `aria-describedby` | ✅ the pattern exists |
| **Form** | the submission is blocked | a summary above the fields, `role="alert"`, focus to the first error | ➕ **focus-first-error is missing** |
| **Section** | the map fails to load | ➕ **missing** — the map is an iframe; a failure leaves a blank box. It needs a static fallback with the address and a "open in maps" link |
| **Page** | the route is unknown | the segment 404 | ✓ |

**The rule that matters here:** the enquiry form's field errors and the form summary are
**different places** — the field error tells the user what is wrong with one input, the
summary tells them what to do next. Both are needed; neither replaces the other.

---

## 5. Persona behaviour

| Story | Guest | Signed-in student |
|---|---|---|
| `US-P1-025` | identical | identical |
| `US-P1-026` | identical | identical |
| `US-P1-027` | identical | identical |
| `US-P1-033` | identical | identical |
| `US-X-012` | identical | identical |

**No persona difference in this unit** — and that is correct: a visitor who wants to
contact the academy should not be asked to sign in first.

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| Form controls labelled | ✓ | ➕ confirm each field has a `<label htmlFor>` |
| `autocomplete` + a meaningful `name` | ➕ | `name`, `email`, `tel`, and the subject select |
| `autocomplete="off"` on non-auth fields | ➕ | the notes field |
| Correct `type` / `inputmode` | ➕ | `type="email"`, `type="tel"` + `inputMode="tel"`, the message is a `<textarea>` |
| `spellCheck={false}` on the e-mail | ➕ | **not set today** |
| Never block paste | ✓ | nothing prevents paste — keep it |
| Labels clickable | ➕ | verify `htmlFor` |
| Errors inline next to fields | ✓ | |
| Focus the first error on submit | ➕ | missing |
| Submit stays enabled until the request starts | ✓ | the button spins during `submitting` |
| Placeholders end with `…` | ➕ | e.g. `اكتب رسالتك…` |
| The message field needs a visible limit | ➕ | **the schema caps it at 2000 characters; the UI must show the count** — and the character count must not be the only limit (a screen reader needs the limit announced) |
| Async updates announced | ✓ | the success panel is `role="status"` + `aria-live="polite"`; the form summary is `role="alert"` |
| The honeypot is hidden from assistive tech | ➕ | `aria-hidden="true"` + `tabIndex={-1}` + `autoComplete="off"` |
| Icon-only buttons need `aria-label` | ➕ | the channel-card icons, the social icons, the map's "open in maps" action |
| Decorative icons `aria-hidden="true"` | ✓ | the channel icons |
| Links use `<a>`/`<Link>` | ✓ | the e-mail, the phone and the social links — ➕ the phone link needs `tel:` and the e-mail needs `mailto:` |
| Images need `alt` | ✓ | the map iframe needs a `title` |
| The map iframe is keyboard-scrollable | ➕ | an iframe swallows the keyboard unless it is `tabIndex={0}` |
| Long message handling | ✓ | a textarea scrolls; ➕ `break-words` for pasted URLs |
| Headings hierarchical | ➕ | one `<h1>` |
| `scroll-margin-top` on anchors | ✓ | 5rem — the channel chips may jump to a section |
| Hover states | ✓ | the channel cards and the links |
| Touch targets | ➕ | the channel cards and the social icons must clear 44 px |
| `touch-action: manipulation` | ➕ | not set in the app |
| Safe areas | ➕ | the form's submit button sits above the safe-area inset on mobile |
| Native `<select>` in dark mode | ➕ | the subject select |
| Copy: specific labels | ✓ | `إرسال الرسالة` ✓ — `إرسال` alone would be the anti-pattern |
| Error messages include a fix | ✓ | `الرجاء كتابة رسالتك` ✓ |
| Locale: `translate="no"` | ➕ | the e-mail address and the phone number |
| Hydration safety | ✓ | the page is a client component; the map embed is the risk — ➕ the iframe URL is a constant ✓ |

---

## 7. Motion & theming

| Element | Motion | Reduced-motion |
|---|---|---|
| Field error appearing | `opacity` + a small `transform` | ➕ verify it stops |
| Form success panel | `opacity` + `transform` | stops |
| Channel card hover | `transform` + `shadow` | stops |
| Map | none | n/a |
| Community band | `transform` on scroll | ➕ verify it stops |

**Theming.** Channel cards use `bg-surface-card` + `border-divider` + `shadow-elevation-1`;
the social links use `text-accent-green` (light) / `dark:text-green-leaf`; the map's
border uses `border-divider`. The community band uses `bg-surface-card-alt`. Nothing on
this page may hardcode a colour.

---

## 8. Copy & content

- The form's copy lives in `src/features/contact/config/contact-config.ts` — **keep it
  there**; ➕ the validation messages are the exception and live inline in
  `contact/schema/index.ts` (`INT-025`).
- The channel values come from `contact/data/contact.ts`; the social hrefs come from
  `src/lib/academySocial.ts`.
- The hours read `الأحد – الخميس: 9:00 صباحًا – 6:00 مساءً` — ➕ times should use
  `Intl.DateTimeFormat` if they ever become dynamic.
- The inquiry subjects come from `INQUIRY_TYPES` — ➕ the list is data, and the select
  must render exactly it.
- The success panel must **not** claim the academy has the message until `REQ-077`
  ships. Today it can only say the message was handed to the visitor's mail client.
- The phone number is `+966 …` — ➕ the dial code and the national number must be
  visually grouped, and the whole thing must be copyable.

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| The message is empty | the field error — never a silent no-op |
| The message is 2001 characters | the field error; the count shows `2000/2000` at the limit |
| The e-mail has a typo | the field error, with the expected pattern in the placeholder |
| The honeypot is filled | the success panel, and **nothing is sent** |
| The map is blocked or slow | ➕ a static fallback: the address, the coordinates, and an "open in maps" link |
| The visitor has no mail client | ➕ today the `mailto:` silently does nothing — `REQ-077` fixes this by delivering server-side |
| The office is closed | the hours card says so; no other behaviour changes |
| A very long pasted URL in the message | `break-words` |
| The visitor abandons the form halfway | ➕ **no draft is kept** — decide whether the form should persist its contents (`INT-012`) |
| The form is submitted twice | the button disables during `submitting` |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | What does the success panel say before the server-side delivery exists? | `INT-005` |
| 2 | Should the subject select be replaced by a radio group (better on mobile, worse with 5+ options)? | `INT-012` |
| 3 | Should the map be lazy-loaded with a static poster until it is scrolled into view? | `INT-012` |
| 4 | Does the form need a draft that survives a reload? | `INT-012` |
| 5 | Where does the consent checkbox go, and what does it link to? | `INT-012` |
| 6 | Should the enquiry be answerable from an operator inbox inside the product? | `INT-029` |
