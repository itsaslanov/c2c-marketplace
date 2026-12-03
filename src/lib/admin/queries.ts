import { MODERATION, REVIEW_FLAG_WORDS } from "@/constants/admin";
import { REPORT_REASONS } from "@/constants/reports";
import type { Prisma } from "@/generated/prisma/client";
import { kstDateKey, kstDayStart } from "@/lib/admin/format";
import { prisma } from "@/lib/prisma";
import { getRatingSummary } from "@/lib/reviews/queries";

// Admin reads (Figma A2 Reports, A4 Users, A5 User detail, A7 Audit log). Server only; pages call requireAdmin first.

export type ReportFilter = "all" | "listing" | "user" | "hidden";

// Message reports are grouped under the person ("user"), so look the slug up in every list.
const reasonLabel = (kind: string, slug: string) =>
  [...(kind === "listing" ? REPORT_REASONS.listing : REPORT_REASONS.user), ...REPORT_REASONS.message].find((r) => r.slug === slug)?.label ?? slug;

export async function getOpenReportCount() {
  return prisma.report.count({ where: { status: "open" } });
}

/**
 * A2 queue: open reports grouped by what they're about (a listing, or a user), sorted by number of reports,
 * then oldest first. Small app → group in memory over the newest 1000 open reports.
 */
export async function getReportQueue(filter: ReportFilter) {
  const rows = await prisma.report.findMany({
    where: { status: "open" },
    orderBy: { createdAt: "asc" },
    take: 1000,
    select: {
      targetType: true,
      reason: true,
      createdAt: true,
      listingId: true,
      reportedUserId: true,
      listing: { select: { title: true, hiddenAt: true, hiddenReason: true, photos: { orderBy: { position: "asc" }, take: 1, select: { key: true } } } },
      reportedUser: { select: { name: true } },
    },
  });

  type Group = { key: string; photoKey: string | null; type: "listing" | "user"; targetId: string; label: string; reasons: Map<string, number>; count: number; oldest: Date; newest: Date; hidden: boolean; autoHidden: boolean };
  const groups = new Map<string, Group>();
  for (const r of rows) {
    const type = r.targetType === "listing" && r.listingId ? "listing" : "user";
    const targetId = type === "listing" ? r.listingId! : r.reportedUserId;
    const key = `${type}:${targetId}`;
    let g = groups.get(key);
    if (!g) {
      g = {
        key,
        photoKey: r.listing?.photos[0]?.key ?? null,
        type,
        targetId,
        label: type === "listing" ? r.listing?.title ?? "" : r.reportedUser.name,
        reasons: new Map(),
        count: 0,
        oldest: r.createdAt,
        newest: r.createdAt,
        hidden: !!r.listing?.hiddenAt,
        autoHidden: r.listing?.hiddenReason === "auto",
      };
      groups.set(key, g);
    }
    g.count++;
    g.newest = r.createdAt;
    g.reasons.set(r.reason, (g.reasons.get(r.reason) ?? 0) + 1);
  }

  const all = [...groups.values()];
  const counts = {
    all: all.length,
    listing: all.filter((g) => g.type === "listing").length,
    user: all.filter((g) => g.type === "user").length,
    hidden: all.filter((g) => g.autoHidden).length,
  };
  const items = all
    .filter((g) => filter === "all" || (filter === "hidden" ? g.autoHidden : g.type === filter))
    .sort((a, b) => b.count - a.count || a.oldest.getTime() - b.oldest.getTime())
    .map((g) => {
      const top = [...g.reasons.entries()].sort((a, b) => b[1] - a[1])[0];
      return { ...g, reasons: undefined, topReason: top ? reasonLabel(g.type, top[0]) : "" };
    });
  return { items, counts };
}

