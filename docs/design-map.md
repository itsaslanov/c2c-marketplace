# Design map (Figma → code)

Figma: "Bozor — C2C Marketplace UI (v1)" — https://www.figma.com/design/tTMR34SVF37PppU1PoxO4X
Use this file when the Figma MCP can't be reached. Screen IDs (M = mobile 390, D = desktop 1440, A = admin 1440) match frame names in Figma.

## Components (Figma page 01 Foundations → `src/components/ui`)
Names in Figma are the code names.

| Component | Variants / notes |
|---|---|
| Button | primary, secondary, ghost, danger; sizes sm/md/lg |
| Chip | category / filter chips, selected state |
| ListingCard | photo, title, area · time, Condition, price row with like (heart + count), "Reserved" badge (SemiBold 13) |
| Condition | Level = New / Good / Fair / For parts → 4-dot meter ●●●● ●●●○ ●●○○ ●○○○, one colour |
| Input | default, focused, error |
| Select | |
| Checkbox, Switch, Radio | |
| Badge | success, info, warning, danger, neutral, + Kakao verified |
| SocialButton | kakao (official symbol), google (official G) |
| Avatar | 32 / 48 / 72, default user icon when no photo (no initials) |
| Tab | |
| CodeDigit | one box of the 6-digit email code |
| StatusBanner | warned / suspended / deal done |
| SettingsRow | label, value, chevron |
| SellerRow | avatar + name + "★ 4.9 (23) · 18 sales · Seoul" + chevron → seller profile. No box, no dividers |
| BottomSheet | mobile sheets (actions, edit name, link Kakao) |
| Modal | desktop version of sheets |

Logos: `logo/kakao-symbol`, `logo/google-g`.

## Screens → routes

### Public / main
| Route | Mobile | Desktop | Notes |
|---|---|---|---|
| `/` | M1 Home | D1 Home | feed, auto-load 3 pages of 20, then "Load more items" |
| `/search` | M31 Search results, M32 Filters, M34 No results | D26 Search results, D27 No results | filters are a sheet on mobile, sidebar on desktop |
| `/listings/[id]` | Listing detail | Listing detail | Condition + default description, SellerRow |
| `/listings/new` | Sell flow | Sell flow | photos (max 5), category, condition, price, area |
| `/listings/[id]/edit` | M28 Edit listing | D25 Edit listing | |
| `/users/[id]` | M13 Seller profile | D12 Seller profile | reviews, listings |
| `/area` (sheet/modal) | M37 Area picker | — | |

### Chat
| Route | Mobile | Desktop | Notes |
|---|---|---|---|
| `/chat` | M29 Chats, M35 Chats empty | D3 inbox (3 panes, 1200px wide, full height) | |
| `/chat/[roomId]` | chat room, M27 Deal done | D8/D9, D24 Deal done | deal done banner: "Deal done · Sold to …" + Leave a review |

### Me (login required)
| Route | Mobile | Desktop | Notes |
|---|---|---|---|
| `/me` | M24 My page | — | |
| `/me/listings` | M25 Listing actions, M26 Who bought it | D22 My listings, D23 Who bought it | actions: Edit, Mark sold/reserved, ⋯ |
| `/me/saved` | M30 Saved, M36 Saved empty | D28 Saved | |
| `/me/notifications` | M33 Notifications | D29 Notifications dropdown | |
| `/me/settings` | M18 Account settings, M19 Edit name sheet | D17 Account settings | email row; "Linked with Kakao ✓ Verified" + Switch account. NO phone row |
| warned / suspended | M21, M22, M23 | D19, D20, D21 | StatusBanner; suspended can't chat or post |

### Auth (no navbar)
| Route | Mobile | Desktop | Notes |
|---|---|---|---|
| `/login` | M14 Sign in | D13 | Kakao, Google, email |
| `/login/code` | M15 Email code | D14 | 6 CodeDigit boxes |
| `/onboarding` | M16 Finish profile | D15 | name, photo, area |
| Link Kakao (sheet/modal) | M17 | D16 | "Link Kakao to sell" = verified badge |

### Admin (`/admin`, role = admin)
| Route | Screen |
|---|---|
| `/admin` | A1 Dashboard |
| `/admin/reports` | A2 Reports |
| `/admin/listings` | A3 Listings |
| `/admin/users` | A4 Users |
| `/admin/users/[id]` | A5 User detail (warn / suspend) |
| `/admin/reviews` | A6 Reviews |
| `/admin/audit-log` | A7 Audit log |
