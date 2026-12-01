import { cn } from "@/lib/cn";

// Figma: Chip · State = Default | Selected. Height 36, padding 0/16, pill, Label/S.

/** Class names for a chip. Use on <Link> for filter chips that change the URL. */
export function chipStyles({ selected = false, className }: { selected?: boolean; className?: string } = {}) {
  return cn(
    "type-label-s inline-flex h-9 shrink-0 items-center justify-center rounded-pill px-4 whitespace-nowrap transition",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
    selected ? "bg-brand text-action-ink" : "bg-surface text-ink hover:brightness-95",
    className,
  );
}

type ChipProps = React.ComponentProps<"button"> & {
  selected?: boolean;
};

export function Chip({ selected = false, className, ...props }: ChipProps) {
  return <button type="button" aria-pressed={selected} className={chipStyles({ selected, className })} {...props} />;
}
