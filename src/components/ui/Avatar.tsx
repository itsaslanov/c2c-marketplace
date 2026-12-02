import Image from "next/image";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// Figma: Avatar · Size = 32 | 48 | 72 (SellerRow 44, top nav 36, My page 60, settings 76 / 88, onboarding 80). Surface circle with the user icon when no photo.
// No initials, ever (CLAUDE.md). unoptimized: avatars are uploaded as small WebP (max 512px), served as-is.
export type AvatarSize = 32 | 36 | 40 | 44 | 48 | 60 | 64 | 72 | 76 | 80 | 88;

const iconSize: Record<AvatarSize, number> = { 32: 16, 36: 18, 40: 20, 44: 22, 48: 24, 60: 28, 64: 30, 72: 32, 76: 32, 80: 32, 88: 36 };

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
        <Image unoptimized src={src} alt={alt} fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <Icon name="user" size={iconSize[size]} />
      )}
    </span>
  );
}
