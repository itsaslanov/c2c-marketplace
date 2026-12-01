"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { LISTING_COPY as T } from "@/constants/listings";
import { cn } from "@/lib/cn";

// M2 "About this item": long descriptions are clamped on mobile with "Show more" (Label/S + chevron).
// Desktop (D2) shows the full text.
const LONG = 280;

export function ShowMoreText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > LONG;

  return (
    <>
      <p className={cn("type-body-m whitespace-pre-line text-ink lg:type-body-l lg:line-clamp-none", long && !open && "line-clamp-5")}>{text}</p>
      {long && (
        <button type="button" onClick={() => setOpen((o) => !o)} className="flex items-center gap-1 self-start text-ink-strong lg:hidden">
          <span className="type-label-s">{open ? T.showLess : T.showMore}</span>
          <Icon name="chevron-down" size={16} className={cn("transition", open && "rotate-180")} />
        </button>
      )}
    </>
  );
}
