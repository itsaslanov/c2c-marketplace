import { prisma } from "@/lib/prisma";

// Which of these listings has the viewer saved? One query for a whole page of cards.
export async function getSavedIds(viewerId: string | null | undefined, listingIds: string[]): Promise<Set<string>> {
  if (!viewerId || listingIds.length === 0) return new Set();
  const rows = await prisma.favorite.findMany({
    where: { userId: viewerId, listingId: { in: listingIds } },
    select: { listingId: true },
  });
  return new Set(rows.map((r) => r.listingId));
}

