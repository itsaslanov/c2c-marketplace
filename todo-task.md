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
- 🗺️ **Naver Maps** (code): meet-up place search + map in the sell form, map preview on listings, "Use my current
  location" (area only, never stored). Turns on when the keys are set (`docs/naver-maps-setup.md`)

## 🎯 Next session



## 🔮 Later
- 🧹 Small fixes: `.gitattributes` (stop CRLF warnings), top-nav search keeps your words

1. 🔑 Create the Naver Cloud apps (`docs/naver-maps-setup.md`), put the keys in `.env` + Vercel, test the map.
2. ⚖️ Decide on the 30-day Terms notice for the new "link Kakao to post listings" rule.

- 🔎 **Legal follow-ups**: individual seller verification for disputes (E-Commerce Act Art. 20(2), Kakao link helps),
  retention period for reports / moderation records (now kept indefinitely), 3-month access logs if the
  Communications Secrets Protection Act applies. Location Information Act (위치정보법): "Use my current location"
  sends device position once (not stored); check whether a location-based service report (위치기반서비스사업 신고)
  is needed, or remove the button. Get a real lawyer's review before monetizing.

## 🧭 Daily routine

`git switch main` → `git pull` → `git switch -c feat/<name>` → build → commit → push → PR → merge → `git branch -d feat/<name>`
