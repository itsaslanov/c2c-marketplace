"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

// Figma: CodeDigit · State = empty | filled | active (48×56 sheet, 40×56 on M15), radius 12, digit Heading/H2.
// CodeInput = <CodeInput length={6} />: one real <input> laid over the boxes, so paste,
// iOS/Android "one-time-code" autofill and backspace all work natively.

export function CodeDigit({ digit, state }: { digit?: string; state: "empty" | "filled" | "active" }) {
  return (
    <span
      className={cn(
        "type-h2 flex h-14 w-10 items-center justify-center rounded-md border bg-card text-ink-strong sm:w-12",
        state === "active" ? "border-ink-strong" : "border-line",
      )}
    >
      {digit}
    </span>
  );
}

type CodeInputProps = {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  /** Called once all digits are entered. */
  onComplete?: (value: string) => void;
  name?: string;
  label?: string;
  autoFocus?: boolean;
  disabled?: boolean;
};

export function CodeInput({
  length = 6,
  value,
  onChange,
  onComplete,
  name,
  label = "Verification code",
  autoFocus,
  disabled,
}: CodeInputProps) {
  const id = useId();
  const [focused, setFocused] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const next = e.target.value.replace(/\D/g, "").slice(0, length);
    onChange(next);
    if (next.length === length) onComplete?.(next);
  }

  return (
    <div className="relative inline-flex gap-2">
      {Array.from({ length }, (_, i) => {
        const isActive = focused && (i === value.length || (i === length - 1 && value.length === length));
        return <CodeDigit key={i} digit={value[i]} state={isActive ? "active" : value[i] ? "filled" : "empty"} />;
      })}
      <input
        id={id}
        name={name}
        aria-label={label}
        value={value}
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]*"
        maxLength={length}
        autoFocus={autoFocus}
        disabled={disabled}
        className="absolute inset-0 cursor-text text-transparent caret-transparent opacity-0"
      />
    </div>
  );
}
