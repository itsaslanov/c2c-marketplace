import Image from "next/image";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// Figma: Avatar · Size = 32 | 48 | 72 (SellerRow uses 44, desktop top nav 36). Surface circle with the user icon when no photo.
// No initials, ever (CLAUDE.md). Remote photo hosts must be in images.remotePatterns (next.config.ts).
export type AvatarSize = 32 | 36 | 44 | 48 | 72;

const iconSize: Record<AvatarSize, number> = { 32: 16, 36: 18, 44: 22, 48: 24, 72: 32 };

export function Avatar({
  size = 48,
  src,
  alt = "",
  className,
}: {
  size?: AvatarSize;
  src?: string | null;
  alt?: string;
  className?: string;
}) {
  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface text-muted", className)}
      style={{ width: size, height: size }}
    >
      {src ? (
        <Image src={src} alt={alt} fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <Icon name="user" size={iconSize[size]} />
      )}
    </span>
  );
}
