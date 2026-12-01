"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { safeReturnTo } from "@/lib/return-to";
import { EMAIL_CODE } from "@/constants/auth";

// Test-mode login page. Real UI comes from Figma later.
export default function LoginPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function sendCode(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await authClient.emailOtp.sendVerificationOtp({ email, type: "sign-in" });
    setLoading(false);
    if (error) return setError(error.message ?? "Could not send the code.");
    setStep("code");
  }

  async function verifyCode(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await authClient.signIn.emailOtp({ email, otp: code });
    setLoading(false);
    if (error) return setError(error.message ?? "Wrong or expired code.");
    // Came from a protected page (proxy adds ?next=…)? Go back there.
    const next = new URLSearchParams(window.location.search).get("next");
    if (next) router.replace(safeReturnTo(next));
  }

  if (isPending) return <div className="space-y-4">Loading…</div>;

  if (session) {
    return (
      <div className="space-y-4">
        <p>
          Signed in as <b>{session.user.email}</b>
        </p>
        <p className="text-sm text-muted">
          role: {session.user.role} · status: {session.user.status}
        </p>
        <button className="rounded border px-4 py-2" onClick={() => authClient.signOut()}>
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Log in</h1>

      {step === "email" ? (
        <form onSubmit={sendCode} className="space-y-3">
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border px-3 py-2"
          />
          <button disabled={loading} className="w-full rounded bg-action px-4 py-2 text-action-ink disabled:opacity-50">
            {loading ? "Sending…" : "Send code"}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyCode} className="space-y-3">
          <p className="text-sm">
            We sent a {EMAIL_CODE.length}-digit code to <b>{email}</b>.
          </p>
          <input
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            maxLength={EMAIL_CODE.length}
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className="w-full rounded border px-3 py-2 tracking-widest"
          />
          <button disabled={loading} className="w-full rounded bg-action px-4 py-2 text-action-ink disabled:opacity-50">
            {loading ? "Checking…" : "Log in"}
          </button>
          <button type="button" className="text-sm underline" onClick={() => setStep("email")}>
            Use a different email
          </button>
        </form>
      )}

      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
}
