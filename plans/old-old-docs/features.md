# Features

Ten feature modules plus the theme module. For each: what it does, where it lives, what
it renders, what data it reads and what to watch out for.

---

## FEAT-01 · Landing — `src/features/landing/`

**Entry point:** `/` → `src/app/page.tsx` → `pages/LandingPage.tsx` (client).

The public home page. `LandingPage` composes, in order:

| Order | Component | File |
|---|---|---|
| 1 | `NavBar` | `components/NavBar.tsx` (+ `NavBar.types.ts` for the link model and `isActiveTab`) |
| 2 | `FloatingNavWheel` | `components/FloatingNavWheel.tsx` |
| 3 | `Hero` (renders `SlideBar`) | `components/Hero.tsx`, `components/SlideBar.tsx` |
| 4 | `CommendationPager` | `components/CommendationPager.tsx` |
| 5 | `MetricsSection` | `components/MetricsSection.tsx` (renders `CountUp`) |
| 6 | `VisionSection` | `components/VisionSection.tsx` |
| 7 | `RecentlyAdded` (renders `AccordionGallery`) | `components/RecentlyAdded.tsx` |
| 8 | `ContinueLearning` | `components/ContinueLearning.tsx` (renders `CourseCard`, `EmptyState`) |
| 9 | `FooterCta` | `components/FooterCta.tsx` |
| 10 | `MobileBottomNav` | `components/MobileBottomNav.tsx` |
| 11 | `Footer` | `components/Footer.tsx` |

**Session-aware CTA.** `LandingPage` calls `useAuthState()` (returns `'guest' | 'authenticated'`)
and passes it to `NavBar`, `Hero`, `RecentlyAdded`, `ContinueLearning` and `FooterCta`.
`onEnterApp` pushes `/login`. The navigation bar's own `onEnterApp` pushes `/login` in
12 feature files.

**Data**

| Module | Export | Records |
|---|---|---|
| `data/metrics.ts` | `METRICS` | 1 object — `students: 28000`, `annotatedWorks: 80`, `lectures: 1800`, `countries: 150`, `followersInThousands: 128` |
| `data/footer.ts` | `FOOTER_LINKS`, `SOCIAL_LINKS` | 3 links; the social list is **derived** from `ACADEMY_SOCIAL_CHANNELS` (5 channels) |
| `data/landingSections.ts` | `LANDING_SECTIONS` | 8 entries (`id`, `href`, `label`, `icon`) |
| `data/courses.ts` | `COURSES` | 10 — the landing catalogue, separate from the programmes catalogue |
| `data/categories.ts` | `CATEGORIES` | 6 |
| `data/offers.ts` | `OFFERS` | 4 |
| `data/Testimonials.ts` | `TESTIMONIALS` | 4 |

**Animation stack** — three libraries are mounted on this route alone: `motion/react`
(`Hero`, `SlideBar`, `PlaylistPanel`, `Dock`), `gsap` (`AccordionGallery`) and `ogl`
(`GradientWaves`). `GradientWaves` is a WebGL hero background.

**Watch out:** seven component files and three data modules are **unreachable** — they
compile, lint and ship, but nothing renders them. Listed in
[known-gaps.md](known-gaps.md) §2.

---

## FEAT-02 · Programmes — `src/features/programs/`

**Entry points:** `/all-programs` → `pages/AllProgramsPage.tsx`; `/programs/[programSlug]`
→ `pages/ProgramDetailPage.tsx`.

**Catalogue** (`src/features/programs/data/`)

| Module | Export | Records | Shape |
|---|---|---|---|
| `programs.ts` | `PROGRAMS` | **11** | `id, slug, titleAr, titleEn, descriptionAr, descriptionEn, status, categoryId, instructorAr, studentsCount, rating?, durationWeeks?, thumb, icon, image, imageAlt, enrollmentUrl?, featured?, createdAt` |
| `courses.ts` | `COURSES` | **25** | `id, slug, programId, titleAr, titleEn, descriptionAr, descriptionEn, instructorAr, level?, thumb, createdAt` |
| `lessons.ts` | `LESSONS` | **51** | `id, courseId, order, titleAr, descriptionAr, durationSec, source, thumb, createdAt, status` |
| `categories.ts` | `PROGRAM_CATEGORIES` | 3 | `id, nameAr` |
| `programDetails.ts` | `PROGRAM_DETAILS` | 5 programmes | `brief?` + `infoSections?` |
| `lookup.ts` | selectors | — | see [api-reference.md](api-reference.md) |

