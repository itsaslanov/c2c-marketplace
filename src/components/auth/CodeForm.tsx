"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { CodeInput } from "@/components/ui/CodeInput";
import { Icon } from "@/components/ui/Icon";
import { AUTH_COPY as T, EMAIL_CODE, LOGIN_EMAIL_STORAGE_KEY } from "@/constants/auth";
import { authClient } from "@/lib/auth-client";
import { safeReturnTo } from "@/lib/return-to";
import { authErrorMessage } from "./auth-errors";

// Figma M15 / D14 · Email code. Column gap 20:
// heading (H1 + "We sent a 6-digit code to …" Body/M muted) · 6 CodeDigits (gap 8) ·
// meta row (Body/S: "Resend code in 0:24" muted … "Change email" ink) · "Verify" (Primary L).

// The email typed on /login lives in sessionStorage (not the URL). Read it without a hydration mismatch:
// the server snapshot is `undefined` ("not known yet"), the browser returns the value or null.
const noopSubscribe = () => () => {};
const readEmail = () => sessionStorage.getItem(LOGIN_EMAIL_STORAGE_KEY);

export function CodeForm() {
  const router = useRouter();
  const email = useSyncExternalStore(noopSubscribe, readEmail, () => undefined);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [notice, setNotice] = useState<string>();
  const [verifying, setVerifying] = useState(false);
  const [cooldown, setCooldown] = useState<number>(EMAIL_CODE.resendCooldownSeconds);

  const search = () => window.location.search; // keeps ?next=… when going back

  // Opened directly (no email from the previous step): start at /login.
  useEffect(() => {
    if (email === null) router.replace(`/login${search()}`);
  }, [email, router]);

  // "Resend code in 0:24" countdown.
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function verify(otp = code) {
    if (!email || otp.length !== EMAIL_CODE.length || verifying) return;
    setVerifying(true);
    setError(undefined);
    setNotice(undefined);
    // A thrown request (server crash, network) must not leave the screen stuck on "Verifying…".
    const result = await authClient.signIn.emailOtp({ email, otp }).catch(() => null);
    if (!result || result.error) {
      setVerifying(false);
      setCode("");
      return setError(result?.error ? authErrorMessage(result.error) : T.errors.generic);
    }
    const { data } = result;
    sessionStorage.removeItem(LOGIN_EMAIL_STORAGE_KEY);
    const next = safeReturnTo(new URLSearchParams(search()).get("next"));
    // Scheduled for deletion → restore screen. Onboarding not finished (no name or terms not accepted) → M16.
    const user = data?.user as
      | { name?: string; termsAcceptedAt?: string | Date | null; deletionRequestedAt?: string | Date | null }
      | undefined;
    if (user?.deletionRequestedAt) router.replace("/account/restore");
    else router.replace(user && !(user.name && user.termsAcceptedAt) ? `/onboarding?next=${encodeURIComponent(next)}` : next);
    router.refresh(); // server components re-render with the new session
  }

  async function resend() {
    if (!email) return;
    setError(undefined);
    setNotice(undefined);
    setCode("");
    setVerifying(false); // a new code replaces the old one; any pending verify is moot
    const result = await authClient.emailOtp.sendVerificationOtp({ email, type: "sign-in" }).catch(() => null);
    if (!result || result.error) return setError(result?.error ? authErrorMessage(result.error, T.errors.sendFailed) : T.errors.sendFailed);
    setNotice(T.resent);
    setCooldown(EMAIL_CODE.resendCooldownSeconds);
  }

  return (
    <>
      {/* Mobile back arrow (M15). Desktop has "Back" in the top nav (D14). */}
      <Link href={`/login${email !== undefined ? search() : ""}`} className="-mt-2 -ml-2.5 flex size-11 items-center justify-center text-ink lg:hidden">
        <Icon name="chevron-left" label={T.back} />
      </Link>

      <div className="flex flex-col gap-2">
        <h1 className="type-h1 text-ink-strong">{T.checkEmail}</h1>
        <p className="type-body-m min-h-[22px] text-muted">{email ? T.sentTo(email) : ""}</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void verify();
        }}
        className="flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <CodeInput
            value={code}
            onChange={(v) => {
              setCode(v);
              if (error) setError(undefined);
            }}
            onComplete={(v) => void verify(v)}
            autoFocus
            disabled={verifying}
          />
          {error && (
            <p role="alert" className="type-body-s text-danger">
              {error}
            </p>
          )}
          {notice && !error && <p className="type-body-s text-brand">{notice}</p>}
        </div>

        <div className="flex items-center justify-between">
          {cooldown > 0 ? (
            <span className="type-body-s text-muted" aria-live="polite">
              {T.resendIn(cooldown)}
            </span>
          ) : (
            <button type="button" onClick={resend} className="type-body-s text-ink-strong underline-offset-2 hover:underline">
              {T.resend}
            </button>
          )}
          <Link href={`/login${email !== undefined ? search() : ""}`} className="type-body-s text-ink hover:underline">
            {T.changeEmail}
          </Link>
        </div>

        <Button type="submit" fullWidth disabled={verifying || code.length !== EMAIL_CODE.length}>
          {verifying ? T.verifying : T.verify}
        </Button>
      </form>
    </>
  );
}
