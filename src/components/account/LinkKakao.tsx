"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";
import { SocialButton } from "@/components/ui/SocialButton";
import { siteConfig } from "@/config/site";
import { LINK_KAKAO_COPY as T } from "@/constants/auth";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/cn";

// ?error=<code> after a failed link round trip (Better Auth OAuth codes). Server snapshot: none.
const noopSubscribe = () => () => {};
const readError = () => new URLSearchParams(window.location.search).get("error");

function linkErrorMessage(code: string) {
  return (Object.hasOwn(T.errors, code) && T.errors[code]) || T.errors.generic;
}

/** Starts the Kakao link round trip; returns to `returnTo` (with ?error=… on failure). */
export function useLinkKakao(returnTo: string) {
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState<string>();
  const callbackError = useSyncExternalStore(noopSubscribe, readError, () => null);

  async function link() {
    setRedirecting(true);
    setError(undefined);
    const { error } = await authClient.linkSocial({ provider: "kakao", callbackURL: returnTo, errorCallbackURL: returnTo });
    if (error) {
      setRedirecting(false);
      setError(T.errors.generic);
    }
  }

  return { link, redirecting, error: error ?? (callbackError ? linkErrorMessage(callbackError) : undefined) };
}

// Figma M17 (sheet) / D16 (modal 440, padding 36, radius 20), gap 20: icon (56 circle, brand-soft, shield-check) ·
// heading (H1 + Body/M muted, gap 8) · 3 benefits (check + Body/M, gap 10, list gap 12) · Kakao button · "Not now".
// Shown on the sell page in place of the form (as a card, not over the home feed as in the design).
export function LinkKakaoCard({ returnTo, className }: { returnTo: string; className?: string }) {
  const { link, redirecting, error } = useLinkKakao(returnTo);
  return (
    <section className={cn("flex flex-col gap-5 bg-card px-6 pt-7 pb-9 lg:rounded-lg lg:p-9", className)}>
      <span className="flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Icon name="shield-check" size={28} />
      </span>
      <div className="flex flex-col gap-2">
        <h2 className="type-h1 text-ink-strong">{T.title}</h2>
        <p className="type-body-m text-muted">{T.intro(siteConfig.name)}</p>
      </div>
      <ul className="flex flex-col gap-3">
        {T.benefits.map((b) => (
          <li key={b} className="type-body-m flex items-center gap-2.5 text-ink">
            <Icon name="check" size={20} className="shrink-0 text-brand" />
            {b}
          </li>
        ))}
      </ul>
      <SocialButton provider="kakao" disabled={redirecting} onClick={link}>
        {redirecting ? T.redirecting : T.link}
      </SocialButton>
      {error && (
        <p role="alert" className="type-body-s -mt-2 text-danger">
          {error}
        </p>
      )}
      <Link href="/" className="type-label-m self-center text-muted hover:text-ink">
        {T.notNow}
      </Link>
    </section>
  );
}
