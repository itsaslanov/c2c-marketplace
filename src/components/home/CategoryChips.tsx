import Link from "next/link";
import { chipStyles } from "@/components/ui/Chip";
import { CATEGORIES } from "@/constants/categories";
import { HOME_COPY } from "@/constants/copy";
import { feedHref, type FeedFilters } from "@/lib/listings/filters";

// Figma M1 "categories": horizontal row, gap 8, padding 16/0/0/16. "All" + one Chip per category.
// Mobile only (desktop has the sidebar). Each chip is a link, so it works without JS.
export function CategoryChips({ filters }: { filters: FeedFilters }) {
  return (
    <nav aria-label="Categories" className="no-scrollbar flex gap-2 overflow-x-auto px-4 pt-4 lg:hidden">
      <Link href={feedHref({ ...filters, category: undefined })} className={chipStyles({ selected: !filters.category })}>
        {HOME_COPY.allCategoriesChip}
      </Link>
      {CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          href={feedHref({ ...filters, category: c.slug })}
          aria-current={filters.category === c.slug ? "true" : undefined}
          className={chipStyles({ selected: filters.category === c.slug })}
        >
          {c.label}
        </Link>
      ))}
    </nav>
  );
}
