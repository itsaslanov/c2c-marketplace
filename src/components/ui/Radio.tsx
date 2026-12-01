import { cn } from "@/lib/cn";

// Figma: Radio · Selected = true | false. Row 48 high (padding 12/0), gap 12, Body/M ink.
// The spec doesn't detail the circle; it uses a 20px ring, brand when selected.
type RadioProps = Omit<React.ComponentProps<"input">, "type"> & {
  label: React.ReactNode;
};

export function Radio({ label, className, ...props }: RadioProps) {
  return (
    <label className={cn("flex min-h-12 cursor-pointer items-center gap-3 py-3", className)}>
      <span className="type-body-m flex-1 text-ink">{label}</span>
      <input
        type="radio"
        className={cn(
          "size-5 shrink-0 cursor-pointer appearance-none rounded-full border border-line bg-card transition",
          "checked:border-[6px] checked:border-brand",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
        )}
        {...props}
      />
    </label>
  );
}
