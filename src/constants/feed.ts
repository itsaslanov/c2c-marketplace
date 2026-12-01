// Home feed + search: sorting and paging.
export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export const FEED_PAGE_SIZE = 20;
/** Pages loaded automatically while scrolling, before the "Load more items" button. */
export const FEED_AUTO_PAGES = 3;
/** Cards visible without scrolling (desktop first row / mobile first two rows) load their photo eagerly; the rest lazily. */
export const FEED_EAGER_CARDS = 4;
