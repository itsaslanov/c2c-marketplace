"use client";

/* eslint-disable @next/next/no-img-element -- 64/72px thumbnails, already resized at upload */
import Link from "next/link";
import { useState, useTransition } from "react";
import { Button, buttonStyles } from "@/components/ui/Button";
import { BottomSheet, Modal } from "@/components/ui/Dialog";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MY_LISTINGS_COPY as T } from "@/constants/listings";
import type { ListingStatus } from "@/generated/prisma/enums";
import { cn } from "@/lib/cn";
import { formatListingPrice } from "@/lib/format";
import { deleteListing, setListingStatus } from "@/lib/listings/actions";
import { WhoBoughtItSheet } from "@/components/listing/WhoBoughtItSheet";

// Figma M25 / D22 "my listing" row: padding 14/0, gap 14, bottom border.
// Thumbnail 64 (mobile) / 72 (desktop), radius 10 · title Label/M · price Price/M · meta.
// Mobile: "more" icon → bottom sheet (M25): item header + actions list (rows 14/0, gap 14, Body/L).
// Desktop: "Edit" + status button (Secondary M) + more (40, border, radius 12) → modal with the same list.
export type MyListingRowData = { id: string; title: string; price: number; status: ListingStatus; meta: string; thumbUrl: string | null; reviewed: boolean };

type Action = { key: string; label: string; icon: IconName; danger?: boolean; run: () => void };

