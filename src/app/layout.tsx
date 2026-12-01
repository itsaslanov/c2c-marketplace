import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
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

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${funnelSans.variable} ${funnelDisplay.variable} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
