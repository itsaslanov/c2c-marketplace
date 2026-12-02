import { cn } from "@/lib/cn";
import { KakaoSymbol } from "./Logo";

// Figma: Badge · Tone = success | info | warning | danger | neutral, plus Badge/Kakao verified.
// Padding 3/8, gap 4, pill, Label/S.
export type BadgeTone = "success" | "info" | "warning" | "danger" | "neutral";

const tones: Record<BadgeTone, string> = {
  success: "bg-cond-new-bg text-cond-new-ink",
  info: "bg-cond-good-bg text-cond-good-ink",
  warning: "bg-cond-fair-bg text-cond-fair-ink",
  danger: "bg-danger-soft text-danger",
  neutral: "bg-surface text-muted",
};

const base = "type-label-s inline-flex items-center gap-1 rounded-pill px-2 py-[3px] whitespace-nowrap";

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  return <span className={cn(base, tones[tone], className)}>{children}</span>;
}

/** Badge/Kakao verified. `short`: the "Verified" pill next to a name on My page (M24, padding 2/6). */
export function KakaoVerifiedBadge({ short = false, className }: { short?: boolean; className?: string }) {
  return (
    <span className={cn(base, "bg-kakao text-kakao-ink", short && "px-1.5 py-0.5", className)}>
      <KakaoSymbol />
      {short ? "Verified" : "Kakao verified"}
    </span>
  );
}
