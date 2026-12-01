"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/Checkbox";
import { Icon } from "@/components/ui/Icon";
import { CATEGORIES } from "@/constants/categories";
import { CONDITIONS, type ConditionLevel } from "@/constants/condition";
import { FILTER_COPY, HOME_COPY } from "@/constants/copy";
import { cn } from "@/lib/cn";
import { feedHref, type FeedFilters } from "@/lib/listings/filters";

// Figma D1 "filters": 240 wide, gap 32. Each group: Label/M ink-strong title, gap 8.
// Location select (44, r8) · category list (rows 36, r8, selected = surface) ·
// price min/max (44, r8) · condition checkboxes (22px box, Label/M). Desktop only.
// Every change updates the URL; the server re-renders the feed.
function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="type-label-m text-ink-strong">{title}</h3>
      {children}
    </div>
  );
}

const fieldClass = "flex h-11 items-center rounded-sm border border-line bg-card px-3";

export function FilterSidebar({ filters }: { filters: FeedFilters }) {
  const router = useRouter();
  const go = (next: FeedFilters) => router.push(feedHref(next), { scroll: false });

  function toggleCondition(level: ConditionLevel, checked: boolean) {
    const conditions = checked ? [...filters.conditions, level] : filters.conditions.filter((c) => c !== level);
    go({ ...filters, conditions });
  }

  function applyPrice(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const toNumber = (v: FormDataEntryValue | null) => (v && Number(v) >= 0 ? Math.floor(Number(v)) : undefined);
    go({ ...filters, minPrice: toNumber(data.get("min")), maxPrice: toNumber(data.get("max")) });
  }

  return (
    <div className="flex flex-col gap-8">
      <Group title={FILTER_COPY.location}>
        <Link href="/area" className={cn(fieldClass, "gap-2 text-ink hover:border-ink-strong")}>
          <Icon name="pin" size={18} />
          <span className="type-body-m flex-1">{HOME_COPY.allLocations}</span>
          <Icon name="chevron-down" size={18} />
        </Link>
      </Group>

      <Group title={FILTER_COPY.category}>
        <nav className="flex flex-col">
          {[{ slug: undefined, label: HOME_COPY.allCategoriesSidebar }, ...CATEGORIES].map((c) => {
            const selected = filters.category === c.slug;
            return (
              <Link
                key={c.label}
                href={feedHref({ ...filters, category: c.slug })}
                scroll={false}
                aria-current={selected ? "true" : undefined}
                className={cn(
                  "flex h-9 items-center rounded-sm px-3",
                  selected ? "type-label-m bg-surface text-ink-strong" : "type-body-m text-ink hover:bg-surface/60",
                )}
              >
                {c.label}
              </Link>
            );
          })}
        </nav>
      </Group>

      <Group title={FILTER_COPY.price}>
        {/* key resets the inputs when the URL changes (e.g. "All items" clicked) */}
        <form key={`${filters.minPrice}-${filters.maxPrice}`} onSubmit={applyPrice} onBlur={(e) => {
            // Apply when focus leaves both fields (not when moving from Min to Max). Enter also applies.
            if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.requestSubmit();
          }}
          className="flex gap-2"
        >
          <input
            name="min"
            type="number"
            min={0}
            inputMode="numeric"
            defaultValue={filters.minPrice}
            placeholder={FILTER_COPY.priceMin}
            aria-label="Minimum price in won"
            className={cn(fieldClass, "type-body-m w-full min-w-0 text-ink-strong outline-none placeholder:text-muted focus:border-ink-strong")}
          />
          <input
            name="max"
            type="number"
            min={0}
            inputMode="numeric"
            defaultValue={filters.maxPrice}
            placeholder={FILTER_COPY.priceMax}
            aria-label="Maximum price in won"
            className={cn(fieldClass, "type-body-m w-full min-w-0 text-ink-strong outline-none placeholder:text-muted focus:border-ink-strong")}
          />
        </form>
      </Group>

      <Group title={FILTER_COPY.condition}>
        <div className="flex flex-col">
          {(Object.keys(CONDITIONS) as ConditionLevel[]).map((level) => (
            <Checkbox
              key={level}
              size="l"
              label={CONDITIONS[level].label}
              checked={filters.conditions.includes(level)}
              onChange={(e) => toggleCondition(level, e.target.checked)}
            />
          ))}
        </div>
      </Group>
    </div>
  );
}
