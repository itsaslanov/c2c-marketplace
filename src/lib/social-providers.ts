import type { SocialProvider } from "@/constants/auth";

// Kakao + Google sign-in. A provider is on only when both of its keys are in the environment,
// so local dev and previews without keys keep working (buttons stay disabled, selling isn't gated).
// Setup (redirect URIs, consent items): docs/social-login-setup.md.

function keys(id: SocialProvider) {
  const prefix = id.toUpperCase();
  const clientId = process.env[`${prefix}_CLIENT_ID`];
  const clientSecret = process.env[`${prefix}_CLIENT_SECRET`];
  return clientId && clientSecret ? { clientId, clientSecret } : null;
}

/** Providers that can be used right now (shown as enabled buttons). */
export function enabledSocialProviders(): SocialProvider[] {
  return (["kakao", "google"] as const).filter((id) => keys(id) !== null);
}

/** Selling needs a linked Kakao account, but only once Kakao login is set up (otherwise nobody could sell). */
export function kakaoRequiredToSell() {
  return keys("kakao") !== null;
}

// Their profile photo is never copied (users pick their own in onboarding), and Kakao is asked only for
// email (required: every user needs one) + nickname (suggested display name). No photo, phone, age or gender.
const noPhoto = () => ({ image: undefined });

export function socialProviderConfig() {
  const kakao = keys("kakao");
  const google = keys("google");
  return {
    ...(kakao && {
      kakao: { ...kakao, disableDefaultScope: true, scope: ["account_email", "profile_nickname"], mapProfileToUser: noPhoto },
    }),
    ...(google && { google: { ...google, prompt: "select_account" as const, mapProfileToUser: noPhoto } }),
  };
}
