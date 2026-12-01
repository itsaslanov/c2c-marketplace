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
3. **Resend**: sends the 6-digit email login code (via Better Auth `emailOTP`).
   Test mode: send from Resend's `onboarding@resend.dev`; it only delivers to my own
   Resend account email until a domain is verified.

**Later (not now):** Kakao + Google login, Kakao verified badge, Cloudflare R2 photos,
Naver Maps, chat, hosting/deploy. Keep code ready for them but don't add their packages or env vars yet.

## Status
- Done: scaffold moved to `src/` (Next 16.4, React 19.3, Tailwind v4).
- Done: Prisma 7 + Supabase connected (project currently in Tokyo, `ap-northeast-1`). Data API off.
- Done: email-code login (Better Auth `emailOTP` + Resend) working. Test page at `/login`.
  Resend sends from `onboarding@resend.dev`, so codes only reach the Resend account email for now.
- Done: design tokens + Funnel fonts, ui components (01 Foundations), home page M1/D1 (mock feed).
- Next (test mode): listings CRUD (no photos yet), then switch getFeedPage() to Prisma.
- After test mode: Kakao/Google → photos (R2) → map → chat → admin.
  Keep this list updated as work is finished.

## Commands
```
npm run dev            # dev server (Turbopack)
npm run build          # production build, also type-checks
npm run lint           # ESLint
npx prisma migrate dev --name <name>   # create + apply a migration (uses DIRECT_URL)
npx prisma generate    # regenerate the client: ALWAYS run after migrate dev (Prisma 7 no longer does it), then restart `npm run dev`
npx prisma studio      # browse the database
```
Before saying a task is done: `npm run lint` and `npm run build` must pass.

## Stack
| Part | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript, `src/` folder) |
| Styling | Tailwind CSS v4 (via `@tailwindcss/turbopack`). Figma tokens go in `@theme` in `src/app/globals.css`. |
| Database | PostgreSQL on Supabase (Free plan, Seoul region) |
| ORM | Prisma 7 with `@prisma/adapter-pg` |
| Auth | Better Auth: Kakao, Google, email 6-digit code (`emailOTP` plugin). No passwords. |
| Email codes | Resend |
| Photos | Cloudflare R2 (presigned uploads from the browser). DB stores only keys. |
| Map | Naver Maps |
| Chat | `TODO: decide` (Supabase Realtime / polling / Pusher / Ably) |
| Validation | `TODO: decide` (suggested: Zod, validated on the server for every input) |
| Hosting | `TODO: decide` (suggested: Vercel, functions region `icn1` Seoul, next to the DB) |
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

## Prisma 7 notes
- The generator needs an explicit `output`; import the client from that path, not `@prisma/client`.
- `prisma.config.ts` does not load `.env` by itself: start it with `import "dotenv/config"`.
- Prisma client singleton lives in `src/lib/prisma.ts` (reuse it in dev to avoid too many connections).

### Database connection
- `DATABASE_URL` = Supabase transaction pooler, port 6543, `?pgbouncer=true` (used by the app via PrismaPg).
- `DIRECT_URL` = Supabase session pooler, port 5432 (used in `prisma.config.ts` for migrations).

## Environment variables
All listed in `.env.example` with empty values. Real values only in `.env` (never committed).
```
# Test mode (needed now)
DATABASE_URL, DIRECT_URL
BETTER_AUTH_SECRET, BETTER_AUTH_URL
RESEND_API_KEY, EMAIL_FROM

# Later
KAKAO_CLIENT_ID, KAKAO_CLIENT_SECRET
GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, NEXT_PUBLIC_R2_PUBLIC_URL
NEXT_PUBLIC_NAVER_MAP_CLIENT_ID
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
      me/                   login required: page, listings, saved, notifications, settings
    (auth)/                 no navbar, centered
      login/, login/code/, onboarding/          M14–M16 / D13–D15
    admin/                  sidebar shell, role = admin   A1–A7
      reports/ listings/ users/ users/[id]/ reviews/ audit-log/
    api/auth/[...all]/      Better Auth handler
  components/
    layout/       app shell: TopNav (desktop), TabBar (mobile), SiteFooter, Wordmark
    home/         home page sections (M1 / D1): header, chips, filter sidebar, sort, feed
    ui/           Figma Foundations components (Button, Chip, ListingCard, Condition, …)
                  one file per component, named exports; showcase at /dev/ui (dev only)
    dev/          temporary helpers (ScreenPlaceholder), delete when pages are built
  config/site.ts  siteConfig (brand name, description)
  constants/      fixed texts (condition labels, categories, auth limits) in one place
  lib/            prisma, auth, auth-client, email, cn, format (later: r2)
    listings/     feed.ts: URL filters ↔ FeedFilters, getFeedPage() (mock data until the Listing table exists)
  generated/      Prisma client (git-ignored, from `prisma generate`)
  proxy.ts        Next 16 proxy (former middleware), later: redirect /me + /admin to /login
```
- Route groups `(main)` / `(auth)` only pick the layout; they don't appear in the URL.
- Sheets/modals without their own URL (Link Kakao M17/D16, Edit name M19, BottomSheet actions)
  are components, not routes.
- When building a page, replace its `ScreenPlaceholder` and follow the screen IDs in `docs/design-map.md`.

## Data model (overview)
- `User` (+ Better Auth `Session`, `Account`, `Verification`), with `role`, `status`, avatar, neighborhood.
- `Listing`: seller, title, description, price, condition, category, status, location, `deletedAt`.
- `ListingPhoto`: listing, R2 key of the full image + thumbnail, `position` (0–4).
- Category: fixed list from the design (`src/constants/categories.ts`): furniture, electronics, kitchen,
  clothing, bikes, books. Stored as a slug on Listing, not a table.
