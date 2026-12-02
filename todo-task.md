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
- 📄 **Terms, Privacy, Community rules** (draft): linked from login, onboarding, footer, settings, banners
- 📸 **Photos**: upload to Supabase Storage (S3 API), browser WebP compression + thumbnails
- 🚀 **Hosting**: Vercel (`test.oaziz.cc`, functions in Tokyo next to the DB), verified Resend domain, daily purge cron,
  Vercel in the Privacy Policy
- ✨ **Polish**: SVG logo + favicon, loading skeletons on every page, faster images and nav session

## 🎯 Next session

1. ✅ Check the first Vercel cron run (Vercel → Settings → Cron Jobs) and that `CRON_SECRET` is set in Production.
2. 📄 **Legal before launch** (see below).

## 🚧 Next up

- 📄 **Legal before launch**: contact email in `siteConfig.legal`, lawyer review of Terms / Privacy / Rules
  (incl. how long transaction records must be kept), then turn off the draft notice.

## 🔮 Later

- 🟡 Kakao + Google login, "Link Kakao to sell" verified badge
- ✏️ Edit / delete / report chat messages (M9 / M10), chat details pane on desktop
- 🔔 Notifications (M33 / D29): new messages, offers, price drops
- 🗺️ Naver Maps for meet-up spots, "Use my current location"
- 🧹 Small fixes: `.gitattributes` (stop CRLF warnings), top-nav search keeps your words

## 🧭 Daily routine

`git switch main` → `git pull` → `git switch -c feat/<name>` → build → commit → push → PR → merge → `git branch -d feat/<name>`
