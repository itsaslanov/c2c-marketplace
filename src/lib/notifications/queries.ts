import { NOTIFICATION_COPY as T } from "@/constants/notifications";
import { reviewTagLabel } from "@/constants/reviews";
import { formatListingPrice } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import type { NotificationItem } from "./types";

// Reading notifications (server only). Titles and previews are built here from live data, so an edited or deleted
// message, a renamed user or a new price shows correctly. Ones whose target is gone are left out.

const KST = "Asia/Seoul";
const dayKey = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: KST });

/** M33 time labels: "12 min", "3 h", "Yesterday", "Nov 28" (Korea time). */
function timeLabel(at: Date, now: Date) {
  const min = Math.floor((now.getTime() - at.getTime()) / 60_000);
  if (min < 1) return "now";
  if (min < 60) return `${min} min`;
  if (dayKey(at) === dayKey(now)) return `${Math.floor(min / 60)} h`;
  if (dayKey(at) === dayKey(new Date(now.getTime() - 86_400_000))) return "Yesterday";
  return at.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: KST });
}

export async function getUnreadNotificationCount(userId: string) {
  return prisma.notification.count({ where: { userId, readAt: null } });
}

export async function getNotifications(userId: string, take: number, now: Date): Promise<NotificationItem[]> {
  const rows = await prisma.notification.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    take,
    select: {
      id: true,
      type: true,
      readAt: true,
      updatedAt: true,
      messageSeq: true,
      roomId: true,
      actor: { select: { name: true } },
      listing: { select: { id: true, title: true, price: true, sellerId: true, deletedAt: true, hiddenAt: true } },
      review: { select: { rating: true, tags: true, hiddenAt: true } },
      room: {
        select: {
          listing: { select: { title: true } },
          // Newest message from the other person (the preview for "New message from …").
          messages: {
            where: { senderId: { not: userId } },
            orderBy: { seq: "desc" },
            take: 1,
            select: { kind: true, body: true, offerAmount: true, deletedAt: true },
          },
        },
      },
    },
  });

  // Offer amounts + statuses, one query for the whole page.
  const seqs = rows.flatMap((r) => (r.messageSeq !== null ? [r.messageSeq] : []));
  const offerRows = seqs.length
    ? await prisma.message.findMany({ where: { seq: { in: seqs } }, select: { seq: true, offerAmount: true, offerStatus: true } })
    : [];
  const offers = new Map(offerRows.map((m) => [m.seq, m]));

  const items: NotificationItem[] = [];
  for (const r of rows) {
    const name = r.actor?.name || T.someone;
    const base = { id: r.id, time: timeLabel(r.updatedAt, now), today: dayKey(r.updatedAt) === dayKey(now), unread: r.readAt === null };
    switch (r.type) {
      case "message": {
        const last = r.room?.messages[0];
        if (!r.roomId || !last) continue;
        const preview =
          last.kind === "offer" ? `${T.offerTag}: ${formatListingPrice(last.offerAmount ?? 0)}` : last.deletedAt ? T.deletedMessage : last.body;
        items.push({ ...base, icon: "chat", tone: "surface", title: T.message(name), body: preview, href: `/chat/${r.roomId}` });
        break;
      }
      case "offer":
      case "offer_reply": {
        const offer = r.messageSeq !== null ? offers.get(r.messageSeq) : undefined;
        if (!r.roomId || !offer || !r.room) continue;
        const accepted = offer.offerStatus === "accepted";
        const title = r.type === "offer" ? T.offer(name) : accepted ? T.offerAccepted(name) : T.offerDeclined(name);
        items.push({
          ...base,
          icon: "tag",
          tone: r.type === "offer" || accepted ? "good" : "surface",
          title,
          body: T.offerFor(formatListingPrice(offer.offerAmount ?? 0), r.room.listing.title),
          href: `/chat/${r.roomId}`,
        });
        break;
      }
      case "review_request": {
        if (!r.listing || r.listing.deletedAt) continue;
        const sold = r.listing.sellerId === userId;
        items.push({
          ...base,
          icon: "star",
          tone: "fair",
          title: T.reviewRequest(name),
          body: sold ? T.youSold(r.listing.title) : T.youBought(r.listing.title),
          href: `/reviews/new?listing=${r.listing.id}`,
        });
        break;
      }
      case "review_received": {
        if (!r.review || r.review.hiddenAt) continue;
        const tags = r.review.tags.slice(0, 2).map(reviewTagLabel).join(", ");
        items.push({
          ...base,
          icon: "check",
          tone: "new",
          title: T.reviewReceived(name),
          body: [`★ ${r.review.rating.toFixed(1)}`, tags].filter(Boolean).join(" · "),
          href: `/users/${userId}?tab=reviews`,
        });
        break;
      }
      case "price_drop": {
        if (!r.listing || r.listing.deletedAt || r.listing.hiddenAt) continue;
        items.push({
          ...base,
          icon: "heart",
          tone: "danger",
          title: T.priceDrop,
          body: T.priceNow(r.listing.title, formatListingPrice(r.listing.price)),
          href: `/listings/${r.listing.id}`,
        });
        break;
      }
      case "warning":
        items.push({ ...base, icon: "flag", tone: "fair", title: T.warning, body: T.warningText, href: "/me/settings" });
        break;
    }
  }
  return items;
}
