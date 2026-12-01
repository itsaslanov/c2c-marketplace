import Link from "next/link";
import { cn } from "@/lib/cn";

// Figma: Tab · Selected = true | false. Padding 4/0/12/0.
// Selected: Label/M ink-strong + bottom border ink-strong. Not selected: Body/M muted.
// Tabs are links (each tab is its own URL, e.g. ?tab=reviews) so they work without JS.
export function Tabs({ className, children }: { className?: string; children: React.ReactNode }) {
  return <nav className={cn("flex gap-6 border-b border-line", className)}>{children}</nav>;
}

export function Tab({
  href,
  selected = false,
  count,
  children,
}: {
  href: string;
  selected?: boolean;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={selected ? "page" : undefined}
      className={cn(
        "-mb-px border-b-2 pt-1 pb-3 transition",
        selected ? "type-label-m border-ink-strong text-ink-strong" : "type-body-m border-transparent text-muted hover:text-ink",
      )}
    >
      {children}
      {count !== undefined && ` ${count}`}
    </Link>
  );
}
