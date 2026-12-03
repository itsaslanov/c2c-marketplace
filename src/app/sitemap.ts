import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { prisma } from "@/lib/prisma";
import { siteUrl } from "@/lib/site-url";

// One sitemap holds up to 50,000 URLs. Newest listings first; split with generateSitemaps() if we ever get near it.
const MAX_LISTINGS = 45_000;

// Public pages + every listing a logged-out visitor can open: not deleted, not hidden by moderation, not sold,
// seller not deleting their account.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const listings = await getSitemapListings();
  return [
    { url: siteUrl("/"), changeFrequency: "hourly", priority: 1 },
    ...["/rules", "/terms", "/privacy"].map((path) => ({ url: siteUrl(path), changeFrequency: "monthly" as const, priority: 0.3 })),
    ...listings.map((l) => ({ url: siteUrl(`/listings/${l.id}`), lastModified: l.updatedAt, changeFrequency: "daily" as const, priority: 0.7 })),
  ];
}

// Cached for an hour (the cacheComponents version of `export const revalidate = 3600`, which Next 16 removed).
// "use cache" can't sit in the route body itself, so it lives in this helper.
async function getSitemapListings() {
  "use cache";
  cacheLife({ revalidate: 3600 });
  return prisma.listing.findMany({
    where: { deletedAt: null, hiddenAt: null, status: { not: "sold" }, seller: { deletedAt: null, deletionRequestedAt: null } },
    orderBy: { createdAt: "desc" },
    take: MAX_LISTINGS,
    select: { id: true, updatedAt: true },
  });
}
