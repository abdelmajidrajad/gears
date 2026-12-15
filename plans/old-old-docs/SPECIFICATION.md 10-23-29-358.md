# SPEC-10 — FEAT-10 Content pipeline

**Purpose.** Give the site one place to change an official statement, and one place
where every piece of content data lives.
**Layer:** `FE` (frontend, as built) · **Requirements:** `REQ-067`…`069` · **Stories:** `US-X-012`

## 1. Entry points & access

**None.** No route, no page, no component of its own — this unit is a set of modules
that other units import.

## 2. Data & domain model

| Module | Contents | Consumers |
|---|---|---|
| `src/lib/academy.ts` | `ACADEMY_NAME`, `ACADEMY_IDENTITY`, `ACADEMY_TAGLINE`, `ACADEMY_MISSION`, `ACADEMY_VISION`, `SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY` | FEAT-01, FEAT-04, FEAT-05, FEAT-08 |
| `src/lib/academySocial.ts` | `ACADEMY_SOCIAL_CHANNELS` — telegram, youtube, instagram, facebook, x (the last flagged `placeholder: true`) | FEAT-01, FEAT-07 |
| `programs/data/programs.ts` | 11 `Program` records + artwork imports | FEAT-02, FEAT-03 |
| `programs/data/courses.ts` | 25 `Course` records | FEAT-02, FEAT-03 |
| `programs/data/lessons.ts` | 51 `Lesson` records | FEAT-03 |
| `programs/data/programDetails.ts` | 11 `ProgramDetails` bundles | FEAT-02 |
| `programs/data/categories.ts` | `PROGRAM_CATEGORIES` | FEAT-02 |
| `landing/data/{metrics,courses,categories,offers,Testimonials,landingSections,footer}.ts` | landing content | FEAT-01 |
| `eshop/data/{products,reviews,mockOrders}.ts` | 12 products, 12 reviews, 7 orders | FEAT-06 |
| `auth/data/{mockData,authOptions}.ts` | 3 users, 44 countries | FEAT-04 |
| `contact/data/contact.ts` | channels, `SOCIAL_LINKS`, `FATAYAT_GHERAS`, map URLs | FEAT-07 |
| `privacy/data/privacyPolicy.ts` | the policy | FEAT-08 |
| `features/profile/labels.ts`, `features/programs/labels.ts` | centralised copy | FEAT-05, FEAT-02/03 |

**Two kinds of content, two rules:**

| Kind | Rule | Enforced by |
|---|---|---|
| **Official statements** (identity, mission, vision, supervisor, social channels, statistics, goals) | Exactly one home — `src/lib/academy.ts` and `src/lib/academySocial.ts`. Their header comments state the rule | Convention (`REQ-061`, `REQ-067`); **not** by a lint rule |
| **Catalogue and feature content** | One module per feature under `src/features/<f>/data/`; a feature imports its own | The folder convention (`REQ-068`) |

## 3. Server contracts

**None.** All content is read at module scope, in the bundle.

## 4. Session & entitlement

**None.**

## 5. Integration contracts

**None** — with one exception: `flagcdn.com` serves the country flags, allowlisted in
`images.remotePatterns`.

## 6. State model

**None.** The pipeline is stateless by design — it is compiled-in data, versioned with the
code.

## 7. Content & copy sources

**This unit *is* the content source.** See §2.

## 8. Gaps & conflicts

| Gap | Impact | Intake |
|---|---|---|
| **9 components and 3 data modules are unreachable** | `CategoriesSection`, `CategoryCard`, `OffersSection`, `OfferCard`, `MostEnrolled`, `Testimonials`, `OptionWheel`, `glassSurface`, `BorderGlow` → `categories.ts`, `offers.ts`, `Testimonials.ts`. They compile, lint and ship, but nothing renders them | `INT-022` / `REQ-069` |
| The untraced copy in the landing data | The content register lists 12 strings with no PDF source | `INT-020` |
| `SOCIAL_LINKS` is exported twice under one name | Two shapes, two memberships (5 vs 4 channels) — the **URLs** are still single-sourced | `INT-025` |
| The seven goals are duplicated between `/` and `/about-us` | Two copies of one official statement | `INT-025` |
| The content register predates the unreachability finding | It lists untraced copy but not that three of those modules never render | `INT-022` |
| Content lives in the source tree, not in a store | Changing the catalogue is a code change | `DEC-006` — deliberate; a CMS is rejected for a product this size |

## Cross-feature links

| Direction | What |
|---|---|
| **Supplies every other unit** | The official strings and the feature catalogues |
| Pairs with `FEAT-09` | The same "one source, no literals" discipline, applied to visual tokens |
| Shares an address with `FEAT-07` and `FEAT-08` | The academy's contact address — contradictory today (`INT-028`) |
| Will be split by `FEAT-11` | The **records** (users, orders, progress, enquiries) move to a database; the **catalogue** stays in-repo (`DEC-006`) |
