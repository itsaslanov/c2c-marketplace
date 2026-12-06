# CLAUDE.md

Read this first in every session. It is the source of truth for this project.
Items marked `TODO: decide` are open decisions: ask me, don't guess.

@AGENTS.md

## About me
- Azizbek Aslanov, fullstack developer.
- Prefer direct, practical answers.

## The project
A Karrot-style C2C secondhand marketplace for foreigners living in Korea.
- Brand is NOT decided yet ("Nabi" is the top candidate, "Bozor" was the design placeholder).
  Never hardcode the name: always use `siteConfig.name` from `src/config/site.ts`.
- English only for v1. No i18n yet.
- Design: Figma file "Bozor — C2C Marketplace UI (v1)"
  https://www.figma.com/design/tTMR34SVF37PppU1PoxO4X
  Pages: 01 Foundations (tokens + components), 02 Mobile (390), 03 Desktop (1440), 04 Admin (1440).
  Component names on the Foundations page match the code component names.
- Mobile-first: build for 390px, then adapt to 1440px.

## Current phase: TEST MODE
Only these three are in use right now. Build nothing else unless I ask.
1. **Supabase** (Free plan): PostgreSQL database.
2. **Prisma**: schema, migrations, client.
   **Supabase Storage** (S3 API) for listing photos, bucket `listing-photos` (public read).
3. **Resend**: sends the 6-digit email login code (via Better Auth `emailOTP`).
   Test mode: send from Resend's `onboarding@resend.dev`; it only delivers to my own
   Resend account email until a domain is verified.

**Later (not now):** Cloudflare R2 (only if we outgrow Supabase Storage),
Naver Maps, chat, hosting/deploy. Keep code ready for them but don't add their packages or env vars yet.

## Status
- Done: scaffold moved to `src/` (Next 16.4, React 19.3, Tailwind v4).
- Done: Prisma 7 + Supabase connected (project currently in Tokyo, `ap-northeast-1`). Data API off.
- Done: email-code login (Better Auth `emailOTP` + Resend), screens M14/D13 `/login` + M15/D14 `/login/code`.
  Kakao/Google buttons shown but disabled until those providers are added.
  Resend sends from `onboarding@resend.dev`, so codes only reach the Resend account email for now.
- Done: design tokens + Funnel fonts, ui components (01 Foundations), home page M1/D1 (mock feed).
- Done (branch feat/listings): Listing + ListingPhoto tables, sell form /listings/new (M4/D4, no photos),
  detail page /listings/[id] (M2/D2), home feed on Prisma with cursor paging, seed data, proxy + admin role check.
- Done: photo upload (Supabase Storage via S3 API, browser WebP compression, presigned PUT).
- Done: /me/listings (M25/D22: tabs, mark reserved/sold/active, share, soft delete) + edit page (M28/D25).
  "Who bought it?" (M26/D23) waits for chat.
- Done: onboarding /onboarding (M16/D15: photo, name, area, terms consent), settings /me/settings (M18/D17,
  M19 edit name sheet), /me → /me/listings. New users (empty name) are sent to onboarding by `requireUser`.
- Done: saved items: `Favorite` table, heart on cards + listing page (SaveButton, optimistic), /me/saved (M30/D28/M36).
- Done: search /search (M31/M32/M34, D26/D27) with ILIKE + pg_trgm, area picker (M37) on home + search.
- Done: seller profile /users/[id] (M13/D12): public info, live listings via the feed `seller` filter, Reviews tab (empty).
- Done: Delete account (settings → type DELETE): 30-day grace period, restore by logging in, purge wipes personal
  data + storage folders (`src/lib/account/deletion.ts`). Runs daily via Vercel Cron (`vercel.json`).
- Done: chat (polling) + Make offer: /chat list (M29/M35), /chat/[roomId] (M3/M8), offer sheet (M7), offer cards
  with accept/decline/counter, seller Reserve, desktop inbox (D3, no details pane yet).
- Done: deal done + reviews: "Who bought it?" sheet (M26) from My listings and chat (`markListingSold`), "Deal done"
  banner in chat (M27), Leave a review /reviews/new (M5), reviews summary + list on the seller profile (M6),
  ratings on profile / seller row / My page.
