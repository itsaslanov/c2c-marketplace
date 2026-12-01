"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

// The heart on cards and the listing page. Takes the DESIRED state (not "toggle"), so a double tap
// or a retried request can't flip it the wrong way.
export type SaveResult = { ok: true; saved: boolean; count: number } | { ok: false; error: "login" | "not-found" | "own" };

export async function setSaved(listingId: string, saved: boolean): Promise<SaveResult> {
  if (typeof listingId !== "string" || typeof saved !== "boolean") return { ok: false, error: "not-found" };

  const session = await getSession();
  if (!session) return { ok: false, error: "login" };

  const listing = await prisma.listing.findFirst({ where: { id: listingId, deletedAt: null }, select: { sellerId: true } });
  if (!listing) return { ok: false, error: "not-found" };
  if (listing.sellerId === session.user.id) return { ok: false, error: "own" };

  const where = { userId_listingId: { userId: session.user.id, listingId } };
  if (saved) {
    await prisma.favorite.upsert({ where, create: { userId: session.user.id, listingId }, update: {} });
  } else {
    await prisma.favorite.deleteMany({ where: { userId: session.user.id, listingId } });
  }

  const count = await prisma.favorite.count({ where: { listingId } });
  return { ok: true, saved, count };
}
