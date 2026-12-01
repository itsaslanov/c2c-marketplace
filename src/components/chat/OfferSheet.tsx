"use client";

/* eslint-disable @next/next/no-img-element -- 48px listing thumbnail */
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ResponsiveDialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { CHAT_CONFIG, CHAT_COPY as T } from "@/constants/chat";
import { formatPrice } from "@/lib/format";

// Figma M7 / D7 · Make offer sheet: padding 8/16/28/16, gap 20. Item (48 thumb + title + "Listed at · seller") ·
// "Your offer" amount field (72 high, brand border, ₩ + Price/L) + hint (Body/S brand) · Quick picks (Chips) ·
// "Message to <name>" (Optional) · note (brand-soft, shield-check) · "Send offer" (Primary L).
export type OfferListing = { title: string; price: number; thumbUrl: string | null; sellerName: string };

type Props = {
  open: boolean;
  onClose: () => void;
  listing: OfferListing;
  /** Who receives it (seller for buyer offers, buyer for counters). */
  recipientName: string;
  counter?: boolean;
  onSubmit: (amount: number, note: string) => Promise<string | undefined>; // returns an error message
};

const round1000 = (n: number) => Math.max(1000, Math.round(n / 1000) * 1000);

export function OfferSheet({ open, onClose, listing, recipientName, counter, onSubmit }: Props) {
  const picks = [...new Set([0.95, 0.9, 0.8].map((p) => round1000(listing.price * p)))].filter((a) => a < listing.price);
  const [amount, setAmount] = useState<number | undefined>(picks[1] ?? picks[0]);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();
  const [pending, setPending] = useState(false);

  const pct = amount && listing.price > 0 ? Math.round((1 - amount / listing.price) * 100) : 0;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount) return setError(T.errors.amount);
    setPending(true);
    setError(undefined);
    const err = await onSubmit(amount, note).catch(() => T.errors.generic);
    setPending(false);
    if (err) setError(err);
  }

  return (
    <ResponsiveDialog open={open} onClose={onClose} title={counter ? T.counterOffer : T.makeOffer}>
      <form onSubmit={submit} className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          {listing.thumbUrl ? (
            <img src={listing.thumbUrl} alt="" className="size-12 shrink-0 rounded-sm object-cover" />
          ) : (
            <span className="size-12 shrink-0 rounded-sm bg-surface" />
          )}
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="type-label-m truncate text-ink-strong">{listing.title}</span>
            <span className="type-body-s text-muted">{T.listedBy(formatPrice(listing.price), listing.sellerName)}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="offer-amount" className="type-label-s text-ink-strong">
            {T.yourOffer}
          </label>
          <div className="flex h-[72px] items-center gap-1.5 rounded-md border border-brand bg-card px-5">
            <span className="type-price-l text-muted">₩</span>
            <input
              id="offer-amount"
              inputMode="numeric"
              autoComplete="off"
              value={amount ? amount.toLocaleString("en-US") : ""}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^\d]/g, "");
                setAmount(digits ? Number(digits) : undefined);
              }}
              className="type-price-l h-full min-w-0 flex-1 bg-transparent text-ink-strong outline-none"
            />
          </div>
          {amount !== undefined && <p className="type-body-s text-brand">{pct > 0 ? T.belowListed(pct) : T.aboveListed}</p>}
        </div>

        {picks.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className="type-label-s text-ink-strong">{T.quickPicks}</span>
            <div className="flex flex-wrap gap-2">
              {picks.map((p) => (
                <Chip key={p} selected={amount === p} onClick={() => setAmount(p)}>
                  {formatPrice(p)}
                </Chip>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor="offer-note" className="type-label-s text-ink-strong">
              {T.messageTo(recipientName)}
            </label>
            <span className="type-body-s text-muted">{T.optional}</span>
          </div>
          <input
            id="offer-note"
            value={note}
            maxLength={CHAT_CONFIG.offerNoteMax}
            onChange={(e) => setNote(e.target.value)}
            placeholder={T.notePlaceholder}
            className="type-body-m h-[52px] rounded-sm border border-line bg-card px-4 text-ink-strong outline-none placeholder:text-muted focus:border-ink-strong"
          />
        </div>

        <div className="flex gap-2.5 rounded-md bg-brand-soft p-3 text-ink">
          <Icon name="shield-check" size={20} className="text-brand" />
          <p className="type-body-s">{T.offerNote(recipientName)}</p>
        </div>

        {error && <p className="type-body-s -mt-2 text-danger">{error}</p>}
        <Button type="submit" fullWidth disabled={pending || !amount}>
          {pending ? T.sending : T.sendOffer}
        </Button>
      </form>
    </ResponsiveDialog>
  );
}
