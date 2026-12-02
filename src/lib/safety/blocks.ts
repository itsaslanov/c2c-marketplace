import { prisma } from "@/lib/prisma";

// Blocking effects (both directions). Server only.

/** Everyone the viewer blocked or who blocked the viewer. Small list; used to hide listings. */
export async function getBlockedIds(viewerId: string | null | undefined): Promise<string[]> {
  if (!viewerId) return [];
  const rows = await prisma.block.findMany({
    where: { OR: [{ blockerId: viewerId }, { blockedId: viewerId }] },
    select: { blockerId: true, blockedId: true },
  });
  return [...new Set(rows.map((r) => (r.blockerId === viewerId ? r.blockedId : r.blockerId)))];
}

/** Is there a block between these two people, either way? */
export async function isBlockedBetween(a: string, b: string) {
  const n = await prisma.block.count({
    where: { OR: [{ blockerId: a, blockedId: b }, { blockerId: b, blockedId: a }] },
  });
  return n > 0;
}

/** Did `blockerId` block `blockedId` (one direction)? */
export async function hasBlocked(blockerId: string, blockedId: string) {
  return (await prisma.block.count({ where: { blockerId, blockedId } })) > 0;
}

/** Settings → "Blocked users": people I blocked, newest first. */
export async function getMyBlockedUsers(userId: string) {
  const rows = await prisma.block.findMany({
    where: { blockerId: userId },
    orderBy: { createdAt: "desc" },
    select: { blocked: { select: { id: true, name: true, image: true } } },
  });
  return rows.map((r) => r.blocked);
}