Programme `status` is one of `enrollable | followable | upcoming`; course `level` is
`beginner | intermediate | advanced`; lesson `status` is `available | locked`
(**8 of 51 lessons are locked**).

**Programme detail** renders the programme's brief and its info sections. The six section
kinds are `specs`, `list`, `table`, `levels`, `series` and `links`, each with a title and
an icon from a 13-name `ProgramInfoIcon` union
(`src/features/programs/types/index.ts:15-28`). **Only 5 of the 11 programmes have a
detail block**: `gheras-sharia`, `awiah-ilm`, `ghiras-girls`, `madarij-ilm`,
`riyad-aljannah`.

**Filtering** — `ProgramFilters` (`query`, `status`, `sort`) with
`ProgramSort = 'newest' | 'most-students' | 'highest-rated'`. `FilterBar` and
`ProgramsGrid` do the work; `ProgramCard` and `CourseCard` render the results, with
`ProgramCardSkeleton` and `CourseCardSkeleton` as the loading state.

**Copy** — `src/features/programs/labels.ts` holds `STATUS_LABELS`,
`STATUS_BADGE_META`, `COURSE_LEVEL_LABELS`, `WATCH_LABELS` and `PROGRAM_INFO_LABELS`.
It is one of only two centralised copy modules in the codebase (the other is
`src/features/profile/labels.ts`).

---

## FEAT-03 · Learning (watch page) — `src/features/programs/`

**Entry point:** `/programs/[programSlug]/[courseSlug]` → `pages/WatchPage.tsx` (client),
rendered behind a Suspense boundary with `WatchPageSkeleton`.

**Player** — `components/VideoPlayer.tsx` uses `@vidstack/react` (the
`@vidstack/react/player/layouts/default` layout) and imports three stylesheets from the
`vidstack` package (`player/styles/base.css`, `default/theme.css`,
`default/layouts/video.css`). Three source kinds are supported
(`src/features/programs/types/index.ts:120-123`):

| Kind | Shape | Count |
|---|---|---|
| `mp4` | `{ type: 'mp4'; src: string }` | 35 |
| `hls` | `{ type: 'hls'; src: string }` | 9 |
| `youtube` | `{ type: 'youtube'; videoId: string }` | 7 |

**Playlist** — `components/PlaylistPanel.tsx` renders the course's lessons in a
**windowed list** (not the whole list at once) and marks `locked` lessons with
`aria-disabled` and a tooltip. `isLessonPlayable(lesson)` is the single definition of
"playable" (`src/features/programs/data/lookup.ts:44-46`): a lesson is playable when
`lesson.status !== 'locked'`. **The lock is identical for every visitor** — it is a data
flag, not an entitlement.

**Progress** — `hooks/useLessonProgress.ts` stores
`{ currentTime, duration, watched, updatedAt }` under `gheras:watch:<lessonId>` and
throttles writes to 1500 ms. The watch page's layout mode is stored separately under
`gheras:watch:mode` (`"half" | "expanded"`).

**Thumbnails** — `lib/thumbnails.ts` resolves a poster per lesson: YouTube lessons fetch
`i.ytimg.com` (`mqdefault.jpg` then `hqdefault.jpg`); MP4 and HLS lessons are captured
from the video itself with a hidden `<video crossOrigin="anonymous">` and a canvas,
seeked to ~10 % of the duration and centre-cropped to 16:9 at 320×180, JPEG quality
0.72. Results are cached in an in-memory `Map` **and** in the Cache API under
`gheras:thumbs:v1`. Captures are limited to 2 concurrent and time out after 15 s.
`hooks/useLessonThumbnail.ts` wraps it in TanStack Query with `staleTime: Infinity` and
`gcTime: 30 min`.

---

## FEAT-04 · Auth — `src/features/auth/`

