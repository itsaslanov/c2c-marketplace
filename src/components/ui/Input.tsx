import { cn } from "@/lib/cn";

// Figma: Input · State = default | focused | error.
// Label (Label/S ink-strong) · gap 8 · field 52 high, padding 0/16, radius 12, Body/M · helper/error Body/S.
// "focused" is the CSS :focus state; "error" comes from the `error` prop.
type InputProps = React.ComponentProps<"input"> & {
  label: string;
  helper?: string;
  error?: string;
};

export function Input({ label, helper, error, id, name, className, ...props }: InputProps) {
  const inputId = id ?? name;
  const hintId = inputId ? `${inputId}-hint` : undefined;
  const hint = error ?? helper;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={inputId} className="type-label-s text-ink-strong">
        {label}
      </label>
      <input
        id={inputId}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint ? hintId : undefined}
        className={cn(
          "type-body-m h-[52px] w-full rounded-md border bg-card px-4 text-ink-strong outline-none transition",
          "placeholder:text-muted focus:border-ink-strong",
          error ? "border-danger focus:border-danger" : "border-line",
        )}
        {...props}
      />
      {hint && (
        <p id={hintId} className={cn("type-body-s", error ? "text-danger" : "text-muted")}>
          {hint}
        </p>
      )}
    </div>
  );
}
