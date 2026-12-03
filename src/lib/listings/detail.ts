import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { cardSelect, toCard } from "./feed";
import type { FeedCard } from "./filters";
import { getSavedIds } from "@/lib/favorites/queries";

/** One listing for the detail page, or null if it doesn't exist / was deleted.
 * cache(): generateMetadata and the page share one query per request. */
export const getListing = cache(async function getListing(id: string) {
  if (typeof id !== "string" || id.length > 64) return null;
  return prisma.listing.findFirst({
    where: { id, deletedAt: null },
    include: {
      photos: { orderBy: { position: "asc" }, select: { key: true } },
      seller: { select: { id: true, name: true, image: true } },
    },
  });
});

export type ListingDetail = NonNullable<Awaited<ReturnType<typeof getListing>>>;

/** Seller row numbers: completed sales. (Rating + reviews come with the review feature.) */
export async function getSellerSalesCount(sellerId: string) {
  return prisma.listing.count({ where: { sellerId, status: "sold", deletedAt: null } });
}

/** "More from Minji": the seller's other visible listings, newest first. */
export async function getMoreFromSeller(sellerId: string, excludeId: string, now: Date, viewerId?: string | null, take = 4): Promise<FeedCard[]> {
  const rows = await prisma.listing.findMany({
    where: { sellerId, id: { not: excludeId }, deletedAt: null, hiddenAt: null, status: { not: "sold" } },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take,
    select: cardSelect,
  });
  const savedIds = await getSavedIds(viewerId, rows.map((r) => r.id));
  return rows.map((r) => toCard(r, now, savedIds, viewerId));
}
