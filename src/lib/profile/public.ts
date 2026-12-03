import { cache } from "react";
import { prisma } from "@/lib/prisma";

// Public seller profile (/users/[id], Figma M13 / D12). Server only.
// Only public fields: never email, role, status or exact address.
// cache(): generateMetadata and the page share one query per request.
export const getPublicProfile = cache(async function getPublicProfile(userId: string) {
  if (typeof userId !== "string" || userId.length > 64) return null;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, image: true, city: true, createdAt: true },
  });
  if (!user || !user.name) return null; // not onboarded yet: nothing to show

  // Sales + live listings in one grouped query (deleted listings excluded).
  const groups = await prisma.listing.groupBy({
    by: ["status"],
    where: { sellerId: userId, deletedAt: null },
    _count: { _all: true },
  });
  const count = (s: string) => groups.find((g) => g.status === s)?._count._all ?? 0;

  return { ...user, salesCount: count("sold"), listingCount: count("active") + count("reserved") };
});
