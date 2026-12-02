import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { KakaoVerifiedBadge } from "@/components/ui/Badge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MY_LISTINGS_COPY as T } from "@/constants/listings";
import { cn } from "@/lib/cn";

// Figma M25 "profile" + "shortcuts" (mobile) and D22 "profile card" (desktop, 320 wide, padding 28, radius 20).
// Mobile: avatar 60 + name (H2) + meta row. Desktop: centered avatar 72 + name + meta.
// Shortcuts: 3 tiles (surface, radius 14, padding 14/12, gap 6): icon + Label/S.
// Name row (gap 6): name + Kakao "Verified" pill when Kakao is linked.
type Props = { userId: string; name: string; image?: string | null; verified?: boolean; soldCount: number; rating?: { average: number | null; count: number }; className?: string };

const shortcuts = (userId: string): Array<{ href: string; label: string; icon: IconName }> => [
  { href: "/me/saved", label: T.shortcuts.saved, icon: "heart" },
  { href: `/users/${userId}`, label: T.shortcuts.reviews, icon: "star" },
  { href: "/me/settings", label: T.shortcuts.settings, icon: "sliders" },
];

export function ProfileSummary({ userId, name, image, verified, soldCount, rating, className }: Props) {
  return (
    <section className={cn("flex flex-col gap-5 lg:gap-4 lg:rounded-lg lg:border lg:border-line lg:bg-card lg:p-7", className)}>
      <div className="flex items-center gap-3.5 lg:flex-col lg:gap-2.5">
        <span className="lg:hidden">
          <Avatar size={60} src={image} />
        </span>
        <span className="hidden lg:block">
          <Avatar size={72} src={image} />
        </span>
        <div className="flex min-w-0 flex-col gap-1 lg:items-center">
          <span className="flex min-w-0 items-center gap-1.5">
            <h2 className="type-h2 truncate text-ink-strong">{name || T.noName}</h2>
            {verified && <KakaoVerifiedBadge short />}
          </span>
          {/* "★ 4.8 (5) · 3 sold" (M25 meta) */}
          <p className="type-body-s text-muted">
            {[rating && rating.count > 0 ? `★ ${(rating.average ?? 0).toFixed(1)} (${rating.count})` : null, T.sold(soldCount)].filter(Boolean).join(" · ")}
          </p>
        </div>
      </div>

      <nav className="flex gap-2.5">
        {shortcuts(userId).map((s) => (
          <Link key={s.label} href={s.href} className="flex flex-1 flex-col items-center gap-1.5 rounded-[14px] bg-surface px-3 py-3.5 text-ink-strong hover:brightness-95">
            <Icon name={s.icon} size={20} />
            <span className="type-label-s">{s.label}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
}
