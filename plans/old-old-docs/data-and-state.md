# Data and state

Every byte of content in this site is either **compiled into the source tree** or
**written to the browser by the browser itself**. There is no database, no API and no
seeding process.

---

## 1. The catalogue

| Entity | Module | Records | Keyed by |
|---|---|---|---|
| Programmes | `src/features/programs/data/programs.ts` | **11** | `slug` |
| Courses | `src/features/programs/data/courses.ts` | **25** | `slug`, joined to a programme by `programId` |
| Lessons | `src/features/programs/data/lessons.ts` | **51** | `id`, joined to a course by `courseId` |
| Programme categories | `src/features/programs/data/categories.ts` | 3 | `id` |
| Programme detail blocks | `src/features/programs/data/programDetails.ts` | 5 programmes | programme slug |
| Shop products | `src/features/eshop/data/products.ts` | **12** | `id` (`book-1`…`book-9`, `kit-1`…`kit-3`) |
| Shop orders | `src/features/eshop/data/mockOrders.ts` | **7** | `id` (`GH-######`) |
| Shop reviews | `src/features/eshop/data/reviews.ts` | **12** (+ replies) | `id`, joined by `productId` |
| Countries | `src/features/auth/data/authOptions.ts` | **44** | ISO code, with a dial code |
| Auth users | `src/features/auth/data/mockData.ts` | 3 seeds | `email` |
| Landing courses | `src/features/landing/data/courses.ts` | 10 | `id` |
| Landing categories | `src/features/landing/data/categories.ts` | 6 | `id` |
| Landing offers | `src/features/landing/data/offers.ts` | 4 | `id` |
| Landing testimonials | `src/features/landing/data/Testimonials.ts` | 4 | `id` |
| Landing metrics | `src/features/landing/data/metrics.ts` | 1 object | — |
| Contact channels | `src/features/contact/data/contact.ts` | 10 | `id` |
| Privacy policy | `src/features/privacy/data/privacyPolicy.ts` | 10 sections | section `id` |

### Lessons

| | Count |
|---|---|
| Total | 51 |
| `status: 'available'` | 43 |
| `status: 'locked'` | 8 |
| `source.type: 'mp4'` | 35 |
| `source.type: 'hls'` | 9 |
| `source.type: 'youtube'` | 7 |

### Programme detail blocks

Only **5 of the 11** programmes have one: `gheras-sharia`, `awiah-ilm`, `ghiras-girls`,
`madarij-ilm`, `riyad-aljannah`. Each block has an optional `brief`
(`duration`, `cadence`, `audience`, `levels`, `format`, `feeSummary`) and a list of
`infoSections`, whose `kind` is one of six: `specs`, `list`, `table`, `levels`, `series`,
`links`.

---

## 2. Selectors

Data modules hold records; **selectors** hold the queries. Two lookup modules exist:

| Module | Exports |
|---|---|
| `src/features/programs/data/lookup.ts` | `getProgramBySlug`, `getProgramDetails`, `getCoursesByProgram`, `getCourseBySlugs`, `getLessonsByCourse`, `isLessonPlayable`, `getPlayableLessons`, `getLessonById`, `getCourseTotalDuration`, `formatDuration`, `formatDurationLong` |
| `src/features/eshop/data/lookup.ts` | `getProductById`, `getRelatedProducts`, `getReviewsByProduct`, `getAverageRating` |

Signatures are in [api-reference.md](api-reference.md) §2.

---

## 3. Browser-persisted state

Ten `localStorage` keys. **None of them is schema-versioned** except the three that carry
`.v1` in their name — and even those have no migration path.

| Key | Shape | Written at | Read at |
|---|---|---|---|
| `gheras_theme` | `"light"` \| `"dark"` | `features/theme/useThemeMode.ts:60`, `features/theme/useTheme.ts:64` | `useThemeMode.ts:41`, `useTheme.ts:40`, `features/theme/ThemeScript.tsx:6` |
| `gheras_gender` | `"male"` \| `"female"` | `features/theme/useGenderMode.ts:51` | `useGenderMode.ts:32`, `ThemeScript.tsx:6` |
| `mock.users.v1` | `User[]` — `id, firstname, lastname, username, email, phone, password, telegramName, registrationDate` | `features/auth/data/mockData.ts:63` (seeds at `:97`, clears at `:168`) | `mockData.ts:51` |
| `mock.session.v1` | `{email, userId, firstname, lastname}` | `features/auth/pages/LoginPage.tsx:139` | `features/landing/hooks/useCurrentUser.ts:65`, `features/landing/hooks/useAuthState.ts:24`, `features/eshop/components/checkout/DeliveryForm.tsx:34` |
| `mock.profile.v1` | `WishlistItem[]` — `id, titleAr, descriptionAr, status, catalogUrl` | `features/profile/data/mockProfile.ts:160` (clears at `:168`) | `mockProfile.ts:144` |
| `ghiras_cart` | `CartItem[]` — `id, titleAr, titleEn, price, qty, image` | `features/eshop/context/EshopContext.tsx:45` | `EshopContext.tsx:21` |
| `ghiras_wishlist` | `string[]` (product ids) | `EshopContext.tsx:54` | `EshopContext.tsx:33` |
| `gheras:watch:<lessonId>` | `{currentTime, duration, watched, updatedAt}` | `features/programs/hooks/useLessonProgress.ts:36` | `useLessonProgress.ts:19`, `features/programs/pages/WatchPage.tsx:49` |
| `gheras:watch:mode` | `"half"` \| `"expanded"` | `features/programs/pages/WatchPage.tsx:224` | `WatchPage.tsx:66` |
| `gheras:thumbs:v1` | The Cache API bucket (not a `localStorage` key) | `features/programs/lib/thumbnails.ts:31-34` | `thumbnails.ts:36-42` |