- Done: reports + blocking: Report listing (M12) / user (M11) sheets with "Also block", chat ⋯ menu (report/block),
  Block / Unblock on profiles, Blocked users in settings. Blocks hide listings both ways and stop messages/offers.
- Done (phase 1, branch feat/admin): admin shell (A1 sidebar, open-reports badge), Reports queue A2 (grouped by target,
  dismiss / warn / suspend 7 days / ban / hide), Users A4, User detail A5 (warn / suspend / ban / lift), Audit log A7.
  A listing reported by 3 different people is auto-hidden until an admin decides. Admin code: `src/lib/admin/`.
- Done (phase 2): Dashboard A1 (KPIs today vs same day last week, Korea time; 30-day chart; needs attention; recent
  actions), Listings A3 (filters + Hide/Unhide), Reviews A6 (flags: possible review swap, abusive words; Hide/Unhide),
  warned/suspended banner in settings (M21/M22), "You can't chat right now" sheet + chat composer note (M23).
- Done: /terms, /privacy, /rules (Community rules: prohibited items, safety tips, enforcement). Final (draft off), reviewed
  against PIPA / E-Commerce Act / Terms Act; contact = `siteConfig.legal.contactEmail`. "Not a party to sales" notice on listing pages + footer.
  Texts are data in `src/constants/legal/`; operator, contact email, minimum age (14) in `siteConfig.legal`.
  Linked from login, onboarding consent, desktop footer, settings and the warned / suspended banners.
- Done: hosting on Vercel (`test.oaziz.cc`), verified Resend domain, `vercel.json` (functions in `hnd1` Tokyo next to
  the DB, daily purge cron), Vercel added to the Privacy Policy.
- Done (branch feat/social-login): Kakao + Google login (Better Auth `socialProviders`, on only when their keys are set,
  `src/lib/social-providers.ts`), auto-link on the same email, "Link Kakao to sell" (M17/D16 card on /listings/new +
  `createListing` check, `canSell` in `src/lib/account/kakao.ts`), Settings → Verification row, Kakao verified badges
  (listing seller row, profile, My page, settings). Onboarding = `termsAcceptedAt` set (`isOnboarded`), so social sign-ups
  with a name still finish it. No OAuth tokens or provider photos are stored. Setup: `docs/social-login-setup.md`.
- Done: Settings → Logged-in devices: lists the user's sessions (browser + OS from the user agent, "This device",
  last active), log out one device or all others (`src/lib/account/sessions.ts`, deletes Session rows; no IPs shown).
- Done (branch feat/chat-actions-notifications): message menu (M9/D9: edit within 15 min, copy, delete for everyone
  any time, report message), editing bar (M10), desktop chat details pane (D9, xl+: person card, stay safe, mute,
  block, report). In-app notifications (M33 page, D29 dropdown, bell badge polling): message (one per chat), offer,
  offer reply, review request, review received, price drop on saved items, warning. `src/lib/notifications/`.
- Done (branch feat/naver-maps): Naver Maps for the meet-up spot: place search + map with pin in the sell/edit form
  (`MeetSpotPicker`), static map preview + bigger map / "Open in Naver Map" on the listing page, "Use my current location"
  in the form and the area picker (city + district only). `src/lib/maps/`, setup `docs/naver-maps-setup.md`.
- Done: dark mode. next-themes (class on <html>, System default), `.dark` token overrides in
  `globals.css` (components need no `dark:` classes), Settings → Preferences → Appearance (`ThemeSwitch`), desktop nav
  toggle (`ThemeToggle`). White text on fills uses `bg-action` / `bg-danger-solid`, never `bg-brand` / `bg-danger`;
  overlays use `bg-scrim`, not `bg-ink-strong`.
- Next: see todo-task.md.
- After test mode: see todo-task.md.
  Keep this list updated as work is finished.

