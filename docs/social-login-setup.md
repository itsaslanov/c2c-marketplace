# Kakao + Google login setup

The code is ready. A provider turns on when both of its keys are in the environment (`src/lib/social-providers.ts`).
Until then its button stays disabled. Selling only requires a linked Kakao account once the Kakao keys are set.

Callback URLs (Better Auth): `<BETTER_AUTH_URL>/api/auth/callback/kakao` and `/api/auth/callback/google`.
Register both the local and the production URL:

| | Local | Production |
|---|---|---|
| Site / origin | `http://localhost:3000` | `https://test.oaziz.cc` |
| Kakao redirect URI | `http://localhost:3000/api/auth/callback/kakao` | `https://test.oaziz.cc/api/auth/callback/kakao` |
| Google redirect URI | `http://localhost:3000/api/auth/callback/google` | `https://test.oaziz.cc/api/auth/callback/google` |

Vercel preview URLs change with every deploy, so social login only works on localhost and the production domain.

## Kakao (developers.kakao.com)

Menu names may differ slightly: the console was redesigned in 2025.

1. **My Application → Add an application.** Use the brand name (or a placeholder) and your name as the company.
2. **App → Platform → Web:** add both site domains from the table.
3. **Kakao Login:** set it to **ON**, then add both redirect URIs.
4. **Kakao Login → Security → Client secret:** generate one and set its state to **Enabled**.
5. **Email permission.** The Kakao account email is only offered to biz apps. Go to **App → Business** (비즈니스)
   and convert the app to an **individual developer biz app** (개인 개발자 비즈 앱). It needs identity
   verification only, no business registration.
6. **Kakao Login → Consent items:**
   - Nickname (`profile_nickname`): **Required consent**. Purpose: "suggested display name".
   - Kakao account (email) (`account_email`): **Required consent**. Purpose: "sign-in and account contact".
   - Leave everything else off (profile photo, phone, age, gender…). The app doesn't request them.
   If the email consent isn't set up, Kakao login fails with "didn't share an email address".
7. **App keys:** copy the **REST API key** into `KAKAO_CLIENT_ID` and the client secret into `KAKAO_CLIENT_SECRET`.

## Google (console.cloud.google.com)

1. Create a project.
2. **Google Auth Platform → Branding:** set the app name, support email, home page `https://test.oaziz.cc`,
   privacy policy `https://test.oaziz.cc/privacy`, terms `https://test.oaziz.cc/terms`, and authorized domain `oaziz.cc`.
3. **Audience:** External. While in **Testing**, only the test users you add can sign in, so add your own Google account.
   **Publish app** when you're ready for everyone. `openid`, `email` and `profile` are non-sensitive scopes, so no review is needed.
4. **Data access:** `openid`, `.../auth/userinfo.email`, `.../auth/userinfo.profile`.
5. **Clients → Create client → Web application:** add both origins and both redirect URIs from the table.
6. Copy the Client ID and secret into `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`.

## Then

- Local: put the four values in `.env` and restart `npm run dev`.
- Vercel: Project → Settings → Environment Variables (Production), then redeploy. Values are read at build time
  for the login page.
- Test: sign in with Kakao as a new user (onboarding opens with your nickname filled in). Sign in with Google using
  the same email as an email-code account (it should be the same account). Link Kakao from Settings → Verification.
  Then open `/listings/new` (the form appears once Kakao is linked).

## How it behaves

- **Same email = same account.** Kakao/Google sign-in with an email that already has an account attaches to that account.
- **Linking Kakao** (sell page or Settings) works even if the Kakao email differs from the login email. One Kakao account
  can belong to only one user ("already linked to another account" otherwise).
- **Nothing extra is stored.** Their profile photo isn't copied, and access/refresh/ID tokens are dropped before saving
  (`databaseHooks` in `src/lib/auth.ts`). The `Account` row holds only the provider + account ID.
- **New social users still go through onboarding** (name, area, terms consent). Finished onboarding = `termsAcceptedAt` set.
