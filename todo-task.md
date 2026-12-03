# 📌 To-do tasks

## ✅ Done so far

- 🏗️ **Project setup**: Next.js 16 in `src/`, routes and placeholder pages from the design map
- 🗄️ **Database**: Supabase + Prisma 7, Data API off, RLS on all tables
- 🔐 **Login**: 6-digit email code (Better Auth + Resend), sign-in + code screens from the design
- 🎨 **Design system**: Figma tokens, Funnel fonts, all components from 01 Foundations (`/dev/ui`)
- 🏠 **Home page** (M1 / D1): feed with category, condition, price and sort filters
- 📦 **Listings**: sell form (M4 / D4), detail page (M2 / D2), real data with sample listings (`npx prisma db seed`)
- 🛡️ **Protection**: logged-out users are sent to `/login`, admin pages need the admin role
- ✏️ **My listings**: edit, delete, mark reserved / sold / active (`/me/listings`)
- 👤 **Profile**: onboarding for new users, account settings (photo, name, area), My page
- ❤️ **Saved items**: heart on cards and listing pages, Saved page with Available / Sold
- 🔍 **Search**: words + filters sheet, area picker (city → district) on home and search
- 🧑 **Seller profile**: name, photo, area, sales, their listings (`/users/[id]`)
- 🗑️ **Delete account**: type DELETE, 30-day grace period, restore by logging in, then full wipe
- 💬 **Chat + Make offer**: polling chat, offer cards (accept / decline / counter), Reserve from chat
- 🤝 **Deal done + reviews**: "Who bought it?", deal-done banner in chat, Leave a review, ratings on profiles
- 🚩 **Reports + blocking**: report listings / users, block from profile or chat, Blocked users in settings
- 🧑‍💼 **Admin**: dashboard, reports queue, listings, users + user detail (warn / suspend / ban / lift), reviews (swap +
  abusive-word flags), audit log, auto-hide after 3 reports, warned / suspended banners for users
- 📄 **Terms, Privacy, Community rules**: linked from login, onboarding, footer, settings, banners
- 📸 **Photos**: upload to Supabase Storage (S3 API), browser WebP compression + thumbnails
- 🚀 **Hosting**: Vercel (`test.oaziz.cc`, functions in Tokyo next to the DB), verified Resend domain, daily purge cron,
  Vercel in the Privacy Policy
- ✨ **Polish**: SVG logo + favicon, loading skeletons on every page, faster images and nav session
- 📄 **Legal texts final**: Terms / Privacy / Rules reviewed against Korean law, contact email, draft notice off,
  "not a party to sales" notice, daily cleanup of expired sessions / codes