## Commands
```
npm run dev            # dev server (Turbopack)
npm run build          # production build, also type-checks
npm run lint           # ESLint
npx prisma migrate dev --name <name>   # create + apply a migration (uses DIRECT_URL)
npx prisma generate    # regenerate the client: ALWAYS run after migrate dev (Prisma 7 no longer does it).
                       # src/lib/prisma.ts swaps in a fresh client on the next request; restart dev only if it still complains.
npx prisma studio      # browse the database
npx prisma db seed     # demo seller + 8 sample listings (re-run safe; replaces only the demo seller's listings)
                       # local DB only: refuses a remote DATABASE_URL unless ALLOW_SEED=1 (never on production)
npm run purge:deleted  # wipe accounts whose 30-day deletion grace period ended (same code as the cron route)
npm run make-admin -- you@example.com            # give the admin role (log in once first); add --remove to take it away
```
Before saying a task is done: `npm run lint` and `npm run build` must pass.
Dev shows "Cannot read properties of undefined" for a constant that exists (often after adding an export to an
existing file) → stale Turbopack dev cache: stop dev, delete `.next/dev`, start again. `npm run build` is the truth.

## Stack
| Part | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript, `src/` folder) |
| Styling | Tailwind CSS v4 (via `@tailwindcss/turbopack`). Figma tokens go in `@theme` in `src/app/globals.css`. |
| Database | PostgreSQL on Supabase (Free plan, Tokyo `ap-northeast-1`) |
| ORM | Prisma 7 with `@prisma/adapter-pg` |
| Auth | Better Auth: Kakao, Google, email 6-digit code (`emailOTP` plugin). No passwords. |
| Email codes | Resend |
| Photos | Supabase Storage via its S3 API (`@aws-sdk/client-s3`, presigned PUT from the browser), all in `src/lib/storage.ts`. Switch to Cloudflare R2 later by changing only `.env`. DB stores only the object key. |
| Map | Naver Maps (NCP): JS v3 loader with `ncpKeyId` (public key id) in the browser, static map via the referer-checked `raster-cors` URL, Reverse Geocoding + NAVER API HUB local search on the server with the secret keys (`src/lib/maps/naver.ts`). |
| Chat | Polling for v1 (decided): `usePolling` hook (pauses when the tab is hidden, backs off 3s → 30s while idle), optimistic sends with `clientId`, incremental fetch by `Message.seq` plus messages changed since the previous poll's `serverTime` (`Message.updatedAt`: edits, deletes, offer replies). Can move to real-time later without schema changes. |
| Validation | `TODO: decide` (suggested: Zod, validated on the server for every input) |
| Hosting | Vercel, functions region `hnd1` Tokyo (next to the DB; set in `vercel.json`). Production deploys from `main`, other branches get previews. |
| Verified badge | Linking a Kakao account ("Link Kakao to sell"). No SMS, no phone verification. |
| Review | CodeRabbit on PRs |

