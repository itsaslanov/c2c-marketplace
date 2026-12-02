"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { ResponsiveDialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { REPORT_COPY as T, type ReportKind } from "@/constants/reports";
import { blockUser, unblockUser } from "@/lib/safety/actions";
import { ReportSheet } from "./ReportSheet";

type Person = { id: string; name: string; avatarUrl?: string | null; sub?: string };

/** "Report this listing" / "Report this user" link (M2, M13: flag + Body/S muted). Logged-out → login. */
export function ReportLink({ kind, targetId, person, loggedIn }: { kind: ReportKind; targetId: string; person: Person; loggedIn: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => (loggedIn ? setOpen(true) : router.push(`/login?next=${encodeURIComponent(window.location.pathname)}`))}
        className="type-body-s flex items-center gap-1.5 self-start text-muted hover:text-ink"
      >
        <Icon name="flag" size={16} />
        {kind === "user" ? T.reportUserLink : T.reportListing}
      </button>
      <ReportSheet key={String(open)} open={open} onClose={() => setOpen(false)} kind={kind} targetId={targetId} person={person} />
    </>
  );
}

/** Block (with a confirm) / Unblock. variant "link" = Body/S muted text; "button" = Secondary M. */
export function BlockToggle({ person, blocked, variant = "link", onChange }: { person: Person; blocked: boolean; variant?: "link" | "button"; onChange?: (blocked: boolean) => void }) {
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, next: boolean) =>
    startTransition(async () => {
      setError(undefined);
      const res = await fn().catch(() => null);
      if (res?.ok) {
        setConfirm(false);
        onChange?.(next);
      } else setError(res?.error ?? T.errors.generic);
    });

  const label = blocked ? T.unblock(person.name) : T.block(person.name);
  const onClick = () => (blocked ? run(() => unblockUser(person.id), false) : setConfirm(true));

  return (
    <>
      {variant === "button" ? (
        <Button variant="secondary" size="m" disabled={pending} onClick={onClick}>
          {label}
        </Button>
      ) : (
        <button type="button" disabled={pending} onClick={onClick} className="type-body-s flex items-center gap-1.5 self-start text-muted hover:text-ink">
          <Icon name="x" size={16} />
          {label}
        </button>
      )}
      {error && !confirm && <p className="type-body-s text-danger">{error}</p>}
      <ResponsiveDialog open={confirm} onClose={() => setConfirm(false)} title={T.blockTitle(person.name)}>
        <div className="flex flex-col gap-4">
          <p className="type-body-m text-muted">{T.blockText}</p>
          {error && <p className="type-body-s text-danger">{error}</p>}
          <div className="flex gap-3">
            <Button variant="secondary" fullWidth onClick={() => setConfirm(false)} disabled={pending}>
              {T.cancel}
            </Button>
            <Button variant="danger" fullWidth onClick={() => run(() => blockUser(person.id), true)} disabled={pending}>
              {T.blockConfirm}
            </Button>
          </div>
        </div>
      </ResponsiveDialog>
    </>
  );
}

/** Chat header "more" (M3 btn/more): Report <name> · Block / Unblock <name>. */
export function ChatMoreMenu({ person, blocked, onBlockedChange }: { person: Person; blocked: boolean; onBlockedChange: (b: boolean) => void }) {
  const [menu, setMenu] = useState(false);
  const [report, setReport] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMenu(true)} className="flex size-11 items-center justify-center text-ink">
        <Icon name="more" label={T.more} />
      </button>
      <ResponsiveDialog open={menu} onClose={() => setMenu(false)} title={person.name}>
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              setMenu(false);
              setReport(true);
            }}
            className="type-body-l flex items-center gap-3.5 border-b border-line py-3.5 text-left text-ink-strong"
          >
            <Icon name="flag" />
            {T.reportUser}
          </button>
          <BlockToggle
            person={person}
            blocked={blocked}
            variant="button"
            onChange={(b) => {
              setMenu(false);
              onBlockedChange(b);
            }}
          />
        </div>
      </ResponsiveDialog>
      <ReportSheet key={String(report)} open={report} onClose={() => setReport(false)} kind="user" targetId={person.id} person={person} />
    </>
  );
}
