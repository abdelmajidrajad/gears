# DESIGN — FEAT-10 Content pipeline

**Unit:** `FEAT-10` · **Directory:** `plans/requirements/FEAT-10-content-pipeline/`
**Requirements:** `REQ-067`…`069` · **Stories:** `US-X-012`
**Design system:** `src/app/globals.css` · `src/app/typescale.css`
**Contract:** `plans/phase-3/TECHNICAL-SPEC.md` §3.4 · **Rules applied:** the Web Interface Guidelines — content handling, typography, locale & i18n, accessibility, hydration safety.
**No implemented code changes.**

> This unit has no screen. Its "design" is the set of rules that decide **how official
> content looks and behaves wherever it is rendered** — so that the academy's voice,
> numerals and links are identical on every surface.

---

## 1. Surfaces — where official content is rendered

| Content | Home | Rendered on |
|---|---|---|
| The academy's full name | `src/lib/academy.ts` | the landing hero, the auth brand panel, the footer, the supervisor page |
| The tagline | `src/lib/academy.ts` | the landing hero, the auth brand panel |
| The mission | `src/lib/academy.ts` | the landing vision section, the auth brand panel, the about page |
| The vision | `src/lib/academy.ts` | the landing vision section, the about page hero (`metadata.description`) |
| The 5 official statistics | `landing/data/metrics.ts` | the landing metrics section (count-up) |
| The 7 official goals | the about page + the landing | `/`, `/about-us` — **two copies today** |
| The supervisor's biography | `src/lib/academy.ts` | `/supervisor`, the about page's supervisor section |
| The social channels | `src/lib/academySocial.ts` | the landing footer (5), the contact page (4) |
| The academy's contact address | two places | `/contact-us` (`info@gheras-3elm.com`), the privacy policy (`privacy@gheras.academy`) — **contradictory** |
| The catalogue | `features/*/data/*.ts` | `/all-programs`, `/programs/[slug]`, the landing rails |

---

## 2. Component map

| Need | Use | Action |
|---|---|---|
| Official statement renderer | — | ➕ **does not exist** — each surface imports the strings and lays them out itself. A `<AcademyStatement>` that renders name/tagline/mission/vision identically everywhere would make the rule enforceable rather than conventional |
| Statistic figure | `CountUp` + `MetricsSection` | ✓ exists |
| Goal list | the landing section + the about section | ✓ exist — ➕ two implementations, one source needed |
| Social channel list | `ContactSocialLinks`, `Footer` | ✓ exist — ➕ two shapes, one source (`SOCIAL_LINKS` is exported twice) |
| Icon for a channel | lucide + hand-inlined brand SVGs | ✓ — lucide dropped brand icons, so the footer inlines them |
| Link rendering | `next/link` for navigation; `mailto:` / `tel:` for contacts | ✓ |

---

## 3. The rules — how official content must be rendered

### 3.1 One statement, one rendering

| Rule | Why |
|---|---|
| The academy's name, tagline, mission and vision are imported from `src/lib/academy.ts` and rendered by **one** component | Today five surfaces import the strings and lay them out independently — the words agree, the presentation does not |
| The seven goals exist in **one** module | Today they are written twice (`/`, `/about-us`) — the first place they drift |
| The social channels exist in **one** module | Today `SOCIAL_LINKS` is exported twice, with two shapes and two memberships (5 vs 4 channels) |
| The contact address exists in **one** module | Today the contact page and the privacy policy publish **different addresses** (`INT-028`) |

### 3.2 Typography for official content

| Content | Role | Measure | Notes |
|---|---|---|---|
| The academy's name | `md-typescale-headline-large` | — | `translate="no"` |
| The tagline | `md-typescale-title-medium` | — | |
| The mission / vision statements | `md-typescale-body-large` | `.md-reading` (65ch) | the academy's prose is long — it must not run the full width |
| The 5 statistics | `md-typescale-headline-medium` | — | `tabular-nums` so the count-up does not jitter |
| The 7 goals | `md-typescale-title-medium` (title) + `md-typescale-body-medium` (text) | `.md-reading` | numbered |
| The supervisor's biography | `md-typescale-body-large` | `.md-reading` | |
| A programme title | `md-typescale-title-medium` | — | `translate="no"`; `line-clamp-2` on a card |
| A programme description | `md-typescale-body-medium` | — | `line-clamp-3` on a card, full on the detail page |

### 3.3 Numerals — the rule that is easiest to break

| Where | Numerals | Why |
|---|---|---|
| The academy's own statistics and the supervisor's dates | **As printed in the PDF** — Arabic-Indic (`١٤١١هـ — ١٩٩١م`) | they are quotations |
| The catalogue's counts (1 240 students, 4.8 rating) | **Western**, via `Intl.NumberFormat` | they are computed values |
| The dashboard's counts | **Western**, via `ar-EG-u-nu-latn` | `profile/utils/relativeTime.ts` already commits to this |
| The result counts ("11 برنامج") | ➕ `Intl.NumberFormat` **and** `Intl.PluralRules` | Arabic has three plural forms — 11 is `برنامجًا`, not `برنامج` |

**A single view must not mix the two systems.** The landing page quotes the PDF's
Arabic-Indic statistics and computes its own counts — ➕ it must not show both styles in
the same viewport without a reason.

### 3.4 Links