/** A2 detail panel for one target: reason breakdown (×N), reporter notes, and what it is. */
export async function getReportTarget(type: "listing" | "user", targetId: string) {
  const where =
    type === "listing"
      ? { listingId: targetId, targetType: "listing" as const, status: "open" as const }
      : { reportedUserId: targetId, targetType: { in: ["user" as const, "message" as const] }, status: "open" as const };
  const reports = await prisma.report.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 200,
    select: { reason: true, details: true, createdAt: true, messageSeq: true, reporter: { select: { name: true } } },
  });

  // Reported messages, with the text as first sent (kept privately when edited / deleted).
  const seqs = [...new Set(reports.flatMap((r) => (r.messageSeq !== null ? [r.messageSeq] : [])))];
  const messageRows = seqs.length
    ? await prisma.message.findMany({
        where: { seq: { in: seqs } },
        orderBy: { seq: "asc" },
        select: { seq: true, body: true, originalBody: true, editedAt: true, deletedAt: true, createdAt: true, roomId: true },
      })
    : [];
  const messages = messageRows.map((m) => ({
    seq: Number(m.seq),
    text: m.originalBody ?? m.body,
    current: m.deletedAt ? null : m.originalBody !== null ? m.body : undefined,
    edited: m.editedAt !== null,
    deleted: m.deletedAt !== null,
    at: m.createdAt,
    roomId: m.roomId,
  }));

  const breakdown = new Map<string, number>();
  for (const r of reports) breakdown.set(r.reason, (breakdown.get(r.reason) ?? 0) + 1);
  const reasons = [...breakdown.entries()].sort((a, b) => b[1] - a[1]).map(([slug, n]) => ({ label: reasonLabel(type, slug), count: n }));
  const notes = reports.filter((r) => r.details).map((r) => ({ text: r.details, by: r.reporter.name, at: r.createdAt }));

  if (type === "listing") {
    const listing = await prisma.listing.findUnique({
      where: { id: targetId },
      select: { id: true, title: true, price: true, category: true, createdAt: true, photos: { orderBy: { position: "asc" }, take: 1, select: { key: true } }, hiddenAt: true, hiddenReason: true, deletedAt: true, seller: { select: { id: true, name: true, createdAt: true } } },
    });
    if (!listing) return null;
    return { type, reasons, notes, count: reports.length, listing, user: listing.seller, messages: [] };
  }
  const user = await prisma.user.findUnique({ where: { id: targetId }, select: { id: true, name: true, createdAt: true, status: true, suspendedUntil: true } });
  if (!user) return null;
  return { type, reasons, notes, count: reports.length, listing: null, user, messages };
}

/** A4 Users table. */
export async function getUsers(q: string | undefined, take = 100) {
  const search = q?.trim().slice(0, 100);
  const where = search ? { OR: [{ name: { contains: search, mode: "insensitive" as const } }, { email: { contains: search, mode: "insensitive" as const } }] } : {};
  const [total, users] = await Promise.all([
    prisma.user.count({ where: { deletedAt: null } }),
    prisma.user.findMany({
      where: { ...where, deletedAt: null },
      orderBy: { createdAt: "desc" },
      take,
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        city: true,
        district: true,
        status: true,
        suspendedUntil: true,
        role: true,
        createdAt: true,
        accounts: { where: { providerId: "kakao" }, select: { providerId: true } },
        _count: { select: { listings: { where: { deletedAt: null } }, reportsAgainst: { where: { status: "open" } } } },
      },
    }),
  ]);
  return { total, users };
}

/** A5 User detail. */
export async function getUserDetail(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      city: true,
      district: true,
      status: true,
      suspendedUntil: true,
      role: true,
      createdAt: true,
      deletedAt: true,
      accounts: { select: { providerId: true } },
    },
  });
  if (!user) return null;
  const [listingGroups, reports, listings, actions, rating] = await Promise.all([
    prisma.listing.groupBy({ by: ["status"], where: { sellerId: userId, deletedAt: null }, _count: { _all: true } }),
    prisma.report.findMany({
      where: { reportedUserId: userId },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: { id: true, reason: true, details: true, status: true, createdAt: true, targetType: true, reporter: { select: { name: true } }, listing: { select: { title: true } } },
    }),
    prisma.listing.findMany({
      where: { sellerId: userId, deletedAt: null },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: { id: true, title: true, price: true, status: true, hiddenAt: true, createdAt: true },
    }),
    prisma.adminAction.findMany({ where: { targetType: "user", targetId: userId }, orderBy: { createdAt: "desc" }, take: 50, select: { id: true, action: true, note: true, reason: true, createdAt: true, admin: { select: { name: true } } } }),
    getRatingSummary(userId),
  ]);
  const count = (s: string) => listingGroups.find((g) => g.status === s)?._count._all ?? 0;
  return {
    user,
    listingCounts: { active: count("active") + count("reserved"), sold: count("sold") },
    reports: reports.map((r) => ({ ...r, reasonLabel: reasonLabel(r.targetType, r.reason) })),
    listings,
    actions,
    rating,
  };
}

