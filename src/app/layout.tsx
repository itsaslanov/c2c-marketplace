import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { TitleKeeper } from "@/components/layout/TitleKeeper";
import { siteConfig } from "@/config/site";
import { siteUrl } from "@/lib/site-url";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

// Funnel Sans: body + UI. Funnel Display: headings + prices. Both variable fonts.
const funnelSans = Funnel_Sans({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
});

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
});

// metadataBase turns relative URLs (canonical, og:url) into absolute ones. Pages extend openGraph with their own fields.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { siteName: siteConfig.name, type: "website", locale: "en_US" },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${funnelSans.variable} ${funnelDisplay.variable} h-full`}
      // next-themes sets class="dark" on <html> before hydration; this silences only that attribute diff.
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          {children}
          <TitleKeeper />
        </ThemeProvider>
      </body>
    </html>
  );
}
