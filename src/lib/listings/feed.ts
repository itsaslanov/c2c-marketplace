import { isCategorySlug, type CategorySlug } from "@/constants/categories";
import { CONDITIONS, type ConditionLevel } from "@/constants/condition";
import { FEED_PAGE_SIZE, SORT_OPTIONS, type SortValue } from "@/constants/feed";
import { MOCK_LISTINGS } from "./mock-listings";

export type FeedListing = {
  id: string;
  title: string;
  price: number;
  condition: ConditionLevel;
  category: CategorySlug;
  status: "available" | "reserved";
  area: string;
  likes: number;
  photoUrl: string | null;
  createdAt: Date;
};

export type FeedFilters = {
  category?: CategorySlug;
  conditions: ConditionLevel[];
  minPrice?: number;
  maxPrice?: number;
  sort: SortValue;
};

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function toPrice(value: string | undefined) {
  const n = Number(value);
  return value && Number.isInteger(n) && n >= 0 ? n : undefined;
}

/** Reads filters from the URL, ignoring anything invalid. */
export function parseFeedFilters(params: SearchParams): FeedFilters {
  const category = first(params.category);
  const sort = first(params.sort);
  const conditions = [params.condition ?? []]
    .flat()
    .filter((c): c is ConditionLevel => c in CONDITIONS);

  return {
    category: isCategorySlug(category) ? category : undefined,
    conditions,
    minPrice: toPrice(first(params.min)),
    maxPrice: toPrice(first(params.max)),
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as SortValue) : "newest",
  };
}

/** Filters → URL, the reverse of parseFeedFilters. feedHref({ ...filters, category: "bikes" }) → "/?category=bikes" */
export function feedHref(filters: FeedFilters, base = "/") {
  const params = new URLSearchParams();
  if (filters.category) params.set("category", filters.category);
  for (const c of filters.conditions) params.append("condition", c);
  if (filters.minPrice !== undefined) params.set("min", String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set("max", String(filters.maxPrice));
  if (filters.sort !== "newest") params.set("sort", filters.sort);
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}

/**
 * First page of the home feed.
 * TODO(listings): replace the mock with Prisma — active + reserved, not deleted,
 * cursor on (createdAt, id), FEED_PAGE_SIZE per page, no COUNT(*).
 */
export async function getFeedPage(filters: FeedFilters): Promise<{ items: FeedListing[]; nextCursor: string | null }> {
  const items = MOCK_LISTINGS.filter(
    (l) =>
      (!filters.category || l.category === filters.category) &&
      (filters.conditions.length === 0 || filters.conditions.includes(l.condition)) &&
      (filters.minPrice === undefined || l.price >= filters.minPrice) &&
      (filters.maxPrice === undefined || l.price <= filters.maxPrice),
  ).sort((a, b) => {
    if (filters.sort === "price_asc") return a.price - b.price;
    if (filters.sort === "price_desc") return b.price - a.price;
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  return { items: items.slice(0, FEED_PAGE_SIZE), nextCursor: null };
}
