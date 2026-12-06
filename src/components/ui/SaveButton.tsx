"use client";

import { useRouter } from "next/navigation";
import { useCallback, useMemo, useSyncExternalStore, useTransition } from "react";
import { setSaved } from "@/lib/favorites/actions";
import { getSaveState, setSaveState, subscribeSaveState, type SaveState } from "@/lib/favorites/save-store";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// The heart (save) button. Updates instantly, then confirms with the server; rolls back on error.
// All buttons for the same listing share one state (src/lib/favorites/save-store.ts).
// A failed request (network) rolls back and shows "tap to try again"; retrying is safe because the
// action sets the DESIRED state, so a request that did commit just gets confirmed.
// Logged-out visitors go to /login and come back to this page.
// variant "card":  ListingCard price row (16px heart + count, Meta muted; Figma "like" pad 2/0/2/4, gap 4)
// variant "round": 40px white circle on the listing photo (M2 gallery "btn/heart")
// variant "box":   48px bordered square next to "Chat with seller" (D2 "btn/heart")
type Props = {
  listingId: string;
  initialSaved: boolean;
  initialCount: number;
  variant?: "card" | "round" | "box";
  /** Own listing: show the count only, no button. */
  disabled?: boolean;
  className?: string;
};

export function SaveButton({ listingId, initialSaved, initialCount, variant = "card", disabled, className }: Props) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const initial = useMemo<SaveState>(() => ({ saved: initialSaved, count: initialCount }), [initialSaved, initialCount]);
  const subscribe = useCallback((notify: () => void) => subscribeSaveState(listingId, notify), [listingId]);
  const { saved, count, failed } = useSyncExternalStore(subscribe, () => getSaveState(listingId) ?? initial, () => initial);

  function onClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const before = { saved, count };
    const next = !saved;
    setSaveState(listingId, { saved: next, count: Math.max(0, count + (next ? 1 : -1)) });

    startTransition(async () => {
      try {
        const res = await setSaved(listingId, next);
        if (res.ok) {
          setSaveState(listingId, { saved: res.saved, count: res.count });
          return;
        }
        setSaveState(listingId, before); // roll back
        if (res.error === "login") router.push(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
      } catch {
        setSaveState(listingId, { ...before, failed: true }); // network error: roll back, offer a retry
      }
    });
  }

  const label = failed ? "Couldn't save. Tap to try again." : saved ? "Remove from saved" : "Save";
  const heart = <Icon name="heart" size={variant === "card" ? 16 : 20} filled={saved} className={saved ? "text-danger" : undefined} />;

  if (variant === "card") {
    const content = (
      <>
        {heart}
        <span className="type-meta">{count}</span>
      </>
    );
    return disabled ? (
      <span className={cn("flex items-center gap-1 py-0.5 pl-1 text-muted", className)}>{content}</span>
    ) : (
      <button type="button" onClick={onClick} aria-pressed={saved} aria-label={label} title={failed ? label : undefined} className={cn("-my-2 -mr-2 flex items-center gap-1 py-2.5 pr-2 pl-1", failed ? "text-danger" : "text-muted", className)}>
        {content}
      </button>
    );
  }

  if (disabled) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      aria-label={label}
      title={failed ? label : undefined}
      className={cn(
        "flex shrink-0 items-center justify-center",
        failed ? "text-danger" : "text-ink",
        variant === "round" ? "size-10 rounded-full bg-card shadow-sm dark:shadow-none dark:ring-1 dark:ring-line" : "size-12 rounded-md border border-line bg-card hover:bg-surface",
        className,
      )}
    >
      {heart}
    </button>
  );
}
