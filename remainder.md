# 📌 Reminder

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
- 📸 **Photos**: upload to Supabase Storage (S3 API), browser WebP compression + thumbnails

## 🚧 Next up


## 🔮 Later

- 🤝 Deal done + "Who bought it?" (M26/M27)
- ✏️ Edit / delete chat messages (M9/M10), chat details pane on desktop
- 🟡 Kakao + Google login, "Link Kakao to sell" badge
- 🗺️ Naver Maps for meet-up spots
- ⭐ Reviews and seller ratings
- 🚩 Reports, blocking and admin pages
- 🚀 Hosting and deploy (Vercel, Seoul region) + daily purge schedule for deleted accounts
