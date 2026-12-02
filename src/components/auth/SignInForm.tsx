"use client";

import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SocialButton } from "@/components/ui/SocialButton";
import { siteConfig } from "@/config/site";
import { AUTH_COPY as T, LOGIN_EMAIL_STORAGE_KEY, type SocialProvider } from "@/constants/auth";
import { authClient } from "@/lib/auth-client";
import { safeReturnTo } from "@/lib/return-to";
import { authErrorMessage, socialErrorMessage } from "./auth-errors";
import { LegalLinks } from "@/components/legal/LegalLinks";

// Figma M14 / D13 · Sign in. Content column gap 20:
// wordmark (H2) · heading (H1 + Body/M muted, gap 8) · Kakao · Google · "or" divider · Email field ·
// "Continue with email" (Primary L) · terms (Meta muted).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ?error=<code> after a failed Kakao / Google round trip. Read without a hydration mismatch (server: none).
const noopSubscribe = () => () => {};
const readSocialError = () => new URLSearchParams(window.location.search).get("error");

/** `providers`: the social logins whose keys are set (src/lib/social-providers.ts); the others stay disabled. */
export function SignInForm({ providers }: { providers: SocialProvider[] }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [sending, setSending] = useState(false);
  const [redirecting, setRedirecting] = useState<SocialProvider>();
  const [socialError, setSocialError] = useState<string>();
  const callbackError = useSyncExternalStore(noopSubscribe, readSocialError, () => null);
  const socialMessage = socialError ?? (callbackError ? socialErrorMessage(callbackError) : undefined);

  async function onSocial(provider: SocialProvider) {
    const next = safeReturnTo(new URLSearchParams(window.location.search).get("next"));
    setRedirecting(provider);
    setSocialError(undefined);
    // Leaves for Kakao / Google; they send the user back to `callbackURL` (or onboarding if the account is new).
    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: next,
      newUserCallbackURL: `/onboarding?next=${encodeURIComponent(next)}`,
      errorCallbackURL: `/login?next=${encodeURIComponent(next)}`,
    });
    if (error) {
      setRedirecting(undefined);
      setSocialError(authErrorMessage(error, T.socialErrors.generic));
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL_RE.test(value)) return setError(T.emailInvalid);

    setSending(true);
    setError(undefined);
    const { error } = await authClient.emailOtp.sendVerificationOtp({ email: value, type: "sign-in" });
    setSending(false);
    if (error) return setError(authErrorMessage(error, T.errors.sendFailed));

    sessionStorage.setItem(LOGIN_EMAIL_STORAGE_KEY, value);
    router.push(`/login/code${window.location.search}`); // keeps ?next=…
  }

  // Already signed in (useful in test mode): continue, or sign out to switch accounts.
  if (session) {
    const next = () => safeReturnTo(new URLSearchParams(window.location.search).get("next"));
    return (
      <>
        <h1 className="type-h1 text-ink-strong">{T.welcome(siteConfig.name)}</h1>
        <p className="type-body-m text-muted">{T.signedInAs(session.user.email)}</p>
        <Button fullWidth onClick={() => router.replace(next())}>
          {T.continue}
        </Button>
        <Button variant="tonal" fullWidth onClick={() => authClient.signOut()}>
          {T.signOut}
        </Button>
      </>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="type-h1 text-ink-strong">{T.welcome(siteConfig.name)}</h1>
        <p className="type-body-m text-muted">{T.intro}</p>
      </div>

      {/* A provider without keys stays visible but disabled, as in the design. */}
      {(["kakao", "google"] as const).map((provider) => {
        const on = providers.includes(provider);
        return (
          <SocialButton
            key={provider}
            provider={provider}
            disabled={!on || redirecting !== undefined}
            title={on ? undefined : T.socialOff}
            onClick={() => onSocial(provider)}
          >
            {redirecting === provider ? T.redirecting : undefined}
          </SocialButton>
        );
      })}
      {providers.length < 2 && <p className="type-meta -mt-3 text-muted">{T.socialSoon}</p>}
      {socialMessage && (
        <p role="alert" className="type-body-s -mt-2 text-danger">
          {socialMessage}
        </p>
      )}

      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />
        <span className="type-meta text-muted">{T.or}</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <Input
          label={T.email}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          placeholder={T.emailPlaceholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(undefined);
          }}
          error={error}
        />
        <Button type="submit" fullWidth disabled={sending}>
          {sending ? T.sending : T.continueEmail}
        </Button>
      </form>

      <p className="type-meta text-muted">
        <LegalLinks text={T.terms} />
      </p>
    </>
  );
}
