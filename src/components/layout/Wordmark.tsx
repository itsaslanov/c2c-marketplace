import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

// Text logo: lowercase brand name in Heading/H2 ink-strong (Figma "bozor").
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("type-h2 shrink-0 text-ink-strong lowercase", className)}>
      <img src="logo.png" className="w-[90px]" alt="kiwi" />
    </Link>
  );
}
