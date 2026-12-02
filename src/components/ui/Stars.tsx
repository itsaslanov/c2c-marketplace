import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// Star rating display (Figma M5 / M6 / D12 "stars": row, gap 2; filled = star colour, empty = line).
// Rounds to the nearest whole star. Screen readers get "4 out of 5 stars".
export function Stars({ rating, size = 16, className }: { rating: number; size?: number; className?: string }) {
  const filled = Math.round(rating);
  return (
    <span className={cn("inline-flex gap-0.5", className)} role="img" aria-label={`${filled} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" size={size} filled={i <= filled} className={i <= filled ? "text-star" : "text-line"} />
      ))}
    </span>
  );
}
