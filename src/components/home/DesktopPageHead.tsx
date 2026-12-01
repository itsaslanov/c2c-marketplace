import { HOME_COPY } from "@/constants/copy";

// Figma D1 "page head": padding 48/120/40/120, gap 12. Meta muted · Display/L ink-strong · Body/L muted.
export function DesktopPageHead() {
  return (
    <div className="page-container hidden flex-col gap-3 pt-12 pb-10 lg:flex">
      <p className="type-meta text-muted">{HOME_COPY.eyebrow}</p>
      <h1 className="type-display-l text-ink-strong">{HOME_COPY.headline}</h1>
      <p className="type-body-l text-muted">{HOME_COPY.intro}</p>
    </div>
  );
}
