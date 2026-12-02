"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SocialButton } from "@/components/ui/SocialButton";
import { siteConfig } from "@/config/site";
import { AUTH_COPY as T, LOGIN_EMAIL_STORAGE_KEY } from "@/constants/auth";
import { authClient } from "@/lib/auth-client";
import { safeReturnTo } from "@/lib/return-to";
import { authErrorMessage } from "./auth-errors";
import { LegalLinks } from "@/components/legal/LegalLinks";

// Figma M14 / D13 · Sign in. Content column gap 20:
// wordmark (H2) · heading (H1 + Body/M muted, gap 8) · Kakao · Google · "or" divider · Email field ·
// "Continue with email" (Primary L) · terms (Meta muted).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignInForm() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [sending, setSending] = useState(false);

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

      {/* Kakao + Google come after test mode (CLAUDE.md). Shown as in the design, disabled for now. */}
      <SocialButton provider="kakao" disabled title={T.socialSoon} />
      <SocialButton provider="google" disabled title={T.socialSoon} />
      <p className="type-meta -mt-3 text-muted">{T.socialSoon}</p>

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
