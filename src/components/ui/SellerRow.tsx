import Link from "next/link";
import { cn } from "@/lib/cn";
import { Avatar } from "./Avatar";
import { Icon } from "./Icon";

// Figma: SellerRow. Avatar 44 + name (Label/M ink-strong) + verified icon,
// meta row: star + "4.9 (23) · 18 sales · Seoul" (Body/S muted), chevron-right. No box, no dividers.
type SellerRowProps = {
  href: string;
  name: string;
  avatarUrl?: string | null;
  verified?: boolean;
  rating?: number | null;
  reviewCount: number;
  salesCount: number;
  area: string;
  className?: string;
};

export function SellerRow({
  href,
  name,
  avatarUrl,
  verified,
  rating,
  reviewCount,
  salesCount,
  area,
  className,
}: SellerRowProps) {
  const ratingText = rating != null && reviewCount > 0 ? `${rating.toFixed(1)} (${reviewCount}) · ` : "";

  return (
    <Link href={href} className={cn("flex items-center gap-3 py-1", className)}>
      <Avatar size={44} src={avatarUrl} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center gap-1.5">
          <span className="type-label-m truncate text-ink-strong">{name}</span>
          {verified && <Icon name="verified" size={16} className="text-brand" label="Verified seller" />}
        </span>
        <span className="flex items-center gap-1">
          {ratingText && <Icon name="star" size={14} filled className="text-star" />}
          <span className="type-body-s truncate text-muted">
            {ratingText}
            {salesCount} sales · {area}
          </span>
        </span>
      </div>
      <Icon name="chevron-right" size={20} className="text-muted" />
    </Link>
  );
}
