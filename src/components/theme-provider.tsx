"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// next-themes: puts class="dark" on <html> before the first paint (inline script, so no flash),
// follows the OS until the user picks Light or Dark in Settings, and saves that choice in localStorage.
// disableTransitionOnChange: colours switch at once instead of animating every transition-colors element.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemesProvider>
  );
}
