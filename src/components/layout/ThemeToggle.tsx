"use client";

import { useTheme } from "next-themes";
import { Icon } from "@/components/ui/Icon";
import { THEME_COPY } from "@/constants/copy";
import { useMounted } from "@/lib/use-mounted";

// Desktop nav: one click flips light ↔ dark (saved as an explicit choice; Settings → Appearance
// brings back "System"). Shows the theme you'd switch TO: moon in light, sun in dark.
// Until mounted the resolved theme is unknown: an empty button of the same size holds the spot.
const box = "flex size-11 items-center justify-center rounded-full text-ink hover:bg-surface";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) return <span className={box} aria-hidden="true" />;

  const dark = resolvedTheme === "dark";
  const label = dark ? THEME_COPY.toLight : THEME_COPY.toDark;
  return (
    <button type="button" onClick={() => setTheme(dark ? "light" : "dark")} className={box} title={label}>
      <Icon name={dark ? "sun" : "moon"} label={label} />
    </button>
  );
}
