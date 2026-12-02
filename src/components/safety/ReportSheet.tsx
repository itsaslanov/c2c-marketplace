"use client";

import { useState, useTransition } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { ResponsiveDialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { Radio } from "@/components/ui/Radio";
import { REPORT_COPY as T, REPORT_LIMITS, REPORT_REASONS, type ReportKind } from "@/constants/reports";
import { submitReport } from "@/lib/safety/actions";

// Figma M11 "Report user" / M12 "Report listing" sheet (D10 / D11 modal): padding 24/16/28/16, gap 20.
// Subject (user only: surface card, avatar 44 + name + "Member since · area") · "Why…?" (Label/M) + reasons
// (rows 48, border between) · "Tell us what happened" (Optional, textarea 88) · "Also block <name>" (user only,
// 22px checkbox + hint) · note (brand-soft, shield-check) · "Submit report" (Primary L).
// Message reports (M9 menu): same sheet, the subject card quotes the message, reasons from REPORT_REASONS.message.
type Props = {
  open: boolean;
  onClose: () => void;
  kind: ReportKind;
  /** Listing id, user id, or a message's seq (as a string). */
  targetId: string;
  /** The person (user / message report) or seller (listing report). */
  person: { name: string; avatarUrl?: string | null; sub?: string };
  /** Message reports: the reported text, shown in the subject card. */
  quote?: string;
};

const TITLES = { user: T.reportUser, listing: T.reportListing, message: T.reportMessage } as const;

export function ReportSheet({ open, onClose, kind, targetId, person, quote }: Props) {
  // User and message reports are about a person: subject card, "Also block", person-specific texts.
  const aboutPerson = kind !== "listing";
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [alsoBlock, setAlsoBlock] = useState(false);
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason) return setError(T.pickReason);
    startTransition(async () => {
      setError(undefined);
      const res = await submitReport({ kind, targetId, reason, details, alsoBlock: aboutPerson && alsoBlock }).catch(() => null);
      if (res?.ok) setSent(true);
      else setError(res && !res.ok ? res.error : T.errors.generic);
    });
  };

  return (
    <ResponsiveDialog open={open} onClose={onClose} title={TITLES[kind]}>
      {sent ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
            <Icon name="check" size={26} />
          </span>
          <h3 className="type-h3 text-ink-strong">{T.thanksTitle}</h3>
          <p className="type-body-m text-muted">{T.thanksText}</p>
          <Button fullWidth onClick={onClose}>
            {T.done}
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} className="flex max-h-[75vh] flex-col gap-5 overflow-y-auto *:shrink-0">
          {aboutPerson && (
            <div className="flex items-center gap-3 rounded-md bg-surface p-3">
              <Avatar size={44} src={person.avatarUrl} />
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="type-label-m truncate text-ink-strong">{person.name}</span>
                {quote ? (
                  <span className="type-body-s line-clamp-2 text-ink">“{quote}”</span>
                ) : (
                  person.sub && <span className="type-body-s text-muted">{person.sub}</span>
                )}
              </div>
            </div>
          )}

          <fieldset className="flex flex-col">
            <legend className="type-label-m mb-1 text-ink-strong">{kind === "user" ? T.whyUser(person.name) : kind === "message" ? T.whyMessage : T.whyListing}</legend>
            {REPORT_REASONS[kind].map((r, i) => (
              <Radio
                key={r.slug}
                name="report-reason"
                value={r.slug}
                label={r.label}
                checked={reason === r.slug}
                onChange={() => setReason(r.slug)}
                className={i > 0 ? "border-t border-line" : undefined}
              />
            ))}
          </fieldset>

          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between">
              <label htmlFor="report-details" className="type-label-s text-ink-strong">
                {T.tellUs}
              </label>
              <span className="type-body-s text-muted">{T.optional}</span>
            </div>
            <textarea
              id="report-details"
              value={details}
              maxLength={REPORT_LIMITS.detailsMax}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={aboutPerson ? T.userPlaceholder : T.listingPlaceholder}
              className="type-body-m h-[88px] resize-none rounded-sm border border-line bg-card px-4 py-3 text-ink-strong outline-none placeholder:text-muted focus:border-ink-strong"
            />
          </div>

          {aboutPerson && (
            <div className="flex flex-col gap-0.5">
              <Checkbox size="l" label={T.alsoBlock(person.name)} checked={alsoBlock} onChange={(e) => setAlsoBlock(e.target.checked)} />
              <p className="type-body-s pl-[34px] text-muted">{T.blockHint}</p>
            </div>
          )}

          <div className="flex gap-2.5 rounded-md bg-brand-soft p-3 text-ink">
            <Icon name="shield-check" size={20} className="text-brand" />
            <p className="type-body-s">{aboutPerson ? T.noteUser(person.name) : T.noteListing}</p>
          </div>

          {error && <p className="type-body-s -mt-2 text-danger">{error}</p>}
          <Button type="submit" fullWidth disabled={pending}>
            {pending ? T.submitting : T.submit}
          </Button>
        </form>
      )}
    </ResponsiveDialog>
  );
}