**Entry points:** `/login` and `/auth/login` → `pages/LoginPage.tsx`;
`/auth/signup` → `pages/SignUp.tsx` (inside `components/AuthSplitLayout.tsx`);
`/auth/otpverification` → `pages/OtpVerification.tsx`; `/auth/forgetpassword` →
`pages/ForgetPassword.tsx`.

**One sign-in method.** `LoginMethod` is narrowed to `'email'`
(`src/features/auth/config/loginMethods.ts:4`) and `loginSchema` is a discriminated union
with a single member (`src/features/auth/schema/index.ts:4-12`). Phone and Telegram exist
as **registration inputs only** — `PhoneInput` and the Telegram field in the sign-up
form. (An earlier revision of the site had three sign-in methods; the current code does
not.)

**Schemas** (Zod, `src/features/auth/schema/index.ts`)

| Schema | Rules |
|---|---|
| `loginSchema` | `method: 'email'`, `identifier: string`, `password: min 6` (`'كلمة المرور يجب أن تكون 6 أحرف على الأقل'`) |
| `registerSchema` | `firstName` min 1, `lastName` min 1, `email` (email format), `phone` min 8, `telegramId` optional, `password` min 8, `confirmPassword` must match (`path: ['confirmPassword']`) |
| `forgotPasswordSchema` | `email` (email format) |

**Password strength** — `logic/passwordStrength.ts` returns
`empty | veryWeak | weak | medium | strong | veryStrong` with per-rule checks;
`components/PasswordStrength.tsx` renders the meter.

**Phone entry** — `hooks/usePhoneInput.ts` with `data/authOptions.ts`:
**44 countries**, each with `code`, `name`, `nameAr`, `dial`, `flagCode`; a
`PHONE_LENGTH_BY_DIAL` map (digit count per dial code) and a
`MOBILE_PATTERNS_BY_DIAL` map (a mobile-number regex per dial code). The default country
is `+962` (Jordan). Flags are loaded from `flagcdn.com` — the only allowed remote image
host besides `i.ytimg.com`.

**One-time code** — `MOCK_OTP = '123456'` (`data/mockData.ts:38`); the verification screen
enforces a **60-second resend cooldown** in the UI (a client-side guard, not a rate
limit).

**Sign-in** writes `mock.session.v1` = `{email, userId, firstname, lastname}`
(`pages/LoginPage.tsx:139`) and reads it back through
`src/features/landing/hooks/useAuthState.ts`. There is **no sign-out** — `REQ-032` is
`Planned` and `INT-010` is open.

---

## FEAT-05 · Profile — `src/features/profile/`

**Entry point:** `/profile` → `pages/ProfilePage.tsx`, behind a Suspense boundary with
`ProfileSkeleton`. `/shop/orders` redirects here with `?tab=orders`.

**Five tabs** (`src/features/profile/labels.ts`, `TABS`): `learning`, `wishlist`,
`certificates`, `completed`, `orders`. The tab is read from the query string and written
back with `router.replace`. The tab bar implements `role="tab"` / `role="tabpanel"` /
`aria-labelledby`.

**Data** — `data/mockProfile.ts` exposes `fetchProfile(variant, fail)`, which resolves
after **400 ms** with a `ProfileData` of `{ student, currentCourse, enrolled, completed,
wishlist }`. Six `MockVariant`s drive the states:
`full`, `no-current`, `empty-wishlist`, `empty-enrolled`, `missing-fields`, `no-cert`.

**States** — `hooks/useProfileData.ts` returns `{ status, data, error, retry,
removeWishlistItem, removingId, removeError, clearRemoveError }` with
`status: 'loading' | 'error' | 'ready'`. `ProfileError` renders the failure with a retry
action; `ProfileSkeleton` the loading state.

**Wishlist removal** is optimistic and **rolls back** on failure.

**Certificates** are static PDFs — the shipped sample is
`public/profile/sample-certificate.pdf`, the only file in the Next `public/` directory.

**Not bound to the session.** The profile always renders the mock student; it does not
read `mock.session.v1`. `REQ-042` is `Planned`, `INT-006` is open.

---

