import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { SavedSkeleton } from "@/components/loading/skeletons";
import { feedGridClass } from "@/components/home/grid";
import { buttonStyles } from "@/components/ui/Button";
import { chipStyles } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { ListingCard } from "@/components/ui/ListingCard";
import { FEED_EAGER_CARDS } from "@/constants/feed";
import { SAVED_COPY as T } from "@/constants/listings";
import { getSavedListings } from "@/lib/favorites/saved";
import { toCard } from "@/lib/listings/feed";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Saved" };

// Saved items: Figma M30 (mobile) + D28 (desktop); empty state M36.
// Header "Saved" (H1) · filter chips Available / Sold (gap 8) · grid (gap 12 mobile / 24 desktop).
export default function SavedPage({ searchParams }: PageProps<"/me/saved">) {
  return (
    <Suspense fallback={<SavedSkeleton />}>
      <Saved searchParams={searchParams} />
    </Suspense>
  );
}

async function Saved({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser("/me/saved");
  const show = (await searchParams).show === "sold" ? "sold" : "available";
  await connection(); // "2h" times use the current time

  const rows = await getSavedListings(user.id, show);
  const now = new Date();
  const savedIds = new Set(rows.map((r) => r.id)); // everything here is saved
  const cards = rows.map((r) => toCard(r, now, savedIds, user.id));

  return (
    <div className="flex flex-col gap-4 px-5 pt-3 pb-8 lg:page-container lg:gap-5 lg:pt-10 lg:pb-24">
      <h1 className="type-h1 text-ink-strong">{T.title}</h1>

      <nav className="flex gap-2">
        <Link href="/me/saved" className={chipStyles({ variant: "filter", selected: show === "available" })}>
          {T.available}
        </Link>
        <Link href="/me/saved?show=sold" className={chipStyles({ variant: "filter", selected: show === "sold" })}>
          {T.sold}
        </Link>
      </nav>

      {cards.length > 0 ? (
        <div className={feedGridClass}>
          {cards.map((c, i) => (
            <ListingCard key={c.id} href={`/listings/${c.id}`} eager={i < FEED_EAGER_CARDS} {...c} />
          ))}
        </div>
      ) : (
        // M36 empty state: padding 80/8/40/8, gap 14, centered: 72 circle (surface) + heart, H2, Body/M muted, Primary M.
        <div className="flex flex-col items-center gap-3.5 px-2 pt-20 pb-10 text-center">
          <span className="flex size-[72px] items-center justify-center rounded-full bg-surface text-ink">
            <Icon name="heart" size={28} />
          </span>
          <h2 className="type-h2 text-ink-strong">{T.emptyTitle}</h2>
          <p className="type-body-m max-w-sm text-muted">{show === "sold" ? T.emptySold : T.emptyText}</p>
          <Link href="/" className={buttonStyles({ size: "m" })}>
            {T.browse}
          </Link>
        </div>
      )}
    </div>
  );
}
