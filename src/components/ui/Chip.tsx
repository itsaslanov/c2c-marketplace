import { cn } from "@/lib/cn";

// Figma: Chip · State = Default | Selected. Height 36, padding 0/16, pill, Label/S.

// variant "filter" (M30 / D28 Saved, M31 Search): padding 8/14, selected = ink-strong fill, otherwise card + line border.
/** Class names for a chip. Use on <Link> for filter chips that change the URL. */
export function chipStyles({ selected = false, variant = "category", className }: { selected?: boolean; variant?: "category" | "filter"; className?: string } = {}) {
  return cn(
    "type-label-s inline-flex shrink-0 items-center justify-center gap-1.5 rounded-pill whitespace-nowrap transition",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
    variant === "category"
      ? cn("h-9 px-4", selected ? "bg-action text-action-ink" : "bg-surface text-ink hover:brightness-95")
      : cn("border px-3.5 py-2", selected ? "border-ink-strong bg-ink-strong text-card" : "border-line bg-card text-ink-strong hover:bg-surface"),
    className,
  );
}

type ChipProps = React.ComponentProps<"button"> & {
  selected?: boolean;
};

export function Chip({ selected = false, className, ...props }: ChipProps) {
  return <button type="button" aria-pressed={selected} className={chipStyles({ selected, className })} {...props} />;
}
