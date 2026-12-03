import { shortAreaLabel } from "@/constants/areas";
import type { ListingStatus } from "@/generated/prisma/client";
import { formatTimeAgo } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { publicUrl, thumbKeyFor } from "@/lib/storage";

// Data for /me/listings (Figma M25 / D22). Server only.

export const MY_LISTING_TABS = ["active", "reserved", "sold"] as const satisfies readonly ListingStatus[];

export function parseMyListingTab(value: unknown): ListingStatus {
  return MY_LISTING_TABS.includes(value as ListingStatus) ? (value as ListingStatus) : "active";
}

/** Tab counts ("Active 2 · Reserved 1 · Sold 3") in one grouped query. */
export async function getMyListingCounts(userId: string): Promise<Record<ListingStatus, number>> {
  const rows = await prisma.listing.groupBy({
    by: ["status"],
    where: { sellerId: userId, deletedAt: null },
    _count: { _all: true },
  });
  const counts = { active: 0, reserved: 0, sold: 0 };
  for (const r of rows) counts[r.status] = r._count._all;
  return counts;
}

export type MyListingRow = {
  id: string;
  title: string;
  price: number;
  status: ListingStatus;
  meta: string;
  thumbUrl: string | null;
  /** Has a review: the sale is final (no "Mark as active"). */
  reviewed: boolean;
};

export async function getMyListings(userId: string, status: ListingStatus, now: Date): Promise<MyListingRow[]> {
  const rows = await prisma.listing.findMany({
    where: { sellerId: userId, status, deletedAt: null },
    orderBy: [{ updatedAt: "desc" }, { id: "desc" }],
    take: 100,
    select: {
      id: true,
      title: true,
      price: true,
      status: true,
      city: true,
      district: true,
      createdAt: true,
      photos: { where: { position: 0 }, take: 1, select: { key: true } },
      _count: { select: { reviews: true } },
    },
  });
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    price: r.price,
    status: r.status,
    meta: `${shortAreaLabel(r.city, r.district)} · ${formatTimeAgo(r.createdAt, now)}`,
    thumbUrl: r.photos[0] ? publicUrl(thumbKeyFor(r.photos[0].key)) : null,
    reviewed: r._count.reviews > 0,
  }));
}
