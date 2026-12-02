"use client";

import { useEffect, useState, useTransition } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { ResponsiveDialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/config/site";
import { DEAL_COPY as T } from "@/constants/listings";
import { cn } from "@/lib/cn";
import { getBuyerCandidatesAction, markListingSold } from "@/lib/listings/actions";
import type { BuyerCandidate } from "@/lib/listings/deal";

// Figma M26 / D23 · "Who bought it?" sheet: padding 24/24/36/24, gap 16.
// Head (H2 + close) · hint (Body/M muted) · buyer rows (padding 12, gap 12, radius 12; selected = surface):
// avatar 40 + name (Label/M) + last message (Body/S muted) · "Someone outside <app>" (x icon, "No review will be
// requested") · "Mark as sold" (Primary L).
type Props = {
  open: boolean;
  onClose: () => void;
  listingId: string;
  /** Opened from a chat: that chat's buyer is preselected. */
  preselectBuyerId?: string;
  onSold?: () => void;
};

const OUTSIDE = "__outside__";

function Row({ selected, onClick, avatar, title, subtitle }: { selected: boolean; onClick: () => void; avatar: React.ReactNode; title: string; subtitle: string }) {
  return (
    <li>
      <button type="button" onClick={onClick} aria-pressed={selected} className={cn("flex w-full items-center gap-3 rounded-md p-3 text-left", selected ? "bg-surface" : "hover:bg-surface/60")}>
        {avatar}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="type-label-m truncate text-ink-strong">{title}</span>
          <span className="type-body-s truncate text-muted">{subtitle}</span>
        </span>
        {selected && <Icon name="check" size={20} className="text-brand" />}
      </button>
    </li>
  );
}

export function WhoBoughtItSheet({ open, onClose, listingId, preselectBuyerId, onSold }: Props) {
  const [candidates, setCandidates] = useState<BuyerCandidate[] | null>(null);
  const [choice, setChoice] = useState<string | undefined>(preselectBuyerId);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  // Load who chatted about this listing when the sheet opens.
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    getBuyerCandidatesAction(listingId)
      .then((res) => {
        if (cancelled) return;
        if (res.ok) {
          setCandidates(res.candidates);
          if (!preselectBuyerId && res.candidates.length === 0) setChoice(OUTSIDE);
        } else setError(res.error);
      })
      .catch(() => !cancelled && setError("Something went wrong. Try again."));
    return () => {
      cancelled = true;
    };
  }, [open, listingId, preselectBuyerId]);

  const submit = () =>
    startTransition(async () => {
      if (!choice) return;
      setError(undefined);
      const res = await markListingSold(listingId, choice === OUTSIDE ? null : choice).catch(() => null);
      if (res?.ok) {
        onClose();
        onSold?.();
      } else setError(res && !res.ok ? res.error : "Something went wrong. Try again.");
    });

  return (
    <ResponsiveDialog open={open} onClose={onClose} title={T.whoBought}>
      <div className="flex flex-col gap-4">
        <p className="type-body-m text-muted">{T.pickBuyer}</p>
        <ul className="flex max-h-[45vh] flex-col overflow-y-auto *:shrink-0">
          {candidates === null && !error && <li className="type-body-s py-3 text-muted">…</li>}
          {candidates?.length === 0 && <li className="type-body-s py-2 text-muted">{T.noChats}</li>}
          {candidates?.map((c) => (
            <Row
              key={c.buyerId}
              selected={choice === c.buyerId}
              onClick={() => setChoice(c.buyerId)}
              avatar={<Avatar size={40} src={c.avatarUrl} />}
              title={c.name}
              subtitle={c.lastMessage}
            />
          ))}
          <Row
            selected={choice === OUTSIDE}
            onClick={() => setChoice(OUTSIDE)}
            avatar={
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-muted">
                <Icon name="x" size={18} />
              </span>
            }
            title={T.outside(siteConfig.name)}
            subtitle={T.noReview}
          />
        </ul>
        {error && <p className="type-body-s text-danger">{error}</p>}
        <Button fullWidth disabled={!choice || pending} onClick={submit}>
          {pending ? T.marking : T.markSold}
        </Button>
      </div>
    </ResponsiveDialog>
  );
}