## FEAT-06 · E-shop — `src/features/eshop/`

**Entry points:** `/shop` → `components/shop/ShopPage.tsx`; `/shop/product/[id]` →
`components/product/ProductPage.tsx`; `/shop/checkout` → `components/checkout/CheckoutPage.tsx`;
`/shop/orders` → redirect to the profile's orders tab.

**Catalogue** — `data/products.ts` holds **12** products (`book-1`…`book-9`,
`kit-1`…`kit-3`) with `price`, `oldPrice`, `discountPercent`, `discountBadge`, `rating`,
`views`, `keywords`, `image`, `descAr/descEn`, optional `featuresAr/featuresEn`.
`data/reviews.ts` holds **12** reviews with nested replies; `data/mockOrders.ts` holds
**7** orders. `data/lookup.ts` provides `getProductById`, `getRelatedProducts`,
`getReviewsByProduct`, `getAverageRating`.

**Filtering** — `ProductFilters` has 8 fields (`category`, `maxPrice`, `minRating`,
`priceType`, `minDiscount`, `keyword`, `searchQuery`, `sort`) with
`DEFAULT_FILTERS` as the baseline. `hooks/useProducts.ts` filters and sorts in a
`useMemo` over the module — the search is in-memory.

**Cart and wishlist** — `context/EshopContext.tsx` owns both, in a `useReducer` with
six actions, persisted to `ghiras_cart` and `ghiras_wishlist`. The API is
`{ cart, wishlist, cartCount, cartTotal, addToCart, removeFromCart, updateQty,
clearCart, toggleWishlist, isInWishlist, isInCart }` plus the `useEshop()` hook.
`hooks/useCart.ts` and `hooks/useWishlist.ts` are **dead** — nothing imports them; the
context is the live implementation.

**Checkout** — `components/checkout/CheckoutPage.tsx` collects delivery details
(`DeliveryForm`), shows an `OrderSummary`, and calls `useOrders().submitOrder(...)`
(line 95). Shipping is a flat **$5**, free above **$50**
(`src/features/eshop/lib/format.ts:1-2`). The new order is prepended with status
`pending`.

**No payment step, and orders do not survive a reload** — the order list is React state
seeded from `MOCK_ORDERS`. `REQ-052` is `Planned`, `INT-007` is open.

**Broken product images.** The 12 product `image` values are absolute paths such as
`/eshop/books/adab-mufrad.svg`, but there is **no `public/eshop/` directory** — the
`public/` directory contains only `profile/sample-certificate.pdf`. The images are
rendered through `next/image` (`components/shop/ProductCard.tsx:97`), so they resolve to
404. By contrast, the programme and supervisor artwork is **imported as a module** from
`src/public/**` and is bundled correctly.

---

## FEAT-07 · Contact — `src/features/contact/`

**Entry point:** `/contact-us` → `pages/ContactPage.tsx`.

**Data** — `data/contact.ts` exports `CONTACT_CHANNELS` (**10** channels),
`SOCIAL_LINKS` (4 — the `x` placeholder is dropped), `FATAYAT_GHERAS` (the girls'
community band), `MAP_EMBED_URL` and `DIRECTIONS_URL`.

**Form** — `schema/index.ts` defines `contactSchema` with `fullName`, `email`, `phone`
(a 7–20 character pattern), `subject` (one of `INQUIRY_TYPES` in
`config/contact-config.ts`), `message` and a **`honeypot` field that must be empty**
(`z.string().max(0)`). `ContactForm.tsx` renders field-level messages and a
`role="alert"` summary.

**Delivery** — the form does **not** send anything. It composes a `mailto:` link and
hands it to the visitor's own mail client
(`src/features/contact/components/ContactForm.tsx:88`). No enquiry is stored and no
acknowledgement is sent. `REQ-057` is `Planned`, `INT-005` is open.

**Two official e-mail addresses exist** — `privacy@gheras.academy` in the privacy policy
and `info@gheras-3elm.com` on the contact page. `INT-028` is open.

---

## FEAT-08 · Institutional pages — `src/features/about/`, `src/features/supervisor/`, `src/features/privacy/`

