import { HOME_COPY } from "@/constants/copy";

// Figma D1 "page head": padding 48/120/40/120, gap 12. Meta muted · Display/L ink-strong · Body/L muted.
// The headline is the page's only <h1>: visible on desktop, screen-reader-only on mobile (M1 shows its own headline).
export function DesktopPageHead() {
  return (
    <div className="page-container flex flex-col gap-3 lg:pt-12 lg:pb-10">
      <p className="type-meta hidden text-muted lg:block">{HOME_COPY.eyebrow}</p>
      <h1 className="type-display-l text-ink-strong max-lg:sr-only">{HOME_COPY.headline}</h1>
      <p className="type-body-l hidden text-muted lg:block">{HOME_COPY.intro}</p>
    </div>
  );
}
