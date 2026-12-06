"use client";

import { useTheme } from "next-themes";
import { useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { THEME_COPY, THEME_OPTIONS, type ThemeValue } from "@/constants/copy";
import { cn } from "@/lib/cn";
import { useMounted } from "@/lib/use-mounted";

// Settings → Preferences → Appearance: segmented control [System | Light | Dark].
// A radiogroup with roving tabindex: Tab enters on the selected option, arrow keys move + select.
// Until mounted the saved theme is unknown (it lives in localStorage), so nothing is selected yet;
// the control keeps its size, so there's no layout jump and no hydration mismatch.
export function ThemeSwitch({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const current: ThemeValue | null = mounted ? ((theme as ThemeValue | undefined) ?? "system") : null;

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + THEME_OPTIONS.length) % THEME_OPTIONS.length;
    setTheme(THEME_OPTIONS[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={THEME_COPY.appearance}
      className={cn("grid grid-cols-3 gap-1 rounded-md bg-surface p-1", className)}
    >
      {THEME_OPTIONS.map((o, i) => {
        const selected = current === o.value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            // Before mount nothing is checked: keep the first option tabbable.
            tabIndex={selected || (current === null && i === 0) ? 0 : -1}
            disabled={!mounted}
            onClick={() => setTheme(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "type-label-m flex h-10 items-center justify-center gap-1.5 rounded-sm transition-colors",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
              selected ? "border border-line bg-card text-ink-strong" : "text-muted hover:text-ink",
            )}
          >
            <Icon name={o.icon} size={18} />
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
