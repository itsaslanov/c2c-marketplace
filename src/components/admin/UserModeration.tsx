"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { ADMIN_COPY as T } from "@/constants/admin";
import { moderateUser } from "@/lib/admin/actions";
import type { ModerationReason } from "@/constants/moderation";
import { ReasonPicker } from "./ReasonPicker";

type Move = "warn" | "suspend" | "ban" | "lift";

// A5 profile actions. Which buttons show depends on the current status:
// active → Warn · Suspend 7 days · Ban   warned → Suspend · Ban · Lift   suspended / banned → Lift · Warn (· Ban if timed).
export function UserModeration({ userId, status, banned }: { userId: string; status: "active" | "warned" | "suspended"; banned: boolean }) {
  const [note, setNote] = useState("");
  const [reason, setReason] = useState<ModerationReason | null>(null);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, start] = useTransition();

  const act = (move: Move) => {
    if (move === "ban" && !window.confirm(T.confirmBan)) return;
    setError("");
    setDone(false);
    start(async () => {
      const res = await moderateUser(userId, move, note, reason);
      if (!res.ok) return setError(res.error);
      setNote("");
      setReason(null);
      setDone(true);
    });
  };

  const moves: Move[] =
    status === "active" ? ["warn", "suspend"] : status === "warned" ? ["suspend", "lift"] : banned ? ["lift"] : ["lift", "warn"];
  const label: Record<Move, string> = { warn: T.warn, suspend: T.suspend, ban: T.ban, lift: status === "warned" ? T.clearWarning : banned ? T.liftBan : T.lift };

  return (
    <div className="flex flex-col gap-2">
      {moves.some((m) => m !== "lift") && <ReasonPicker value={reason} onChange={setReason} disabled={pending} />}
      <textarea
        value={note}
        maxLength={500}
        onChange={(e) => setNote(e.target.value)}
        aria-label={T.internalNote}
        placeholder={T.internalHint}
        className="type-body-s h-[72px] resize-none rounded-md border border-line bg-card px-3.5 py-3 text-ink-strong outline-none placeholder:text-muted focus:border-ink-strong"
      />
      {moves.map((m) => (
        <Button key={m} variant="secondary" size="m" fullWidth disabled={pending} onClick={() => act(m)}>
          {label[m]}
        </Button>
      ))}
      {!banned && (
        <button type="button" disabled={pending} onClick={() => act("ban")} className="type-label-m self-center py-1 text-danger hover:underline disabled:opacity-50">
          {T.ban}
        </button>
      )}
      {error && <p className="type-body-s text-danger">{error}</p>}
      {done && !error && <p className="type-body-s text-muted">{T.done}</p>}
    </div>
  );
}
