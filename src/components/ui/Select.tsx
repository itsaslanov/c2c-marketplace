import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// Figma: Select. 52 high, padding 0/16, gap 10, radius 12, border line, Body/M ink + chevron-down.
// Native <select> underneath (keyboard + mobile pickers work for free).
type SelectProps = React.ComponentProps<"select"> & {
  /** Visually hidden label for screen readers when there's no visible label. */
  label?: string;
};

export function Select({ label, className, children, ...props }: SelectProps) {
  return (
    <div className={cn("relative", className)}>
      <select
        aria-label={label}
        className={cn(
          "type-body-m h-[52px] w-full appearance-none rounded-md border border-line bg-card pr-10 pl-4 text-ink outline-none",
          "focus:border-ink-strong",
        )}
        {...props}
      >
        {children}
      </select>
      <Icon name="chevron-down" size={20} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink" />
    </div>
  );
}
