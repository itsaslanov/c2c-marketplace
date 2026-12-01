// Human-readable bits of the active filters, for the search chips (M31) and the desktop summary line (D26).
// Plain module (no "use client"), so server and client code can both use it.
import { areaFilterLabel } from "@/constants/areas";
import { CATEGORIES } from "@/constants/categories";
import { CONDITIONS, type ConditionLevel } from "@/constants/condition";
import { SEARCH_COPY } from "@/constants/copy";
import { formatPrice } from "@/lib/format";
import type { FeedFilters } from "@/lib/listings/filters";

const LEVELS = Object.keys(CONDITIONS) as ConditionLevel[]; // best → worst

export function conditionSummary(conditions: ConditionLevel[]) {
  if (conditions.length === 0) return undefined;
  const sorted = LEVELS.filter((l) => conditions.includes(l));
  // "New + Good" = everything from the top down to Good → "Good or better" (Figma M31 chip).
  if (sorted.length === 2 && sorted[0] === "new" && sorted[1] === "good") return SEARCH_COPY.goodOrBetter;
  return sorted.map((l) => CONDITIONS[l].label).join(", ");
}

export function priceSummary(min?: number, max?: number) {
  if (min === undefined && max === undefined) return undefined;
  if (min !== undefined && max !== undefined) return `${formatPrice(min)}–${formatPrice(max)}`;
  return min !== undefined ? `From ${formatPrice(min)}` : `Up to ${formatPrice(max!)}`;
}

/** Active filter labels, in display order (search chips). */
export function activeFilterLabels(f: FeedFilters) {
  return [
    f.category ? CATEGORIES.find((c) => c.slug === f.category)?.label : undefined,
    conditionSummary(f.conditions),
    priceSummary(f.minPrice, f.maxPrice),
    f.city ? areaFilterLabel(f.city, f.district) : undefined,
  ].filter((x): x is string => !!x);
}

/** D26 summary line: "Furniture · Good or better · All of Korea" (area always shown). */
export function filterSummaryLine(f: FeedFilters) {
  return [
    f.category ? CATEGORIES.find((c) => c.slug === f.category)?.label : undefined,
    conditionSummary(f.conditions),
    priceSummary(f.minPrice, f.maxPrice),
    areaFilterLabel(f.city, f.district),
  ]
    .filter(Boolean)
    .join(" · ");
}
