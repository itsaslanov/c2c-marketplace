import { LOADING_COPY } from "@/constants/copy";
import { cn } from "@/lib/cn";

// Loading placeholder block: a pulsing surface shape where content will appear.
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-sm bg-surface", className)} />;
}

/** Wraps a page-shaped skeleton: marks it busy and gives screen readers one "Loading…" label. */
export function SkeletonRegion({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div aria-busy="true" className={className}>
      <span className="sr-only" role="status">
        {LOADING_COPY.label}
      </span>
      {children}
    </div>
  );
}