## Next.js 16 rules (this is NOT older Next.js)
- Read the matching guide in `node_modules/next/dist/docs/` before using a Next API.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`. Caching works
  differently from older versions: read `01-app/01-getting-started/08-caching.md`.
- Middleware is called **proxy** (`src/proxy.ts`), see `16-proxy.md`.
- Default to Server Components. Add `"use client"` only where needed (state, effects, browser APIs).
- Writes (create/update/delete): Server Actions. Route Handlers only for webhooks,
  Better Auth's handler, and presigned-URL endpoints.
- Always check auth and user `status` on the server inside each action, not only in the UI.
  Helpers: `getSession()` / `requireUser(returnTo)` in `src/lib/session.ts`. `src/proxy.ts` is only an early cookie check.
- Current time / random values (`new Date()`, `Math.random()`): call `await connection()` first, inside `<Suspense>`.
- Request data (`searchParams`, `params`, `headers()`, `usePathname()` on dynamic routes) must render inside `<Suspense>`.
- Never import Prisma (or anything that does) into a `"use client"` file. Shared helpers for client code live in
  Prisma-free modules (e.g. `src/lib/listings/filters.ts`); DB code lives next to it (`feed.ts`, `detail.ts`).
- Non-component values (strings, objects) exported from a `"use client"` file can't be used by server components.

## Prisma 7 notes
- The generator needs an explicit `output`; import the client from that path, not `@prisma/client`.
- `prisma.config.ts` does not load `.env` by itself: start it with `import "dotenv/config"`.
- Prisma client singleton lives in `src/lib/prisma.ts` (reuse it in dev to avoid too many connections).

### Database connection
- `DATABASE_URL` = Supabase transaction pooler, port 6543, `?pgbouncer=true` (used by the app via PrismaPg).
- `DIRECT_URL` = Supabase session pooler, port 5432 (used in `prisma.config.ts` for migrations).

### Migrations on the one shared database (decided)
There is ONE database: local dev, Vercel previews and production all use it. A migration applied from a branch
changes production immediately, while production still runs the code from `main`.
- **Only additive migrations for now**: new tables, new nullable columns (or with a default), new indexes,
  new enum values. These may be applied from a feature branch: the code on `main` ignores them.
- **No renames, drops or data deletes** (tables, columns, enum values), no column type changes, no NOT NULL on an
  existing column. If one is ever needed: stop and ask first, don't create or apply it.

## Environment variables
All listed in `.env.example` with empty values. Real values only in `.env` (never committed).
```
# Test mode (needed now)
DATABASE_URL, DIRECT_URL
BETTER_AUTH_SECRET, BETTER_AUTH_URL
RESEND_API_KEY, EMAIL_FROM
STORAGE_ENDPOINT, STORAGE_REGION, STORAGE_ACCESS_KEY_ID, STORAGE_SECRET_ACCESS_KEY, STORAGE_BUCKET,
NEXT_PUBLIC_STORAGE_PUBLIC_URL
CRON_SECRET (deploy: protects the purge route)
DEV_LOGIN_CODES="console"   # local only: login codes print in the dev terminal (any email works, e.g. demo-seller@example.com)

KAKAO_CLIENT_ID, KAKAO_CLIENT_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET   # optional: each provider is on when both are set
NEXT_PUBLIC_NAVER_MAP_CLIENT_ID, NAVER_MAP_CLIENT_SECRET          # optional: map + current location
NAVER_SEARCH_CLIENT_ID, NAVER_SEARCH_CLIENT_SECRET                # optional: meet-up place search (NAVER API HUB)
NEXT_PUBLIC_ENABLE_GEOLOCATION="false"                           # optional: hides "Use my current location" (on by default)
```
Only `NEXT_PUBLIC_*` values may reach the browser.

## Folder structure
```
prisma/
  schema.prisma
  migrations/