### What is **not** persisted

| State | Where it lives | Consequence |
|---|---|---|
| Orders | React state in `useOrders`, seeded from `MOCK_ORDERS` | A reload loses every order, including the one you just placed |
| The signed-in user's identity | `mock.session.v1` only | There is no server session to invalidate; it never expires |
| The profile record | A mock fetch | Not bound to the session — every visitor sees the same student |
| The cart on another device | — | The cart is browser-scoped and **is not merged** into an account on sign-in (`REQ-081`) |

### Reading storage across components

Two mechanisms, and they behave differently:

| Mechanism | What it catches | Implemented by |
|---|---|---|
| The browser `storage` event | writes from **other tabs** only | every storage hook |
| `onStorageWrite(listener)` | writes from the **same tab** | `src/lib/storageEvents.ts` |

`src/lib/storageEvents.ts` installs a single, idempotent patch on
`Storage.prototype.setItem` and fans each write out to a `Set` of listeners, filtered by
key. `useThemeMode`, `useGenderMode` and `useCurrentUser` subscribe to it;
**`useTheme` does not** — which is why two theme hooks can disagree after a same-tab
write. See [known-gaps.md](known-gaps.md) §4.

`useAuthState` listens to the `storage` event alone, so a sign-in performed in one tab
does not update the header in that same tab until something else triggers a re-render.

---

## 4. The single-source copy modules

Two modules hold official copy. **Do not re-type these strings anywhere else.**

### `src/lib/academy.ts`

| Export | Content |
|---|---|
| `ACADEMY_NAME` | `أكاديميَّة غراس العلم` |
| `ACADEMY_IDENTITY` | `أكاديميَّة غراس العلم لدراسة العلوم الشَّرعيَّة` |
| `ACADEMY_TAGLINE` | `طَريقُك نحو علمٍ شرعيٍّ راسٍخ` |
| `ACADEMY_MISSION` | The mission statement, quoted verbatim |
| `ACADEMY_VISION` | The vision statement, quoted verbatim |
| `SUPERVISOR_NAME` | `د. إبراهيم رفيق الطَّويل` |
| `SUPERVISOR_BIRTH_PERIOD` | `١٤١١هـ — ١٩٩١م` — Arabic-Indic digits, preserved as printed |
| `SUPERVISOR_SUMMARY` | The supervisor's biography, built from the constants above |

Consumers: the landing page, the about page, the supervisor page, the auth layout and the
root layout's metadata.

### `src/lib/academySocial.ts`

`ACADEMY_SOCIAL_CHANNELS` — 5 channels, each `{id, label, href, placeholder?}`:

| id | Label | URL |
|---|---|---|
| `telegram` | تلغرام | `https://t.me/gherasal3elm` |
| `youtube` | يوتيوب | `https://youtube.com/@gherasal3elm` |
| `instagram` | انستغرام | `https://instagram.com/gherasal3elm/` |
| `facebook` | فيسبوك | `https://facebook.com/share/1EE67HCz9t/` |
| `x` | إكس (تويتر) | `https://x.com` — **`placeholder: true`** |

The footer derives its 5 links from this array
(`src/features/landing/data/footer.ts:12`). The contact page keeps **its own**
`SOCIAL_LINKS` export (`src/features/contact/data/contact.ts:82`) with a different shape
and **4** channels — the `x` placeholder is dropped. The URLs are single-sourced; the
*export* is duplicated. `INT-025` is open.

---

## 5. Service seams

| Module | State | Notes |
|---|---|---|
| `src/features/eshop/services/eshopApi.ts` | **Dead** — zero import sites | `fetchProducts`, `fetchProductById`, `fetchReviewsByProduct`, `fetchOrders` resolve mocks; **`submitOrderRequest()` throws** `'Order submission API not implemented'` (line 32-34) |
| `src/features/programs/lib/thumbnails.ts` | Live | The only outbound network call the code makes on its own — YouTube posters, plus a canvas capture for MP4/HLS |
| `@tanstack/react-query` | Live, feature-local | Only for lesson thumbnails: `QueryClientProvider` in `ThumbnailProvider.tsx`, `useLessonThumbnail` with `staleTime: Infinity` |
| The contact form | No seam | Hand-off to a `mailto:` link |

The checkout bypasses the API module entirely and calls
`useOrders().submitOrder(...)` (`src/features/eshop/components/checkout/CheckoutPage.tsx:95`).

---

## 6. Data integrity notes

| Issue | Detail |
|---|---|
| **No schema versioning** | A change to a stored shape silently orphans the user's data. Only the three `.v1` keys hint at a version, and none has a migration. |
| **Passwords in cleartext** | `mock.users.v1` stores the password as typed (`src/features/auth/data/mockData.ts:92`). |
| **Everything is origin-readable** | Any script running on the origin can read every key. |
| **Two accounts of the catalogue** | `features/programs/data/courses.ts` (25 courses) and `features/landing/data/courses.ts` (10 courses) are different entities with similar names. |
| **Broken product images** | The 12 product `image` paths point at `/eshop/…`, and there is no `public/eshop/` directory. |
| **The `x` social channel is a placeholder** | `href: 'https://x.com'` points at the platform homepage. |
| **Two official e-mail addresses** | `privacy@gheras.academy` vs `info@gheras-3elm.com`. `INT-028`. |
