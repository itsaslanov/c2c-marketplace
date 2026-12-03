import { siteConfig } from "@/config/site";
import { TEST_MODE_COPY } from "@/constants/copy";

// Slim strip on top of every page while siteConfig.testMode is on: a pulsing dot + "Test mode",
// a short line on mobile and the full sentence from md up. Not sticky, so it scrolls away.
export function TestModeBanner() {
  if (!siteConfig.testMode) return null;

  return (
    <div role="note" className="bg-inv-bg text-inv-ink">
      <p className="page-container type-meta flex items-center justify-center gap-2 py-1.5 text-center">
        <span aria-hidden className="relative flex size-2 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-star opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex size-2 rounded-full bg-star" />
        </span>
        <span className="font-semibold tracking-wide uppercase">{TEST_MODE_COPY.label}</span>
        <span aria-hidden className="text-inv-muted">·</span>
        <span className="text-inv-muted md:hidden">{TEST_MODE_COPY.short}</span>
        <span className="hidden text-inv-muted md:inline">
          {TEST_MODE_COPY.long.replace("{name}", siteConfig.name)}
        </span>
      </p>
    </div>
  );
}
