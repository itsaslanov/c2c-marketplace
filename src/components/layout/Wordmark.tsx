import Link from "next/link";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

// Logo: kiwi icon (inline SVG) + the brand name as real text (H2, lowercase), so it stays sharp,
// costs no download, and follows siteConfig.name if the brand changes.
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("type-h2 flex shrink-0 items-center gap-2 text-ink-strong lowercase", className)}>
      <BrandIcon size={28} />
      {siteConfig.name}
    </Link>
  );
}