/** A7 Audit log, newest first. */
export async function getAuditLog(take = 200) {
  return prisma.adminAction.findMany({
    orderBy: { createdAt: "desc" },
    take,
    select: { id: true, action: true, targetType: true, targetId: true, targetLabel: true, note: true, reason: true, createdAt: true, admin: { select: { name: true } } },
  });
}

// ---------- A3 Listings ----------

export type AdminListingFilters = {
  status: "all" | "active" | "reserved" | "sold" | "hidden" | "deleted";
  category: string;
  condition: string;
  posted: "any" | "1d" | "7d" | "30d";
};

const POSTED_DAYS = { "1d": 1, "7d": 7, "30d": 30 } as const;

export async function getAdminListings(f: AdminListingFilters, now: Date, take = 100) {
  const where: Prisma.ListingWhereInput = {};
  if (f.status === "deleted") where.deletedAt = { not: null };
  else {
    where.deletedAt = null;
    if (f.status === "hidden") where.hiddenAt = { not: null };
    else if (f.status !== "all") where.status = f.status;
  }
  // category / condition were checked against the constants by the page
  if (f.category !== "all") where.category = f.category as Prisma.ListingWhereInput["category"];
  if (f.condition !== "all") where.condition = f.condition as Prisma.ListingWhereInput["condition"];
  if (f.posted !== "any") where.createdAt = { gte: new Date(now.getTime() - POSTED_DAYS[f.posted] * 86_400_000) };

  return prisma.listing.findMany({
    where,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take,
    select: {
      id: true,
      title: true,
      price: true,
      category: true,
      condition: true,
      status: true,
      hiddenAt: true,
      deletedAt: true,
      createdAt: true,
      seller: { select: { id: true, name: true } },
      photos: { orderBy: { position: "asc" }, take: 1, select: { key: true } },
      _count: { select: { reports: { where: { status: "open" } } } },
    },
  });
}

// ---------- A6 Reviews ----------

/** Pairs of accounts that gave each other 5 stars on MODERATION.swapMinDeals+ different deals. Keys "a|b" (a < b). */
export async function getSwapPairs() {
  const rows = await prisma.$queryRaw<Array<{ a: string; b: string }>>`
    SELECT LEAST("reviewerId", "revieweeId") AS a, GREATEST("reviewerId", "revieweeId") AS b
    FROM "Review"
    WHERE rating = 5 AND "hiddenAt" IS NULL
    GROUP BY 1, 2
    HAVING COUNT(DISTINCT "reviewerId") = 2 AND COUNT(DISTINCT "listingId") >= ${MODERATION.swapMinDeals}`;
  return new Set(rows.map((r) => `${r.a}|${r.b}`));
}

const pairKey = (x: string, y: string) => (x < y ? `${x}|${y}` : `${y}|${x}`);
const ABUSIVE = new RegExp(`\\b(${REVIEW_FLAG_WORDS.join("|")})\\b`, "i");

export type ReviewFilter = "all" | "flagged" | "hidden";

