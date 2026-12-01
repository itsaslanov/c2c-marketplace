"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { SORT_OPTIONS, type SortValue } from "@/constants/feed";
import { feedHref, type FeedFilters } from "@/lib/listings/filters";

// Figma D1 "sort": "Newest first" Label/S ink + chevron-down, gap 6.
// A native <select> sits invisibly on top, so keyboard and screen readers get a real dropdown.
export function SortMenu({ filters, basePath = "/" }: { filters: FeedFilters; basePath?: string }) {
  const router = useRouter();
  const current = SORT_OPTIONS.find((o) => o.value === filters.sort) ?? SORT_OPTIONS[0];

  return (
    <label className="relative flex cursor-pointer items-center gap-1.5 text-ink">
      <span className="type-label-s">{current.label}</span>
      <Icon name="chevron-down" size={16} />
      <select
        aria-label="Sort by"
        value={filters.sort}
        onChange={(e) => router.push(feedHref({ ...filters, sort: e.target.value as SortValue }, basePath), { scroll: false })}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