| Kind | Must be | Why |
|---|---|---|
| Internal navigation | `next/link` | Cmd/Ctrl-click and middle-click |
| E-mail | `mailto:` with the address from the single source | two addresses today |
| Phone | `tel:` with the dial code and the national number grouped | the number must be callable |
| Social | the `href` from `src/lib/academySocial.ts` | the `x` channel is a **placeholder** — it must be visually marked as not-yet-real, or hidden |
| A map | the `MAP_EMBED_URL` / `DIRECTIONS_URL` pair | ➕ the embed needs a `title` and a keyboard-reachable fallback |

---

## 4. The four error places

| Place | When | What shows |
|---|---|---|
| Field | — | not used — this unit has no inputs |
| Form | — | not used |
| Section | a surface's content is missing | ➕ **no fallback** — if a module is imported but its record is absent, the surface renders an empty hole. Every consumer needs an `EmptyState` |
| Page | — | not used |

**The realistic failure here is not an error state — it is a missing record.** A
programme without artwork, a metric without a value, a channel without a URL. Each needs
an explicit fallback (a placeholder gradient, an em dash `—`, a hidden entry).

---

## 5. Persona behaviour

**None.** Official content is identical for a guest and a signed-in student. The only
exceptions are the two **contact** surfaces — the enquiry form's success panel and the
acknowledgement e-mail — which are addressed to a person rather than published.

---

## 6. Accessibility checklist

| Rule | Status | Note |
|---|---|---|
| Official prose has a reading measure | ✓ | `.md-reading { max-inline-size: 65ch }` — ➕ apply it to the mission and the vision, which are long |
| Headings hierarchical | ➕ | the official statements use `headline`/`title` roles — but the order must be verified per surface |
| `translate="no"` on brand names | ➕ | **not set anywhere** — the academy's name, the programme titles, the supervisor's name |
| Decorative images `alt=""` | ✓ | the logo; ➕ the decorative landing images |
| Meaningful images have a real alt | ✓ | each programme has an `imageAlt` — ➕ confirm it is passed to the `<Image>` |
| Links have discernible text | ➕ | a social icon-only link needs an `aria-label` with the channel name |
| A placeholder link is not a link | ➕ | the `x` channel has `placeholder: true` — it must not render as a working link |
| Numbers announced correctly | ➕ | `4.8 من 5` — a bare `★ 4.8` is ambiguous |
| Numerals via `Intl.*` | ➕ | `Intl.NumberFormat` for counts, `Intl.PluralRules` for the Arabic plurals |
| Dates via `Intl.DateTimeFormat` | ➕ | the supervisor's dates are quoted — ➕ keep them as quoted, but any computed date must use `Intl` |
| The mission is a quotation | ✓ | ➕ it must not be re-worded by a component |
| Hydration safety | ✓ | ➕ a computed date or a "today" string rendered at build time would mismatch |

---

## 7. Motion & theming

Content is not animated; the **containers** are.

| Element | Motion | Reduced-motion |
|---|---|---|
| The metric counters | count-up | ➕ must land on the final value immediately |
| The goal list reveal | `opacity` + `transform` | ➕ verify it stops |
| The image lazy-load | a fade-in | stops |

**Theming.** Official content uses `text-ink` for the statement and `text-secondary` for
its context. The academy's brand colours appear in the **fixed** tokens (the hero's
gradient, the gold gradient text), never in a theme-dependent one — a quotation that
changes colour with the theme stops being a quotation.

---

## 8. Copy & content

- The academy's formal name is `أكاديميَّة غراس العلم لدراسة العلوم الشَّرعيَّة` — with
  its diacritics. Do not strip them.
- The tagline, the mission and the vision are quotations — verbatim, with their
  punctuation.
- The goals are numbered 1–7 in the PDF's order.
- The statistics carry their captions: `طالب` · `مصنّف` · `محاضرة` · `دولة` · `متابع`.
- The channel labels: `تلغرام` · `يوتيوب` · `انستغرام` · `فيسبوك` · `إكس (تويتر)`.
- ➕ The `x` channel's label says it is a placeholder nowhere — decide whether to hide it
  or to mark it.
- The contact address: **one** address, once decided (`INT-028`).

---

## 9. Edge cases & failure modes

| Case | Design |
|---|---|
| A programme has no artwork | the `thumb: [c1, c2]` gradient placeholder — never a broken image |
| A programme has no English title | the English line is omitted, not blanked |
| A statistic is zero | hide the figure rather than showing `0` |
| The `x` channel is a placeholder | hide it, or mark it as "قريبًا" |
| A long mission paragraph | `.md-reading` + `break-words` |
| Two surfaces need the same string | ➕ they must import it, not re-type it — this is the rule the review must check |
| A content module is imported but empty | the surface must render an `EmptyState`, not a hole |
| A numeral style changes in one place | the view mixes numeral systems — the review must catch it |

---

## 10. Open design questions

| # | Question | Blocked by |
|---|---|---|
| 1 | Should an `<AcademyStatement>` component be introduced so the official copy is rendered by one code path? | `INT-025` |
| 2 | Where do the seven goals live so both pages share them? | `INT-025` |
| 3 | Which contact address is the academy's? | `INT-028` |
| 4 | Is the `x` channel hidden or marked as a placeholder? | `INT-028` |
| 5 | Do the landing's quoted Arabic-Indic statistics and its computed Western counts sit in the same viewport? | `INT-012` |
| 6 | Should the catalogue's English titles become a visible secondary line, or be retired? | `INT-013` |
