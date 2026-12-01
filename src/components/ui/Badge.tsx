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

export function KakaoVerifiedBadge({ className }: { className?: string }) {
  return (
    <span className={cn(base, "bg-kakao text-kakao-ink", className)}>
      <KakaoSymbol />
      Kakao verified
    </span>
  );
}