export async function getAdminReviews(filter: ReviewFilter, take = 100) {
  const swaps = await getSwapPairs();
  let where: Prisma.ReviewWhereInput = {};
  if (filter === "hidden") where = { hiddenAt: { not: null } };
  if (filter === "flagged") {
    const pairs = [...swaps].map((k) => k.split("|"));
    where = {
      hiddenAt: null,
      OR: [
        ...REVIEW_FLAG_WORDS.map((w) => ({ body: { contains: w, mode: "insensitive" as const } })),
        ...pairs.flatMap(([a, b]) => [{ reviewerId: a, revieweeId: b }, { reviewerId: b, revieweeId: a }]),
      ],
    };
  }
  const rows = await prisma.review.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take,
    select: {
      id: true,
      rating: true,
      body: true,
      hiddenAt: true,
      createdAt: true,
      reviewerId: true,
      revieweeId: true,
      reviewer: { select: { name: true } },
      reviewee: { select: { name: true } },
      listing: { select: { title: true } },
    },
  });
  return (
    rows
      .map((r) => ({ ...r, swap: swaps.has(pairKey(r.reviewerId, r.revieweeId)), abusive: ABUSIVE.test(r.body) }))
      // "contains" also matches inside longer words; keep only whole-word hits.
      .filter((r) => filter !== "flagged" || r.swap || r.abusive)
  );
}

// ---------- A1 Dashboard ----------

const change = (now: number, before: number) => (before === 0 ? null : Math.round(((now - before) / before) * 100));

/** KPIs compare "today so far" (Korea time) with the same stretch of the same weekday last week. */
export async function getDashboard(now: Date) {
  const today = kstDayStart(now);
  const weekAgo = new Date(now.getTime() - 7 * 86_400_000);
  const lwStart = kstDayStart(weekAgo);
  const lastWeek = { gte: lwStart, lt: weekAgo };
  const chartStart = kstDayStart(now, 29);

  const [openReports, autoHidden, users, usersLw, listings, listingsLw, chats, chatsLw, deals, dealsLw, perDay, reportedUsers, swaps, recent] = await Promise.all([
    getOpenReportCount(),
    prisma.listing.count({ where: { hiddenReason: "auto", hiddenAt: { not: null }, deletedAt: null } }),
    prisma.user.count({ where: { createdAt: { gte: today } } }),
    prisma.user.count({ where: { createdAt: lastWeek } }),
    prisma.listing.count({ where: { createdAt: { gte: today } } }),
    prisma.listing.count({ where: { createdAt: lastWeek } }),
    prisma.chatRoom.count({ where: { messages: { some: { createdAt: { gte: today } } } } }),
    prisma.chatRoom.count({ where: { messages: { some: { createdAt: lastWeek } } } }),
    prisma.listing.count({ where: { soldAt: { gte: today } } }),
    prisma.listing.count({ where: { soldAt: lastWeek } }),
    prisma.$queryRaw<Array<{ day: string; n: number }>>`
      SELECT to_char((("createdAt" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Seoul')::date, 'YYYY-MM-DD') AS day, COUNT(*)::int AS n
      FROM "Listing" WHERE "createdAt" >= ${chartStart} GROUP BY 1`,
    prisma.report.groupBy({
      by: ["reportedUserId"],
      where: { status: "open" },
      having: { reportedUserId: { _count: { gte: MODERATION.attentionReports } } },
      orderBy: { _count: { reportedUserId: "desc" } },
      take: 50,
    }),
    getSwapPairs(),
    prisma.adminAction.findMany({ orderBy: { createdAt: "desc" }, take: 5, select: { id: true, action: true, targetLabel: true, note: true, createdAt: true, admin: { select: { name: true } } } }),
  ]);

  const names = reportedUsers.length
    ? await prisma.user.findMany({ where: { id: { in: reportedUsers.slice(0, 2).map((r) => r.reportedUserId) } }, select: { name: true } })
    : [];
  const perDayMap = new Map(perDay.map((r) => [r.day, r.n]));
  const days = Array.from({ length: 30 }, (_, i) => {
    const day = kstDateKey(kstDayStart(now, 29 - i));
    return { day, count: perDayMap.get(day) ?? 0 };
  });

  return {
    openReports,
    autoHidden,
    kpis: {
      users: { value: users, change: change(users, usersLw) },
      listings: { value: listings, change: change(listings, listingsLw) },
      chats: { value: chats, change: change(chats, chatsLw) },
      deals: { value: deals, change: change(deals, dealsLw) },
    },
    days,
    reportedUsers: { count: reportedUsers.length, names: names.map((n) => n.name) },
    swapCount: swaps.size,
    recent,
  };
}
