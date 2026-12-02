import { cardSelect } from "@/lib/listings/feed";
import { prisma } from "@/lib/prisma";

/**
 * "Saved" page (M30 / D28): the viewer's saved listings, newest save first. Deleted listings are hidden.
 * No limit: one person's saved list is small, and every saved item must stay reachable.
 * Switch to cursor paging (like the home feed) if lists ever grow into the hundreds.
 */
export async function getSavedListings(userId: string, show: "available" | "sold") {
  const rows = await prisma.favorite.findMany({
    where: {
      userId,
      listing: { deletedAt: null, hiddenAt: null, status: show === "sold" ? "sold" : { not: "sold" } },
    },
    orderBy: { createdAt: "desc" },
    select: { listing: { select: cardSelect } },
  });
  return rows.map((r) => r.listing);
}