prisma.config.ts
docs/
  design-map.md   Figma screens/components → routes (screen IDs M#, D#, A#)
src/
  app/
    layout.tsx              root: fonts, metadata from siteConfig
    (main)/                 header + footer shell (BottomNav later)
      page.tsx              /                   M1 / D1
      search/               /search             M31 M32 M34 / D26 D27
      listings/new/         /listings/new       sell flow
      listings/[id]/        /listings/[id]      detail
      listings/[id]/edit/   edit                M28 / D25
      users/[id]/           seller profile      M13 / D12
      area/                 area picker         M37
      chat/, chat/[roomId]/ chats + room        M29 M35 M27 / D3 D8 D9 D24
      me/                   login required: listings, saved, notifications, settings (/me → /me/listings in next.config.ts)
    (auth)/                 no navbar, centered
      login/, login/code/, onboarding/          M14–M16 / D13–D15
    admin/                  sidebar shell, role = admin   A1–A7
      reports/ listings/ users/ users/[id]/ reviews/ audit-log/
    api/auth/[...all]/      Better Auth handler
  components/
    layout/       app shell: TopNav (desktop), TabBar (mobile), SiteFooter, Wordmark
    home/         home page sections (M1 / D1): header, chips, filter sidebar, sort, feed
    search/       search box, chip toolbar + filters sheet (M31/M32), area picker (M37), filter summaries
    ui/           Figma Foundations components (Button, Chip, ListingCard, Condition, …)
                  one file per component, named exports; showcase at /dev/ui (dev only)
    dev/          temporary helpers (ScreenPlaceholder), delete when pages are built
  config/site.ts  siteConfig (brand name, description)
  constants/      fixed texts (condition labels, categories, auth limits) in one place
  lib/            prisma, auth, auth-client, email, cn, format, storage (S3 API), image-compress (browser)
    listings/     feed.ts: URL filters ↔ FeedFilters, getFeedPage() (mock data until the Listing table exists)
  generated/      Prisma client (git-ignored, from `prisma generate`)
  proxy.ts        Next 16 proxy (former middleware), later: redirect /me + /admin to /login
```
- Route groups `(main)` / `(auth)` only pick the layout; they don't appear in the URL.
- Sheets/modals without their own URL (Link Kakao M17/D16, Edit name M19, BottomSheet actions)
  are components, not routes.
- When building a page, replace its `ScreenPlaceholder` and follow the screen IDs in `docs/design-map.md`.

## Data model (overview)
- `User` (+ Better Auth `Session`, `Account`, `Verification`), with `role`, `status`, `city` + `district`,
  `termsAcceptedAt` (consent record). `image` = avatar storage key (`avatars/{userId}/…`) or a full URL
  (Kakao/Google later); always render it with `avatarUrl(image)` from `src/lib/storage.ts`.
- `Listing`: seller, title, description, price (Int KRW, 0 = Free), negotiable, condition, category, status,
  city + district, meetSpot (text), `deletedAt`. DB guards: CHECK price >= 0; partial feed indexes skip deleted + sold.
- `ListingPhoto`: listing, `key` (storage object key only; URLs built with `publicUrl(key)`), `position` 0–4 (CHECK), unique per listing.
- All tables have RLS enabled with no policies (Data API can't read them; Prisma as table owner is unaffected).
  New tables: add `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` to their migration.
- Category: fixed list from the design (`src/constants/categories.ts`): furniture, electronics, kitchen,
  clothing, bikes, books. Stored as a slug on Listing, not a table.
- `ChatRoom`: one per (listing, buyer), `sellerId` copied for "my chats" indexes, `lastMessageAt` (null until the first
  message), `buyerLastReadSeq` / `sellerLastReadSeq` for unread counts + "Read" receipts.
- `Message`: `seq` BigInt autoincrement (poll "after seq N", plus a 15s overlap for out-of-order commits),
  `kind` text|offer, `offerAmount` + `offerStatus` (pending/accepted/declined, 24h expiry), `clientId` unique per sender.
  Accept/decline is a compare-and-set: only the recipient, only while pending and unexpired.
- Message edits (decided): text only (CHECK), edit within `CHAT_CONFIG.editMinutes` (15), delete for everyone any time
  (`deletedAt`, body sent as ""). The first version is kept in `originalBody`, never sent to browsers; admins see it in
  the A2 detail when the message is reported (`Report.targetType` message + `messageSeq`, grouped under the person).
  Purge wipes the sender's `originalBody`. `ChatRoom.buyerMuted` / `sellerMuted` = "Mute notifications".
- `Notification` (in-app only, decided): recipient, `type`, references only (actor, room, messageSeq, listing, review),
  never text: titles/previews are built when shown (`getNotifications`). Chat messages collapse into one row per chat
  (`groupKey` "room:<id>", unique per user); opening the chat marks it read. Created by `src/lib/notifications/notify.ts`
  after the action's own write (a failure never breaks the action). Read ones older than 90 days go in the daily purge.
- `Favorite`: composite PK (userId, listingId) + index on listingId. Save counts via `_count`; the viewer's saved
  state per page with `getSavedIds()` (one query per page, never per card). Can't save your own listing.
- Listing also has `buyerId` (picked in "Who bought it?", only someone who chatted about it; null = outside the app)
  and `soldAt`. Selling only through `markListingSold`; setting active/reserved clears both.
- `Review` (+ `hiddenAt`: hidden by an admin, left out of ratings and lists): one per (listing, reviewer); only the seller and the chosen buyer of a sold listing. rating 1–5,
  `tags` (slugs from `src/constants/reviews.ts`), body ≤ 300; CHECKs for rating, length and no self-review.
- `Report`: reporter, `targetType` listing|user|message, `reportedUserId` (always set; the seller for listing reports),
  `listingId?`, `messageSeq?`, reason slug (`src/constants/reports.ts`), details ≤ 500, status open|resolved|dismissed.
  A repeat report on the same target while open is not duplicated. CHECK: no self-report.
- `Block`: PK (blockerId, blockedId), CHECK no self-block. Effects both ways (`src/lib/safety/blocks.ts`): feed/search/
  profile listings hidden (`getBlockedIds` in `getFeedPage`), listing page 404, no chat messages/offers/new chats.
- `AdminAction`: audit log of every admin action (admin, action enum, targetType + targetId + targetLabel, note, time),
  written in the same transaction as the change (`src/lib/admin/actions.ts`).
- Moderation fields: `User.suspendedUntil` (suspended + date = timed suspension, lifted automatically in `getSession`;
  suspended + null = ban), `User.moderationReason` + `AdminAction.reason` (slug from `MODERATION_REASONS` in
  `src/constants/moderation.ts`: label + standard explanation shown in the user's banner; the admin note stays admin-only), `Listing.hiddenAt` / `hiddenReason` ("auto" after 3 distinct reporters, else the admin note).
  Hidden listings are left out of feed/search/saved/more-from/chat; the page 404s for everyone but the seller and admins.

## Product rules
- **Condition** has 4 levels with fixed descriptions (user does not write them):
  - New: "Unused, with tags or in the original box."
  - Good: "Used but works perfectly. Light signs of wear."
  - Fair: "Visible wear or small flaws, but works as it should."
  - For parts: "Doesn't fully work. Sold for repair or parts."
  Shown as a 4-dot meter (●●●● / ●●●○ / ●●○○ / ●○○○), one colour.
- **Price**: KRW, stored as an integer (no decimals). Decided: "Give it away for free" (price 0, shown as "Free")
  and "Accept price offers" (`negotiable`, shows "Make offer"). Free listings can't be negotiable.
- Limits in `src/constants/listings.ts`: title 60, description 2000, price max ₩100,000,000, meet spot 80, 5 photos.
- Listing statuses: active, reserved, sold. Soft delete (`deletedAt`), never hard delete.
- **Location** (from Figma M37): city/province → district, `src/constants/areas.ts`. The area picker (sheet/modal)
  filters the home feed and search via `?city=&district=` in the URL.
  Listings also have an optional meet-up spot: text, plus `meetLat`/`meetLng` only when picked from place search
  (a public place; CHECK: both or neither, inside Korea). Decided: Naver Maps shows only the meet-up spot (no map
  browsing, no radius search; the area filter stays city/district). "Use my current location" = browser GPS once →
  `locateArea` → Naver reverse geocoding → city + district; the coordinates are never stored or logged.
  Korean region names → our slugs: `src/constants/areas-ko.ts`. Never show a seller's exact address.
- **Search** (decided): every word must appear in the title or description, case-insensitive (Prisma `contains`
  + `mode: "insensitive"` → ILIKE '%word%', `%`/`_` escaped), max 5 words, served by pg_trgm GIN indexes.
  pg_trgm is enabled in the `search_trgm` migration (Prisma doesn't track extensions: Supabase pre-installs some).
- Users have `role` (user/admin) and `status` (active/warned/suspended). Admin pages: `requireAdmin()` (404 for others).
  Admin step-up (decided): a fresh email code per session before `/admin` (`/admin-verify`, valid 12 h, `Session.adminVerifiedAt`,
  code hashed in `Verification`), checked in `requireAdmin()` and `adminId()` for every admin action (`src/lib/admin/step-up.ts`).
  Warned/suspended users see a status banner; suspended users can't chat or post.
- Selling requires a linked Kakao account (decided: selling only; browsing, saving, chatting and offers don't).
  Enforced only when the Kakao keys are set (otherwise nobody could sell). Linking may use a different email.
- Same email on an email login and a Kakao/Google account (decided): auto-link into one user (`trustedProviders`).
- Users can report listings/users/messages and block users. Blocked users can't message you.
- Every admin action is written to an `AdminAction` audit table.
- Avatars: default user icon when no photo (not initials).
- Home feed: cursor pagination (20 per page, cursor on `createdAt` + `id`, no `COUNT(*)`).
  Auto-load the first 3 pages, then a "Load more items" button so the footer stays reachable.
  Listing grids (home feed, search results): the first `FEED_EAGER_CARDS` (4) cards pass `eager` to ListingCard
  (`loading="eager"`, avoids the LCP warning); the rest stay lazy. Below-the-fold grids stay lazy.
- Photos: compress in the browser to WebP (max ~1600px) plus a ~400px thumbnail, max 5 per listing.
  Keys: `listings/{userId}/{uuid}.webp` + `{uuid}_thumb.webp` (user-scoped so the server can check ownership;
  the listing doesn't exist yet at upload time). `images.remotePatterns` is built from `NEXT_PUBLIC_STORAGE_PUBLIC_URL`.
  Never import `src/lib/storage.ts` into client code: its access keys bypass Storage RLS.
  Storage images (cards, gallery, avatars, admin thumbs) pass `unoptimized` to next/image: they're already compressed WebP.
- Logo: `BrandIcon` (inline SVG kiwi, `src/components/ui/BrandIcon.tsx`) + `siteConfig.name` as text in `Wordmark`.
  Favicon: `src/app/icon.svg` (same drawing). No logo images to download.
- Nav + tab bar links keep the default prefetch (with Partial Prefetching it fetches only the static shell, which holds
  the skeleton, so clicks show the placeholder instantly). Footer legal links use `prefetch={false}`.
  The nav avatar reads the session on the server inside `<Suspense>`; `getSession()` is wrapped in React `cache()`.
- Loading states: every `<Suspense>` around page data gets a page-shaped skeleton from
  `src/components/loading/skeletons.tsx` (built from `Skeleton` in `src/components/ui/Skeleton.tsx`), never `fallback={null}`.
  Search boxes use `next/form` `<Form action="/search">` (client navigation, no full reload).
  Delete orphan uploads (uploaded but never attached to a listing): `TODO: decide` how.

## Limits
- Email code: expires in 10 minutes, max 5 attempts, max 3 codes per email per 10 minutes.
  Per email: `src/lib/auth-email-limit.ts` (Better Auth `hooks.before`, counter in RateLimit under a hash of the email).
  Per IP: Better Auth limiter, 10 per 10 minutes (shared Wi-Fi / carrier NAT); `npm run dev` allows 20.
  The visitor IP comes from `x-vercel-forwarded-for` / `x-real-ip` (`advanced.ipAddress` in `src/lib/auth.ts`). Without it,
  a multi-address `x-forwarded-for` puts every visitor in ONE shared bucket. Moving off Vercel → set that host's IP header.
  Stuck locally? Clear the counters: `delete from "RateLimit"` (only resets limits).
- Posting / messaging rate limits: `TODO: decide` (e.g. max 10 listings per day per user).

## Code conventions
- TypeScript strict, no `any`. Named exports for components.
- Fixed texts live in `src/constants/`, never inline in components.
- Styling: only design tokens (`bg-surface`, `text-ink-strong`, `border-line`, `rounded-md`…) and the
  text-style classes `type-*` (`type-h1`, `type-body-m`, `type-label-s`, `type-price-m`, `type-meta`…)
  from `globals.css`. No raw hex, no Tailwind default colours (gray-500 etc.), no ad-hoc font sizes.
- Build screens from `src/components/ui`; don't restyle a component inline, add a variant instead.
- Icons: `<Icon name="heart" />` (Figma names, Lucide underneath, stroke 1.75). Join classes with `cn()` from `src/lib/cn.ts`.
  `cn()` only joins (no tailwind-merge): don't pass `hidden` to a component whose base class sets a display
  (Button / buttonStyles = inline-flex): both apply and the display wins. Hide a wrapper instead (`hidden lg:block`).
- Prices: `formatPrice()` from `src/lib/format.ts`. Condition levels: `src/constants/condition.ts`.
- Every Server Action: validate input → check session + user status → do the work → return a typed result.
- Testing for v1: `TODO: decide` (none / Vitest for helpers / Playwright for main flows).

## Git workflow
- Never commit directly to `main`. Branch per feature: `feat/...`, `fix/...`, `chore/...`.
- Small commits with clear messages (Conventional Commits: `feat: add listing form`).
- Open a PR, let CodeRabbit review, fix comments, then merge.
- No AI attribution: never add `Co-Authored-By: Claude …` to commits or "Generated with Claude Code" to PRs.

## Security (repo is PUBLIC)
- Never commit `.env` or any key. `.gitignore` must include `.env*` (it does).
- Never print secrets in code, logs or commits. Use `.env.example` with empty values.
- Supabase **Data API is turned OFF** (the app only uses Prisma). Don't use `supabase-js` or turn it back on
  without adding RLS policies to every table first.
- Never trust the client: auth, ownership ("is this my listing?") and status checks happen on the server.
- Presigned upload URLs: 5 min expiry, Content-Type + Content-Length signed, webp/jpeg only, ≤2 MB (thumb ≤300 KB).
  The bucket also has its own file size limit + allowed MIME types as the hard guard.

## Privacy (Korea, PIPA)
- Collect only what is needed. Users can delete their account: `deletionRequestedAt` (hidden + logged out,
  restorable for 30 days) → purge sets `deletedAt` and wipes name/email/photo/area, listing text, saves,
  logins and the user's storage folders. The empty user row stays for future chats/reviews.
- `/api/cron/purge-deleted-accounts` needs `Authorization: Bearer $CRON_SECRET`; Vercel Cron calls it daily at 03:00 KST (`vercel.json`).
- Transaction records: E-Commerce Act Art. 6 retention (complaints/disputes 3 years etc.) applies to business operators.
  Run as an individual, non-commercial service for now. If it becomes a business (registration, 통신판매업 신고, revenue):
  add business info to the footer (Art. 10), keep complaint/dispute records 3 years, and update the Privacy Policy.
- The daily cron also deletes expired sessions, login codes and old rate-limit counters (`purgeExpiredRecords`),
  which the Privacy Policy promises (sections 7–8).
- Legal texts are final (`siteConfig.legal.draft: false`). Changing them: update `siteConfig.legal.lastUpdated` and
  announce 7 days ahead (30 for changes to users' disadvantage), as the texts promise.
  Keep `src/constants/legal/privacy.ts` in sync with the code: a new table/field with personal data, a new service
  provider (e.g. hosting, Kakao/Google login, Naver Maps) or a changed retention rule must be added there.
- Location: store neighborhood-level only unless the user agrees to more.

## Free-tier limits to keep in mind
- Supabase: 500 MB database, pauses after 1 week of inactivity, no backups.
  The daily purge cron also keeps the project awake. `TODO: decide` manual backup (`pg_dump`) routine.
- Supabase Storage: 1 GB storage on Free, shared project egress quota.
- R2 (later): 10 GB storage, 1M writes and 10M reads per month, free egress.
- Resend: 100 emails/day, 3,000/month.
- Vercel Hobby (if used): non-commercial use only. Upgrade before monetizing.

## Design (use these instead of the Figma MCP)
- `docs/design-map.md`: every screen (M = mobile, D = desktop, A = admin) and component, mapped to routes.
- `docs/design-tokens.css`: exact colours, spacing, radius and text styles from Figma. Put them in `src/app/globals.css` (`@theme`). Fonts: Funnel Sans + Funnel Display via next/font.
- `docs/specs/01-foundations.md`, `02-mobile.md`, `03-desktop.md`, `04-admin.md`: exact layout of every frame (auto layout direction, gap, padding, sizes, text styles, colour tokens, component instances). Search by frame name, e.g. `## M1 · Home feed`.
- Build components from 01-foundations first, then screens. Use the spec numbers, don't guess from screenshots. Screenshots are only for the overall look.
