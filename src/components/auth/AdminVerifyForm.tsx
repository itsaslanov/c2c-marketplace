"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { CodeInput } from "@/components/ui/CodeInput";
import { ADMIN_VERIFY_COPY as T } from "@/constants/auth";
import { sendAdminStepUpCode, verifyAdminStepUpCode } from "@/lib/admin/step-up-actions";

// /admin-verify: "Send code" → 6 digits (same CodeInput as the login code screen) → back to the admin page.
export function AdminVerifyForm({ email, next }: { email: string; next: string }) {
  const router = useRouter();
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [pending, start] = useTransition();

  const send = () =>
    start(async () => {
      setError(undefined);
      setCode("");
      const res = await sendAdminStepUpCode().catch(() => null);
      if (res?.ok) setSent(true);
      else setError(res?.error ?? T.errors.sendFailed);
    });

  const verify = (otp = code) =>
    start(async () => {
      setError(undefined);
      const res = await verifyAdminStepUpCode(otp).catch(() => null);
      if (res?.ok) {
        router.replace(next);
        router.refresh();
        return;
      }
      setCode("");
      setError(res?.error ?? T.errors.sendFailed);
    });

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="type-h1 text-ink-strong">{T.title}</h1>
        <p className="type-body-m text-muted">{sent ? T.sentTo(email) : T.intro(email)}</p>
      </div>

      {sent ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            verify();
          }}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-2">
            <CodeInput value={code} onChange={setCode} onComplete={(v) => verify(v)} autoFocus disabled={pending} />
            {error && (
              <p role="alert" className="type-body-s text-danger">
                {error}
              </p>
            )}
          </div>
          <button type="button" onClick={send} disabled={pending} className="type-body-s self-start text-ink-strong underline-offset-2 hover:underline disabled:opacity-50">
            {T.resend}
          </button>
          <Button type="submit" fullWidth disabled={pending || code.length !== 6}>
            {pending ? T.verifying : T.verify}
          </Button>
        </form>
      ) : (
        <div className="flex flex-col gap-2">
          <Button fullWidth onClick={send} disabled={pending}>
            {pending ? T.sending : T.send}
          </Button>
          {error && (
            <p role="alert" className="type-body-s text-danger">
              {error}
            </p>
          )}
        </div>
      )}
    </>
  );
}
