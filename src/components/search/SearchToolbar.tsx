"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { chipStyles } from "@/components/ui/Chip";
import { ResponsiveDialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { areaFilterLabel } from "@/constants/areas";
import { CATEGORIES } from "@/constants/categories";
import { CONDITIONS, type ConditionLevel } from "@/constants/condition";
import { FILTER_COPY, HOME_COPY, SEARCH_COPY as T } from "@/constants/copy";
import { SORT_OPTIONS, type SortValue } from "@/constants/feed";
import { cn } from "@/lib/cn";
import { feedHref, type FeedFilters } from "@/lib/listings/filters";
import { AreaPicker } from "./AreaPicker";
import { activeFilterLabels } from "./filter-summary";

// Figma M31 "filters" chip row (gap 8): "Filters N" (sliders icon) · active filters (selected style) · "Newest ▾".
// "Filters" and the active chips open the M32 sheet; the sort chip is a native <select>.
// M32 sheet: padding 24/24/32/24, gap 20; groups (title Label/M, gap 10): Category, Price, Condition, Area, Sort by;
// actions: "Reset" (Label/M) … "Show results" (Primary L). Changes apply only on "Show results".

const chip = (selected: boolean) => chipStyles({ variant: "filter", selected });

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="type-label-m text-ink-strong">{title}</h3>
      {children}
    </div>
  );
}

const priceField =
  "type-body-m h-12 w-full min-w-0 rounded-md border border-line bg-card px-3.5 text-ink-strong outline-none placeholder:text-muted focus:border-ink-strong";

export function SearchToolbar({ filters, loggedIn }: { filters: FeedFilters; loggedIn: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [areaOpen, setAreaOpen] = useState(false);
  const [draft, setDraft] = useState<FeedFilters>(filters);

  const labels = activeFilterLabels(filters);
  const sortLabel = SORT_OPTIONS.find((o) => o.value === filters.sort)?.label ?? SORT_OPTIONS[0].label;
  const go = (f: FeedFilters) => router.push(feedHref(f, "/search"), { scroll: false });

  const openSheet = () => {
    setDraft(filters);
    setOpen(true);
  };
  const toggleCondition = (level: ConditionLevel) =>
    setDraft((d) => ({ ...d, conditions: d.conditions.includes(level) ? d.conditions.filter((c) => c !== level) : [...d.conditions, level] }));
  const toPrice = (v: string) => {
    const digits = v.replace(/[^\d]/g, "");
    return digits ? Number(digits) : undefined;
  };

  return (
    <>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:hidden">
        <button type="button" onClick={openSheet} className={cn(chip(false), "px-3")}>
          <Icon name="sliders" size={16} />
          {T.filters}
          {labels.length > 0 && ` ${labels.length}`}
        </button>
        {labels.map((l) => (
          <button key={l} type="button" onClick={openSheet} className={chip(true)}>
            {l}
          </button>
        ))}
        <label className={cn(chip(false), "relative")}>
          {sortLabel} ▾
          <select
            aria-label={T.sortBy}
            value={filters.sort}
            onChange={(e) => go({ ...filters, sort: e.target.value as SortValue })}
            className="absolute inset-0 cursor-pointer opacity-0"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ResponsiveDialog open={open} onClose={() => setOpen(false)} title={T.filters}>
        <div className="flex max-h-[70vh] flex-col gap-5 overflow-y-auto *:shrink-0">
          <Group title={FILTER_COPY.category}>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setDraft((d) => ({ ...d, category: undefined }))} className={chip(!draft.category)}>
                {HOME_COPY.allCategoriesChip}
              </button>
              {CATEGORIES.map((c) => (
                <button key={c.slug} type="button" onClick={() => setDraft((d) => ({ ...d, category: c.slug }))} className={chip(draft.category === c.slug)}>
                  {c.label}
                </button>
              ))}
            </div>
          </Group>

          <Group title={FILTER_COPY.price}>
            <div className="flex gap-2.5">
              <input
                inputMode="numeric"
                aria-label="Minimum price in won"
                placeholder={FILTER_COPY.priceMin}
                value={draft.minPrice ?? ""}
                onChange={(e) => setDraft((d) => ({ ...d, minPrice: toPrice(e.target.value) }))}
                className={priceField}
              />
              <input
                inputMode="numeric"
                aria-label="Maximum price in won"
                placeholder={FILTER_COPY.priceMax}
                value={draft.maxPrice ?? ""}
                onChange={(e) => setDraft((d) => ({ ...d, maxPrice: toPrice(e.target.value) }))}
                className={priceField}
              />
            </div>
          </Group>

          <Group title={FILTER_COPY.condition}>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(CONDITIONS) as ConditionLevel[]).map((level) => (
                <button key={level} type="button" aria-pressed={draft.conditions.includes(level)} onClick={() => toggleCondition(level)} className={chip(draft.conditions.includes(level))}>
                  {CONDITIONS[level].label}
                </button>
              ))}
            </div>
          </Group>

          <Group title={T.area}>
            <button type="button" onClick={() => setAreaOpen(true)} className="flex h-12 items-center gap-2 rounded-md border border-line px-3.5 text-ink hover:border-ink-strong">
              <Icon name="pin" size={18} />
              <span className="type-body-m flex-1 text-left">{areaFilterLabel(draft.city, draft.district)}</span>
              <Icon name="chevron-right" size={18} />
            </button>
          </Group>

          <Group title={T.sortBy}>
            <div className="flex flex-wrap gap-2">
              {SORT_OPTIONS.map((o) => (
                <button key={o.value} type="button" onClick={() => setDraft((d) => ({ ...d, sort: o.value }))} className={chip(draft.sort === o.value)}>
                  {o.label}
                </button>
              ))}
            </div>
          </Group>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button type="button" onClick={() => setDraft({ q: filters.q, conditions: [], sort: "newest" })} className="type-label-m text-ink-strong hover:underline">
            {T.reset}
          </button>
          <span className="flex-1" />
          <Button
            onClick={() => {
              setOpen(false);
              go(draft);
            }}
          >
            {T.showResults}
          </Button>
        </div>
      </ResponsiveDialog>

      <AreaPicker
        open={areaOpen}
        onClose={() => setAreaOpen(false)}
        city={draft.city}
        district={draft.district}
        loggedIn={loggedIn}
        onSelect={(city, district) => setDraft((d) => ({ ...d, city, district }))}
      />
    </>
  );
}