- 🟡 **Kakao + Google login**: sign in with either, same email = same account, "Link Kakao to sell",
  Verified badges, Settings → Verification, Logged-in devices. Live on `test.oaziz.cc` (PR #18 + #19), tested
- 🔁 **Small fix**: `/me` → `/me/listings` redirect moved to `next.config.ts` (no more dev "instant" error)
- ✏️ **Chat message actions**: edit (15 min), copy, delete for everyone, report message, desktop details pane
  (mute, block, report); edits / deletes / offer replies now reach the other person without a reload
- 🔔 **Notifications**: bell with unread badge, M33 page, D29 dropdown: messages, offers, offer replies, review
  requests, reviews, price drops on saved items, warnings
- 🗺️ **Naver Maps**: meet-up place search + map in the sell form, map preview on listings, "Use my current
  location" (area only, never stored). Live (PR #21)
- 🧹 **Small fixes**: `.gitattributes` (LF everywhere, no more CRLF warnings), top-nav search keeps your words on /search

## 🎯 Next session

### 🚨 Production fixes (from the review, checked against the code on 2026-12-03)

Already done, nothing to build:
- ✅ Only Kakao-linked users can create listings: `createListing` calls `canSell()` on the server
  (`src/lib/listings/actions.ts`). Off only when the Kakao keys aren't set, on purpose.
- ✅ Reviews only after "Who bought it?": `getReviewableDeal` needs status sold + a chosen buyer, only the seller or
  that buyer, unique (listing, reviewer) in the DB.
- ✅ Missing / hidden / blocked listing → `notFound()` (`src/app/(main)/listings/[id]/page.tsx`).
- ✅ Kakao friends scope: we ask only `account_email` + `profile_nickname` (`disableDefaultScope`).
  Left: turn off any unused consent items (friends, talk_message) in the Kakao console.

To build, in this order:
1. ✅ 🛡️ **Security headers** (done, `00d775f`) in `next.config.ts` `headers()`: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
   `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/mic off, `geolocation=(self)` for
   "Use my current location"). Check the Naver map + Kakao/Google redirects still work.
2. ✅ 🤖 **robots.txt + sitemap.xml** (done; admin also sends `X-Robots-Tag: noindex`) (`src/app/robots.ts`, `src/app/sitemap.ts`): disallow `/admin`, `/me`, `/chat`,
   `/login`, `/onboarding`, `/api`; sitemap = active, non-hidden, non-deleted listings + public pages.
   Plus `robots: { index: false }` in the admin layout metadata.
3. ✅ 🔎 **SEO per listing** (done; streamed 404s stay HTTP 200 + noindex, a Next streaming limit): `generateMetadata` on `/listings/[id]` (title, description, `og:image` = first photo, none
   for hidden listings) and `/users/[id]`. Audit: 13 `alt=""` (fine only for decorative images), exactly one `<h1>` per page.
4. ✅ 🤝 **Reviews after an "undo"** (built): setting a sold listing back to active / reserved clears `buyerId`, but existing
   reviews stay. Decided: block un-selling once a review exists (server check + disabled menu item with a reason).
5. ✅ 📍 **Meet-up spot → area** (built): when a place is picked from search, set city + district from its coordinates
   (`locateArea`, server side). Decided: overwrite the chosen area and tell the seller ("Area set to … from the meet-up place").
6. ✅ 📝 **Warning reason templates** (built) for admins (constants in `src/constants/moderation.ts`, pick one or write your own)
   in warn / suspend / ban dialogs.
7. ✅ 🔐 **Admin step-up** (built): admins who log in with Kakao/Google skip the email code. Decided: a fresh email code before
   `/admin`, valid 12 h (stored on the session, checked in `requireAdmin()` and every admin action).
8. 🟡 **Listings from users without Kakao**: posted before the Kakao rule. Check how many exist, then hide them
   (`hiddenReason` "no Kakao link", one audit row) and show the seller a "Link Kakao to show your listings" note;
   linking unhides them. Checked 2026-12-03: 9 live listings, most from the demo seller (gone after task 9).
9. 🧹 **Launch cleanup (production DB)**: right before launch, as a one-off script with a dry run first
   (prints what it would delete, needs `--confirm`), after a `pg_dump` backup:
   - Demo seller `demo-seller@example.com` + its seed listings (photos, saves, chats, notifications on them).
   - My test listings, chats, offers and reviews (incl. the 4 reviews on the 2 un-sold listings found on 2026-12-03:
     `cmx4sj6nn0000j8vjghdb4hug`, `cmx5vzf94000007jsym80j532`), their storage photos, related reports / notifications.
     Decide then: keep my own user accounts (admin) or recreate them.
   - Exception to "never hard delete": this is test data, not user data.
   - Seed stays for local development only: `prisma/seed.ts` refuses to run unless the database is local or
     `ALLOW_SEED=1` is set, so `npx prisma db seed` can't refill production.

### 🧑‍💼 Admin improvements (after the fixes)
- 🔍 Listings A3: title search + cursor pagination (now a fixed `take: 100`).
- 📜 Audit log A7: filters (admin, action, target, date range) + pagination (now the last 200).
- 🕐 Exact dates (KST, `2026-12-03 14:05`) on hover or beside relative times in admin tables.
- 🔓 Unsuspend / unban: the "lift" action exists on A5. Check it shows for banned users too and is reachable
  from the A2 reports queue and A4 list.
- 🙈 "Hide all listings" of a user from A5. Decided: one audit row with the count, listing IDs in the note/details.
- 📦 "Other" category: add to `src/constants/categories.ts` + the Prisma enum (migration), filters and the sell form.



## 🔮 Later

1. ⚖️ Decide on the 30-day Terms notice for the new "link Kakao to post listings" rule.

- 🔎 **Legal follow-ups**: individual seller verification for disputes (E-Commerce Act Art. 20(2), Kakao link helps),
  retention period for reports / moderation records (now kept indefinitely), 3-month access logs if the
  Communications Secrets Protection Act applies. Location Information Act (위치정보법): "Use my current location"
  sends device position once (not stored); check whether a location-based service report (위치기반서비스사업 신고)
  is needed, or remove the button. The button is on (decided 2026-12-03); `NEXT_PUBLIC_ENABLE_GEOLOCATION="false"` + redeploy switches it off. Get a real lawyer's review before monetizing.

## 🧭 Daily routine

`git switch main` → `git pull` → `git switch -c feat/<name>` → build → commit → push → PR → merge → `git branch -d feat/<name>`
