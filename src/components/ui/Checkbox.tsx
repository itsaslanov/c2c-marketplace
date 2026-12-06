import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// Figma: Checkbox · Checked = true | false. Box radius 6; checked = brand + check icon.
// size "m" (Foundations): 20px box, Body/M ink, gap 10.
// size "l" (D1 filter sidebar): 22px box, Label/M ink-strong, gap 12, row 44 high.
type CheckboxProps = Omit<React.ComponentProps<"input">, "type" | "size"> & {
  label: React.ReactNode;
  size?: "m" | "l";
};

export function Checkbox({ label, size = "m", className, ...props }: CheckboxProps) {
  const large = size === "l";
  return (
    <label className={cn("inline-flex cursor-pointer items-center", large ? "min-h-11 gap-3" : "gap-2.5", className)}>
      <span className={cn("relative flex shrink-0", large ? "size-[22px]" : "size-5")}>
        <input
          type="checkbox"
          className={cn(
            "peer size-full cursor-pointer appearance-none rounded-[6px] border border-line bg-card transition",
            "checked:border-action checked:bg-action",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
          )}
          {...props}
        />
        <Icon
          name="check"
          size={large ? 16 : 14}
          className="pointer-events-none absolute inset-0 m-auto text-action-ink opacity-0 peer-checked:opacity-100"
        />
      </span>
      <span className={large ? "type-label-m text-ink-strong" : "type-body-m text-ink"}>{label}</span>
    </label>
  );
}
