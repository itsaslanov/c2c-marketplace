import Image from "next/image";
import Link from "next/link";
import type { ConditionLevel } from "@/constants/condition";
import { cn } from "@/lib/cn";
import { formatListingPrice } from "@/lib/format";
import { Condition } from "./Condition";
import { Icon } from "./Icon";

// Figma: ListingCard · Size = Mobile (173) | Desktop (210) · Status = Available | Reserved.
// Width comes from the grid column; photo keeps the 4:5 ratio of both sizes (173×216, 210×262).
type ListingCardProps = {
  href: string;
  title: string;
  price: number;
  condition: ConditionLevel;
  /** e.g. "Mapo-gu · 2h" */
  meta: string;
  likes: number;
  photoUrl?: string | null;
  /** Cards visible without scrolling (first row): load the photo right away instead of lazily. */
  eager?: boolean;
  status?: "available" | "reserved";
  className?: string;
};

export function ListingCard({
  href,
  title,
  price,
  condition,
  meta,
  likes,
  photoUrl,
  status = "available",
  eager = false,
  className,
}: ListingCardProps) {
  const reserved = status === "reserved";

  return (
    <Link href={href} className={cn("group flex flex-col gap-3", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface">
        {photoUrl ? (
          <Image
            src={photoUrl}
            alt=""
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
        {reserved && (
          <span className="absolute top-2 left-2 rounded-pill bg-brand px-2.5 py-[5px] text-[13px] leading-4 font-semibold text-action-ink">
            Reserved
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="type-label-m line-clamp-2 text-ink-strong">{title}</h3>
        <div className="flex items-center gap-2">
          <span className={cn("type-price-m", reserved ? "text-muted" : "text-ink-strong")}>{formatListingPrice(price)}</span>
          <span className="ml-auto flex items-center gap-1 py-0.5 pl-1 text-muted">
            <Icon name="heart" size={16} />
            <span className="type-meta">{likes}</span>
          </span>
        </div>
        <Condition level={condition} />
        <span className="type-meta text-muted">{meta}</span>
      </div>
    </Link>
  );
}
