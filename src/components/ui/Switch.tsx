import { cn } from "@/lib/cn";

// Figma: Switch · On = true | false. Track 44×26 pill (on = brand, off = line), knob 20×20, 3px inset.
type SwitchProps = Omit<React.ComponentProps<"input">, "type"> & {
  /** Screen-reader label. Wrap with your own visible text if needed. */
  label: string;
};

export function Switch({ label, className, ...props }: SwitchProps) {
  return (
    <span className={cn("relative inline-flex h-[26px] w-11 shrink-0", className)}>
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        className={cn(
          "peer h-[26px] w-11 cursor-pointer appearance-none rounded-pill bg-line transition checked:bg-action",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
        )}
        {...props}
      />
      <span className="pointer-events-none absolute top-[3px] left-[3px] size-5 rounded-full bg-card shadow-sm transition dark:bg-ink-strong dark:shadow-none peer-checked:translate-x-[18px]" />
    </span>
  );
}
