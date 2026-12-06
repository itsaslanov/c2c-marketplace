import Image from "next/image";
import Link from "next/link";
import type { ConditionLevel } from "@/constants/condition";
import { cn } from "@/lib/cn";
import { formatListingPrice } from "@/lib/format";
import { Condition } from "./Condition";
import { Icon } from "./Icon";
import { SaveButton } from "./SaveButton";

// Figma: ListingCard · Size = Mobile (173) | Desktop (210) · Status = Available | Reserved.
// Width comes from the grid column; photo keeps the 4:5 ratio of both sizes (173×216, 210×262).
// The whole card is clickable through an invisible link stretched over it; the heart is a separate
// button above that link (a button can't live inside a link).
type ListingCardProps = {
  href: string;
  title: string;
  price: number;
  condition: ConditionLevel;
  /** e.g. "Mapo-gu · 2h" */
  meta: string;
  likes: number;
  /** For the heart. Without it the count is shown read-only (e.g. design showcase). */
  id?: string;
  /** Has the viewer saved it? */
  saved?: boolean;
  /** Viewer's own listing: count only, no heart button. */
  own?: boolean;
  photoUrl?: string | null;
  /** Cards visible without scrolling (first row): load the photo right away instead of lazily. */
  eager?: boolean;
  /** "sold" only appears on the Saved page (the feed hides sold listings). */
  status?: "available" | "reserved" | "sold";
  className?: string;
};

export function ListingCard({
  href,
  title,
  price,
  condition,
  meta,
  likes,
  id,
  saved = false,
  own = false,
  photoUrl,
  status = "available",
  eager = false,
  className,
}: ListingCardProps) {
  const reserved = status === "reserved";
  const sold = status === "sold";

  return (
    <article className={cn("group relative flex flex-col gap-3", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface">
        {photoUrl ? (
          <Image
            // Storage photos are already small WebP thumbnails (compressed in the browser): serve as-is.
            unoptimized
            src={photoUrl}
            alt={title}
            fill
            sizes="(min-width: 1440px) 210px, 50vw"
            loading={eager ? "eager" : "lazy"}
            className="object-cover transition group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            <Icon name="image" />
          </div>
        )}
        {(reserved || sold) && (
          <span
            className={cn(
              "absolute top-2 left-2 rounded-pill px-2.5 py-[5px] text-[13px] leading-4 font-semibold",
              sold ? "bg-ink-strong text-card" : "bg-action text-action-ink",
            )}
          >
            {sold ? "Sold" : "Reserved"}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="type-label-m line-clamp-2 text-ink-strong">
          {/* Stretched link: its ::after covers the whole card. */}
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {title}
          </Link>
        </h3>
        <div className="flex items-center gap-2">
          <span className={cn("type-price-m", reserved || sold ? "text-muted" : "text-ink-strong")}>{formatListingPrice(price)}</span>
          {id ? (
            <SaveButton listingId={id} initialSaved={saved} initialCount={likes} disabled={own} className="relative z-10 ml-auto" />
          ) : (
            <span className="ml-auto flex items-center gap-1 py-0.5 pl-1 text-muted">
              <Icon name="heart" size={16} />
              <span className="type-meta">{likes}</span>
            </span>
          )}
        </div>
        <Condition level={condition} />
        <span className="type-meta text-muted">{meta}</span>
      </div>
    </article>
  );
}