- `ChatRoom` (one per listing + buyer) and `Message`.
- `Favorite` (user + listing, unique pair).
- `Report` (who, what: listing/user/message, reason, status) and `Block` (user blocks user).
- `AdminAction`: audit log of every admin action (admin, action, target, reason, time).

## Product rules
- **Condition** has 4 levels with fixed descriptions (user does not write them):
  - New: "Unused, with tags or in the original box."
  - Good: "Used but works perfectly. Light signs of wear."
  - Fair: "Visible wear or small flaws, but works as it should."
  - For parts: "Doesn't fully work. Sold for repair or parts."
  Shown as a 4-dot meter (●●●● / ●●●○ / ●●○○ / ●○○○), one colour.
- **Price**: KRW, stored as an integer (no decimals). `TODO: decide` "Free / giveaway" option and "negotiable" flag.
- Title/description length limits: `TODO: decide` (suggested 60 / 2000 chars).
- Listing statuses: active, reserved, sold. Soft delete (`deletedAt`), never hard delete.
- **Location**: `TODO: decide` neighborhood (동) picker vs GPS, radius filter, what Naver Maps shows.
  Never show a seller's exact address.
- **Search**: `TODO: decide` (Postgres `ILIKE` for v1, full-text later).
- Users have `role` (user/admin) and `status` (active/warned/suspended).
  Warned/suspended users see a status banner; suspended users can't chat or post.
- Selling requires a linked Kakao account. `TODO: decide` whether buying/chatting also requires it.
- If an email login and a Kakao/Google account share the same email: `TODO: decide` (auto-link or not).
- Users can report listings/users/messages and block users. Blocked users can't message you.
- Every admin action is written to an `AdminAction` audit table.
- Avatars: default user icon when no photo (not initials).
- Home feed: cursor pagination (20 per page, cursor on `createdAt` + `id`, no `COUNT(*)`).
  Auto-load the first 3 pages, then a "Load more items" button so the footer stays reachable.
- Photos: compress in the browser to WebP (max ~1600px) plus a ~400px thumbnail, max 5 per listing.
  R2 keys: `listings/{listingId}/{uuid}.webp` and `.../{uuid}_thumb.webp`.
  Add the R2 public host to `images.remotePatterns` in `next.config.ts`.
  Delete orphan uploads (uploaded but never attached to a listing): `TODO: decide` how.

## Limits
- Email code: expires in 10 minutes, max 5 attempts, max 3 codes per email per 10 minutes.
- Posting / messaging rate limits: `TODO: decide` (e.g. max 10 listings per day per user).

## Code conventions
- TypeScript strict, no `any`. Named exports for components.
- Fixed texts live in `src/constants/`, never inline in components.
- Styling: only design tokens (`bg-surface`, `text-ink-strong`, `border-line`, `rounded-md`…) and the
  text-style classes `type-*` (`type-h1`, `type-body-m`, `type-label-s`, `type-price-m`, `type-meta`…)
  from `globals.css`. No raw hex, no Tailwind default colours (gray-500 etc.), no ad-hoc font sizes.
- Build screens from `src/components/ui`; don't restyle a component inline, add a variant instead.
- Icons: `<Icon name="heart" />` (Figma names, Lucide underneath, stroke 1.75). Join classes with `cn()` from `src/lib/cn.ts`.
- Prices: `formatPrice()` from `src/lib/format.ts`. Condition levels: `src/constants/condition.ts`.
- Every Server Action: validate input → check session + user status → do the work → return a typed result.
- Testing for v1: `TODO: decide` (none / Vitest for helpers / Playwright for main flows).

## Git workflow
- Never commit directly to `main`. Branch per feature: `feat/...`, `fix/...`, `chore/...`.
- Small commits with clear messages (Conventional Commits: `feat: add listing form`).
- Open a PR, let CodeRabbit review, fix comments, then merge.

## Security (repo is PUBLIC)
- Never commit `.env` or any key. `.gitignore` must include `.env*` (it does).
- Never print secrets in code, logs or commits. Use `.env.example` with empty values.
- Supabase **Data API is turned OFF** (the app only uses Prisma). Don't use `supabase-js` or turn it back on
  without adding RLS policies to every table first.
- Never trust the client: auth, ownership ("is this my listing?") and status checks happen on the server.
- Presigned upload URLs: short expiry, limit file type (image/webp) and size.

## Privacy (Korea, PIPA)
- Collect only what is needed. Users can delete their account.
- Need Terms of Service + Privacy Policy pages before launch.
- Location: store neighborhood-level only unless the user agrees to more.

## Free-tier limits to keep in mind
- Supabase: 500 MB database, pauses after 1 week of inactivity, no backups.
  `TODO: decide` keep-alive ping (cron) and manual backup (`pg_dump`) routine.
- R2: 10 GB storage, 1M writes and 10M reads per month, free egress.
- Resend: 100 emails/day, 3,000/month.
- Vercel Hobby (if used): non-commercial use only. Upgrade before monetizing.

## Design (use these instead of the Figma MCP)
- `docs/design-map.md`: every screen (M = mobile, D = desktop, A = admin) and component, mapped to routes.
- `docs/design-tokens.css`: exact colours, spacing, radius and text styles from Figma. Put them in `src/app/globals.css` (`@theme`). Fonts: Funnel Sans + Funnel Display via next/font.
- `docs/specs/01-foundations.md`, `02-mobile.md`, `03-desktop.md`, `04-admin.md`: exact layout of every frame (auto layout direction, gap, padding, sizes, text styles, colour tokens, component instances). Search by frame name, e.g. `## M1 · Home feed`.
- Build components from 01-foundations first, then screens. Use the spec numbers, don't guess from screenshots. Screenshots are only for the overall look.