| Page | Entry point | Content |
|---|---|---|
| About | `/about-us` → `pages/AboutPage.tsx` | Uses `PageHero`; renders the academy identity, mission and vision from `src/lib/academy.ts`; mounts the `Dock` navigation |
| Supervisor | `/supervisor` → `pages/SupervisorPage.tsx` | The general supervisor's biography from `src/lib/academy.ts` (`SUPERVISOR_NAME`, `SUPERVISOR_BIRTH_PERIOD`, `SUPERVISOR_SUMMARY`); images imported from `src/public/supervisor/**` |
| Privacy | `/privacy-policy` → `pages/PrivacyPolicyPage.tsx` | A 341-line document with **10 sections** (`introduction`, `information-we-collect`, `how-we-use-your-information`, `how-we-store-and-protect-your-data`, `sharing-your-information`, `your-rights`, `cookies`, `third-party-links`, `changes-to-this-policy`, `contact-us`), a table of contents (`components/PolicyToc.tsx`) with scroll-spy (`hooks/useActiveSection.ts`), and `PRIVACY_CONTACT_EMAIL = 'privacy@gheras.academy'` |

Arabic-Indic numerals in the source copy are preserved exactly as printed
(`١٤١١هـ — ١٩٩١م`, `src/lib/academy.ts:32`).

---

## FEAT-09 · Theme — `src/features/theme/`

The only feature with a barrel (`index.ts` → `ThemeScript`, `ThemeToggle`,
`GenderModeToggle`, `useTheme`, `useThemeMode`, `useGenderMode`).

| File | Role |
|---|---|
| `ThemeScript.tsx` | An inline blocking `<script>` mounted in `<head>` by the root layout; applies `dark` / `male` before first paint |
| `useTheme.ts` | The colour-scheme axis: `{ dark, toggle, setDark, followSystem }`, key `gheras_theme` |
| `useThemeMode.ts` | A **second** implementation of the same axis: `{ dark, setDark }`, key `gheras_theme`, **no consumers** |
| `useGenderMode.ts` | The palette axis: `{ gender, setGender, toggleGender }`, key `gheras_gender` |
| `ThemeToggle.tsx` / `GenderModeToggle.tsx` | The two toggle buttons, `variant: 'solid' | 'ghost'` |

Full detail — tokens, the four theme combinations, the duplicate-hook problem — is in
[design-system.md](design-system.md) §3 and [known-gaps.md](known-gaps.md) §4.

---

## FEAT-10 · Contact and profile copy modules

Two features centralise their user-facing strings:

| Module | Exports |
|---|---|
| `src/features/profile/labels.ts` | `PAGE_META`, `PROFILE_HEADER`, `PROFILE_HERO`, `TABS`, `SECTION`, `STAT_LABELS`, `STUDENT_INFO_LABELS`, `CURRENT_COURSE`, `ENROLLED_COURSE`, `COMPLETED_COURSE`, `WISHLIST_STATUS_META`, `WISHLIST_CARD`, `BROWSE_COURSES`, `CTA`, `PROGRESS_TONE_CLASS`, `PROFILE_SKELETON`, `PROFILE_ERROR`, `WISHLIST_REMOVE`, `CERTIFICATE`, `AVATAR`, `PROFILE_EDIT`, `FAB` |
| `src/features/programs/labels.ts` | `STATUS_LABELS`, `STATUS_BADGE_META`, `COURSE_LEVEL_LABELS`, `WATCH_LABELS`, `PROGRAM_INFO_LABELS` |

Landing, contact, auth and e-shop keep their strings inline — including their Zod
validation messages. That inconsistency is tracked as `INT-025`.

---

## FEAT-11 · Platform and data (the backend) — **not built**

Specified, not implemented. 18 requirements (`REQ-070`…`REQ-087`), 19 stories and
`SPEC-11` describe a server layer inside this Next.js application with a hosted Postgres
and Auth.js (`DEC-007`). It is the only way to enforce an entitlement, hold a secure
session, rate-limit a form, set a security header, deliver an enquiry, capture a payment
or survive a reload. See `plans/phase-3/TECHNICAL-SPEC.md` §3.3 and
`plans/intake/INTAKE-LOG.md`.
