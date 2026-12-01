// Listing categories, in display order (from Figma M1 chips / D1 sidebar).
export const CATEGORIES = [
  { slug: "furniture", label: "Furniture" },
  { slug: "electronics", label: "Electronics" },
  { slug: "kitchen", label: "Kitchen" },
  { slug: "clothing", label: "Clothing" },
  { slug: "bikes", label: "Bikes" },
  { slug: "books", label: "Books" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function isCategorySlug(value: string | undefined): value is CategorySlug {
  return CATEGORIES.some((c) => c.slug === value);
}
