"use client";

import { Button } from "@/components/ui/Button";
import { CHAT_CONFIG, CHAT_COPY as T } from "@/constants/chat";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import type { ChatMessage } from "@/lib/chat/types";

// Figma M8 / D8 · offer card: 290 wide, padding 16, gap 12, radius 16, card + border.
// Top: "Offer" tag (brand-soft pill, Label/S brand) + expiry/status (Body/S muted) · price (32, ink-strong) +
// "Listed at ₩45,000 · 11% lower" (13 muted) · quoted note (Body/M) · Decline / Counter (Secondary M) + Accept (Primary M).
type Props = {
  message: ChatMessage;
  mine: boolean;
  listingPrice: number;
  now: number;
  busy?: boolean;
  onRespond: (decision: "accepted" | "declined") => void;
  onCounter: () => void;
};

export function offerExpiresAt(createdAt: string) {
  return new Date(createdAt).getTime() + CHAT_CONFIG.offerTtlHours * 3_600_000;
}

export function OfferCard({ message, mine, listingPrice, now, busy, onRespond, onCounter }: Props) {
  const amount = message.offerAmount ?? 0;
  const msLeft = offerExpiresAt(message.createdAt) - now;
  const expired = message.offerStatus === "pending" && msLeft <= 0;
  const pct = listingPrice > 0 ? Math.round((1 - amount / listingPrice) * 100) : 0;
  const status =
    message.offerStatus === "accepted" ? T.accepted : message.offerStatus === "declined" ? T.declined : expired ? T.expired : T.expiresIn(Math.ceil(msLeft / 3_600_000));
  const canRespond = !mine && message.offerStatus === "pending" && !expired;

  return (
    <div className={cn("flex w-[290px] max-w-full flex-col gap-3 rounded-[16px] border border-line bg-card p-4", mine && "self-end")}>
      <div className="flex items-center gap-2">
        <span className="type-label-s rounded-pill bg-brand-soft px-2.5 py-1 text-brand">{T.offerTag}</span>
        <span className={cn("type-body-s", message.offerStatus === "accepted" ? "text-brand" : "text-muted")}>{status}</span>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="type-price-l text-ink-strong">{formatPrice(amount)}</span>
        <span className="type-body-s text-muted">{T.listedAt(formatPrice(listingPrice), pct)}</span>
      </div>
      {message.body && <p className="type-body-m text-ink">“{message.body}”</p>}
      {canRespond && (
        <div className="flex gap-2">
          <Button variant="secondary" size="m" fullWidth disabled={busy} onClick={() => onRespond("declined")}>
            {T.decline}
          </Button>
          <Button variant="secondary" size="m" fullWidth disabled={busy} onClick={onCounter}>
            {T.counter}
          </Button>
          <Button size="m" fullWidth disabled={busy} onClick={() => onRespond("accepted")}>
            {T.accept}
          </Button>
        </div>
      )}
    </div>
  );
}
