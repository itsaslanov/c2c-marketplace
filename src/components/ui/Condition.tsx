import { CONDITIONS, type ConditionLevel } from "@/constants/condition";
import { cn } from "@/lib/cn";

// Figma: Condition · Level = New | Good | Fair | For parts.
// One-colour 4-dot meter (gap 3) + label (Label/S ink-strong), gap 6.
export function Condition({ level, className }: { level: ConditionLevel; className?: string }) {
  const { label, dots } = CONDITIONS[level];
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="flex gap-[3px]" role="img" aria-label={`Condition ${dots} of 4`}>
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={cn("size-1.5 rounded-full", i <= dots ? "bg-brand" : "bg-line")} />
        ))}
      </span>
      <span className="type-label-s text-ink-strong">{label}</span>
    </span>
  );
}
