"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CHAT_COPY } from "@/constants/chat";
import { LISTING_COPY } from "@/constants/listings";
import { makeOffer } from "@/lib/chat/actions";
import { OfferSheet, type OfferListing } from "./OfferSheet";

// "Make offer" (Label/M brand) next to the price on a listing (M2 / D2). Opens the offer sheet (M7 / D7);
// sending creates the chat (if needed) with the offer as its message, then opens that chat.
export function MakeOfferButton({ listingId, listing }: { listingId: string; listing: OfferListing }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function submit(amount: number, note: string) {
    const res = await makeOffer({ listingId, amount, note, clientId: crypto.randomUUID() });
    if (res.ok) {
      router.push(`/chat/${res.roomId}`);
      return;
    }
    if (res.error === CHAT_COPY.errors.login) {
      router.push(`/login?next=${encodeURIComponent(`/listings/${listingId}`)}`);
      return;
    }
    return res.error;
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="type-label-m text-brand hover:underline">
        {LISTING_COPY.makeOffer}
      </button>
      <OfferSheet key={String(open)} open={open} onClose={() => setOpen(false)} listing={listing} recipientName={listing.sellerName} onSubmit={submit} />
    </>
  );
}
