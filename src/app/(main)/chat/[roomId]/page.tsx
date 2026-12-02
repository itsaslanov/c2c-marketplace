import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChatRoomSkeleton } from "@/components/loading/skeletons";
import { ChatRoomView } from "@/components/chat/ChatRoomView";
import { CHAT_COPY as T } from "@/constants/chat";
import { getRoomForUser, pollRoom } from "@/lib/chat/queries";
import { requireUser } from "@/lib/session";
import { MODERATION_COPY } from "@/constants/moderation";
import { formatAdminDay } from "@/lib/admin/format";
import { hasBlocked } from "@/lib/safety/blocks";
import { avatarUrl, publicUrl, thumbKeyFor } from "@/lib/storage";

export const metadata = { title: "Chat" };

// Chat room: Figma M3 / M8 (mobile, full screen) + D3 / D8 thread pane (desktop).
export default function ChatRoomPage({ params }: PageProps<"/chat/[roomId]">) {
  return (
    <Suspense fallback={<ChatRoomSkeleton />}>
      <Room params={params} />
    </Suspense>
  );
}

async function Room({ params }: { params: Promise<{ roomId: string }> }) {
  const { roomId } = await params;
  const user = await requireUser(`/chat/${roomId}`);
  const room = await getRoomForUser(roomId, user.id);
  if (!room) notFound();

  const isSeller = room.sellerId === user.id;
  const other = isSeller ? room.buyer : room.seller;
  const initial = await pollRoom(room, user.id, 0); // latest page, marks it read
  const iBlockedOther = await hasBlocked(user.id, other.id);
  const photo = room.listing.photos[0]?.key;

  return (
    <ChatRoomView
      key={room.id}
      roomId={room.id}
      meId={user.id}
      isSeller={isSeller}
      suspendedNote={user.status === "suspended" ? MODERATION_COPY.cantChatBody(user.suspendedUntil ? formatAdminDay(new Date(user.suspendedUntil)) : null) : null}
      other={{
        id: other.id,
        name: other.name || T.deletedUser,
        avatarUrl: avatarUrl(other.image),
        sub: isSeller ? `${T.buyer} · ${T.memberSince(other.createdAt.getFullYear())}` : T.seller,
      }}
      listing={{
        id: room.listing.id,
        title: room.listing.title,
        price: room.listing.price,
        thumbUrl: photo ? publicUrl(thumbKeyFor(photo)) : null,
        negotiable: room.listing.negotiable,
        sellerName: room.seller.name || T.deletedUser,
        available: !room.listing.deletedAt && !other.deletedAt,
      }}
      initial={initial}
      iBlockedOther={iBlockedOther}
    />
  );
}