export function MyListingRow({ listing }: { listing: MyListingRowData }) {
  const [open, setOpen] = useState<"sheet" | "modal" | null>(null);
  const [whoBought, setWhoBought] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string>();
  const [copied, setCopied] = useState(false);
  const [pending, startTransition] = useTransition();

  const close = () => {
    setOpen(null);
    setConfirmDelete(false);
    setError(undefined);
  };

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>) =>
    startTransition(async () => {
      const res = await fn();
      if (res.ok) close();
      else setError(res.error);
    });

  const setStatus = (status: ListingStatus) => run(() => setListingStatus(listing.id, status));
  // "Mark as sold" asks who bought it (Figma M26) instead of changing the status directly.
  const openWhoBought = () => {
    close();
    setWhoBought(true);
  };

  async function share() {
    const url = `${window.location.origin}/listings/${listing.id}`;
    if (navigator.share) await navigator.share({ url, title: listing.title }).catch(() => {});
    else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  // Status-dependent actions (M25 sheet order: Edit · Reserved · Sold · Share · Delete).
  // A reviewed sale is final (the server refuses it too), so it gets no status actions, only a note.
  const editHref = `/listings/${listing.id}/edit`;
  const locked = listing.status === "sold" && listing.reviewed;
  const statusActions: Action[] = locked
    ? []
    : listing.status === "active"
      ? [
          { key: "reserve", label: T.markReserved, icon: "clock", run: () => setStatus("reserved") },
          { key: "sold", label: T.markSold, icon: "check", run: openWhoBought },
        ]
      : listing.status === "reserved"
        ? [
            { key: "active", label: T.markActive, icon: "tag", run: () => setStatus("active") },
            { key: "sold", label: T.markSold, icon: "check", run: openWhoBought },
          ]
        : [{ key: "active", label: T.markActive, icon: "tag", run: () => setStatus("active") }];
  const actions: Action[] = [
    ...statusActions,
    { key: "share", label: copied ? T.linkCopied : T.share, icon: copied ? "check" : "share", run: share },
    { key: "delete", label: T.delete, icon: "trash", danger: true, run: () => setConfirmDelete(true) },
  ];

  // Desktop row shows the first status action as a button (D22: "Mark as reserved").
  const primaryStatus = statusActions[0];

  const dialogBody = confirmDelete ? (
    <div className="flex flex-col gap-4">
      <p className="type-body-m text-muted">{T.deleteConfirmText}</p>
      <div className="flex gap-3">
        <Button variant="secondary" fullWidth onClick={() => setConfirmDelete(false)} disabled={pending}>
          {T.cancel}
        </Button>
        <Button variant="danger" fullWidth onClick={() => run(() => deleteListing(listing.id))} disabled={pending}>
          {T.deleteConfirm}
        </Button>
      </div>
      {error && <p className="type-body-s text-danger">{error}</p>}
    </div>
  ) : (
    <div className="flex flex-col gap-4">
      {/* Sheet header (M25): thumbnail 48 + title + price */}
      <div className="flex items-center gap-3">
        <Thumb url={listing.thumbUrl} className="size-12" />
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="type-label-m truncate text-ink-strong">{listing.title}</span>
          <span className="type-body-s text-muted">{formatListingPrice(listing.price)}</span>
        </div>
      </div>
      {locked && (
        <p className="type-body-s flex items-center gap-2 text-muted">
          <Icon name="star" size={16} />
          {T.reviewedLocked}
        </p>
      )}
      <ul className="flex flex-col">
        {listing.status !== "sold" && (
          <li className="border-b border-line">
            <Link href={editHref} className="flex items-center gap-3.5 py-3.5 text-ink-strong">
              <Icon name="pencil" />
              <span className="type-body-l">{T.editListing}</span>
            </Link>
          </li>
        )}
        {actions.map((a, i) => (
          <li key={a.key} className={cn(i < actions.length - 1 && "border-b border-line")}>
            <button
              type="button"
              onClick={a.run}
              disabled={pending}
              className={cn("flex w-full items-center gap-3.5 py-3.5 text-left disabled:opacity-50", a.danger ? "text-danger" : "text-ink-strong")}
            >
              <Icon name={a.icon} />
              <span className="type-body-l">{a.label}</span>
            </button>
          </li>
        ))}
      </ul>
      {error && <p className="type-body-s text-danger">{error}</p>}
    </div>
  );

  const dialogTitle = confirmDelete ? T.deleteConfirmTitle : T.actionsTitle;

  return (
    <li className="flex items-center gap-3.5 border-b border-line py-3.5">
      <Link href={`/listings/${listing.id}`} className="flex min-w-0 flex-1 items-center gap-3.5">
        <Thumb url={listing.thumbUrl} className="size-16 lg:size-[72px]" />
        <div className="flex min-w-0 flex-col gap-1">
          <span className="type-label-m truncate text-ink-strong">{listing.title}</span>
          <span className="type-price-m text-ink-strong">{formatListingPrice(listing.price)}</span>
          <span className="type-meta text-muted">{listing.meta}</span>
        </div>
      </Link>

      {/* Mobile: more → sheet */}
      <button type="button" onClick={() => setOpen("sheet")} className="-mr-2 flex size-11 shrink-0 items-center justify-center text-ink lg:hidden">
        <Icon name="more" label={T.more} />
      </button>

      {/* Desktop: Edit · status · more → modal */}
      <div className="hidden shrink-0 items-center gap-2 lg:flex">
        {listing.status !== "sold" && (
          <Link href={editHref} className={buttonStyles({ type: "secondary", size: "m" })}>
            {T.edit}
          </Link>
        )}
        {locked && <span className="type-body-s text-muted">{T.reviewedNote}</span>}
        {primaryStatus && (
          <Button variant="secondary" size="m" onClick={primaryStatus.run} disabled={pending}>
            {primaryStatus.label}
          </Button>
        )}
        <button
          type="button"
          onClick={() => setOpen("modal")}
          className="flex size-10 items-center justify-center rounded-md border border-line bg-card text-ink hover:bg-surface"
        >
          <Icon name="more" size={20} label={T.more} />
        </button>
      </div>

      <WhoBoughtItSheet key={String(whoBought)} open={whoBought} onClose={() => setWhoBought(false)} listingId={listing.id} />
      <BottomSheet open={open === "sheet"} onClose={close} title={dialogTitle}>
        {dialogBody}
      </BottomSheet>
      <Modal open={open === "modal"} onClose={close} title={dialogTitle}>
        {dialogBody}
      </Modal>
    </li>
  );
}

function Thumb({ url, className }: { url: string | null; className?: string }) {
  return url ? (
    <img src={url} alt="" className={cn("shrink-0 rounded-[10px] bg-surface object-cover", className)} />
  ) : (
    <span className={cn("flex shrink-0 items-center justify-center rounded-[10px] bg-surface text-muted", className)}>
      <Icon name="image" size={20} />
    </span>
  );
}
