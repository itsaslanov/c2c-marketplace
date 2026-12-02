import { CHAT_COPY } from "@/constants/chat";
import { formatListingPrice } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { avatarUrl } from "@/lib/storage";

// "Who bought it?" (Figma M26): people who chatted with the seller about this listing. Server only.
export type BuyerCandidate = { buyerId: string; roomId: string; name: string; avatarUrl: string | null; lastMessage: string };

export async function getBuyerCandidates(listingId: string, sellerId: string): Promise<BuyerCandidate[]> {
  const rooms = await prisma.chatRoom.findMany({
    where: { listingId, sellerId, lastMessageAt: { not: null }, buyer: { deletedAt: null } },
    orderBy: { lastMessageAt: "desc" },
    take: 30,
    select: {
      id: true,
      buyerId: true,
      buyer: { select: { name: true, image: true } },
      messages: { orderBy: { seq: "desc" }, take: 1, select: { kind: true, body: true, offerAmount: true, deletedAt: true } },
    },
  });
  return rooms.map((r) => {
    const last = r.messages[0];
    return {
      buyerId: r.buyerId,
      roomId: r.id,
      name: r.buyer.name,
      avatarUrl: avatarUrl(r.buyer.image),
      lastMessage: !last
        ? ""
        : last.kind === "offer"
          ? `${CHAT_COPY.offerTag}: ${formatListingPrice(last.offerAmount ?? 0)}`
          : last.deletedAt
            ? CHAT_COPY.deletedMessage
            : last.body,
    };
  });
}
