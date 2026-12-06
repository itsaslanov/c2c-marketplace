import { cn } from "@/lib/cn";

// Figma: Button · Type = Primary | Secondary | Tonal (+ Danger for destructive confirms) · Size = M (40) | L (48). Radius 12, gap 8, Label/M.
export type ButtonType = "primary" | "secondary" | "tonal" | "danger";
export type ButtonSize = "m" | "l";

const types: Record<ButtonType, string> = {
  primary: "bg-action text-action-ink hover:brightness-110",
  secondary: "bg-card text-ink border border-line hover:bg-surface",
  tonal: "bg-surface text-ink hover:brightness-95",
  // Not in the Foundations sheet: destructive confirms (e.g. "Delete listing"). Danger token, same shape.
  danger: "bg-danger-solid text-action-ink hover:brightness-110",
};

const sizes: Record<ButtonSize, string> = {
  m: "h-10 px-4",
  l: "h-12 px-6",
};

/** Class names for a button look. Use on <Link> too: <Link className={buttonStyles({ type: "secondary" })}> */
export function buttonStyles({
  type = "primary",
  size = "l",
  fullWidth,
  className,
}: { type?: ButtonType; size?: ButtonSize; fullWidth?: boolean; className?: string } = {}) {
  return cn(
    "type-label-m inline-flex items-center justify-center gap-2 rounded-md transition",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
    "disabled:pointer-events-none disabled:opacity-50",
    types[type],
    sizes[size],
    fullWidth && "w-full",
    className,
  );
}

type ButtonProps = React.ComponentProps<"button"> & {
  /** Figma "Type". */
  variant?: ButtonType;
  size?: ButtonSize;
  fullWidth?: boolean;
};

// HTML `type` defaults to "button" so it never submits a form by accident; pass type="submit" in forms.
export function Button({ variant = "primary", size = "l", fullWidth, type = "button", className, ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ type: variant, size, fullWidth, className })} {...props} />;
}
