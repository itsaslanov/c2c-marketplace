import { REVIEW_TAGS } from "@/constants/reviews";
import { prisma } from "@/lib/prisma";
import { avatarUrl, publicUrl, thumbKeyFor } from "@/lib/storage";

// Reviews: who may write one, and the public summary/list for a profile. Server only.

/** The deal a user may review: the listing is sold to a chosen buyer and the user is that buyer or the seller. */
export async function getReviewableDeal(listingId: string, userId: string) {
  if (typeof listingId !== "string" || listingId.length > 64) return null;
  const listing = await prisma.listing.findFirst({
    where: { id: listingId, status: "sold", buyerId: { not: null } },
    select: {
      id: true,
      title: true,
      price: true,
      soldAt: true,
      sellerId: true,
      buyerId: true,
      photos: { where: { position: 0 }, take: 1, select: { key: true } },
      seller: { select: { id: true, name: true, image: true, deletedAt: true } },
      buyer: { select: { id: true, name: true, image: true, deletedAt: true } },
    },
  });
  if (!listing || !listing.buyer) return null;
  const role = listing.sellerId === userId ? ("seller" as const) : listing.buyerId === userId ? ("buyer" as const) : null;
  if (!role) return null;
  const other = role === "seller" ? listing.buyer : listing.seller;
  if (other.deletedAt) return null;

  const existing = await prisma.review.findUnique({ where: { listingId_reviewerId: { listingId, reviewerId: userId } }, select: { id: true } });
  const photo = listing.photos[0]?.key;
  return {
    listingId: listing.id,
    title: listing.title,
    price: listing.price,
    soldAt: listing.soldAt,
    thumbUrl: photo ? publicUrl(thumbKeyFor(photo)) : null,
    role,
    other: { id: other.id, name: other.name, avatarUrl: avatarUrl(other.image) },
    alreadyReviewed: !!existing,
  };
}

/** Average + count for star ratings (profile meta, seller row). Reviews hidden by an admin (A6) don't count. */
export async function getRatingSummary(userId: string) {
  const agg = await prisma.review.aggregate({ where: { revieweeId: userId, hiddenAt: null }, _avg: { rating: true }, _count: { _all: true } });
  return { average: agg._avg.rating, count: agg._count._all };
}

/** M6 summary card: average, count, and how often each "went well" chip was picked (one SQL query). */
export async function getReviewSummary(userId: string) {
  const [rating, tagRows] = await Promise.all([
    getRatingSummary(userId),
    prisma.$queryRaw<Array<{ tag: string; n: number }>>`
      SELECT tag, COUNT(*)::int AS n FROM "Review", unnest(tags) AS tag
      WHERE "revieweeId" = ${userId} AND "hiddenAt" IS NULL GROUP BY tag`,
  ]);
  const counts = new Map(tagRows.map((r) => [r.tag, r.n]));
  return { ...rating, tags: REVIEW_TAGS.map((t) => ({ ...t, count: counts.get(t.slug) ?? 0 })) };
}

/** M6 list: newest first. */
export async function getReviewsFor(userId: string, take = 50) {
  const rows = await prisma.review.findMany({
    where: { revieweeId: userId, hiddenAt: null },
    orderBy: { createdAt: "desc" },
    take,
    select: {
      id: true,
      rating: true,
      tags: true,
      body: true,
      role: true,
      createdAt: true,
      listing: { select: { title: true } },
      reviewer: { select: { name: true, image: true, deletedAt: true } },
    },
  });
  return rows.map((r) => ({
    id: r.id,
    rating: r.rating,
    tags: r.tags,
    body: r.body,
    role: r.role,
    createdAt: r.createdAt,
    listingTitle: r.listing.title,
    reviewerName: r.reviewer.deletedAt ? "" : r.reviewer.name,
    reviewerAvatarUrl: r.reviewer.deletedAt ? null : avatarUrl(r.reviewer.image),
  }));
}
