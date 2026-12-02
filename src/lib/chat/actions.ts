"use server";

import { redirect } from "next/navigation";
import { CHAT_CONFIG, CHAT_COPY } from "@/constants/chat";
import { LISTING_LIMITS } from "@/constants/listings";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { REPORT_COPY } from "@/constants/reports";
import { isBlockedBetween } from "@/lib/safety/blocks";
import { getChatList, getRoomForUser, messageSelect, pollRoom, toChatMessage } from "./queries";
import type { ChatListItem, ChatMessage, RoomPoll } from "./types";

// Chat writes + polling. Order (CLAUDE.md): validate input → session + user status (+ membership) → write.

const E = CHAT_COPY.errors;
type Fail = { ok: false; error: string };

/** Logged-in, active (not suspended / not scheduled for deletion) user, or an error. */
async function chatUser(): Promise<{ id: string } | Fail> {
  const session = await getSession();
  if (!session) return { ok: false, error: E.login };
  if (session.user.status === "suspended" || session.user.deletionRequestedAt) return { ok: false, error: E.suspended };
  return { id: session.user.id };
}

const isFail = (x: unknown): x is Fail => typeof x === "object" && x !== null && "ok" in x && (x as Fail).ok === false;

const validClientId = (id: unknown) => (typeof id === "string" && /^[A-Za-z0-9-]{8,64}$/.test(id) ? id : null);

/** Find or create the room for (listing, buyer). Returns null when chatting isn't allowed. */
async function openRoom(listingId: string, buyerId: string) {
  const listing = await prisma.listing.findFirst({
    where: { id: listingId, deletedAt: null, hiddenAt: null },
    select: { id: true, sellerId: true, status: true, negotiable: true, price: true },
  });
  if (!listing) return { error: E.notFound } as const;
  if (listing.sellerId === buyerId) return { error: E.own } as const;
  if (await isBlockedBetween(listing.sellerId, buyerId)) return { error: REPORT_COPY.chatBlocked } as const;
  const room = await prisma.chatRoom.upsert({
    where: { listingId_buyerId: { listingId, buyerId } },
    create: { listingId, buyerId, sellerId: listing.sellerId },
    update: {},
    select: { id: true },
  });
  return { room, listing } as const;
}

/** "Chat with seller" on a listing (form action). Opens the room and goes there. */
export async function startChat(listingId: string) {
  const user = await chatUser();
  if (isFail(user)) redirect(`/login?next=${encodeURIComponent(`/listings/${listingId}`)}`);
  const opened = await openRoom(listingId, user.id);
  if ("error" in opened) redirect(`/listings/${listingId}`);
  redirect(`/chat/${opened.room.id}`);
}

/** Insert a message and bump the room. Idempotent per (sender, clientId): a retried send returns the original. */
async function insertMessage(roomId: string, senderId: string, data: { kind: "text" | "offer"; body: string; offerAmount?: number; clientId: string | null }) {
  if (data.clientId) {
    const existing = await prisma.message.findUnique({
      where: { senderId_clientId: { senderId, clientId: data.clientId } },
      select: messageSelect,
    });
    if (existing) return toChatMessage(existing);
  }
  const [message] = await prisma.$transaction([
    prisma.message.create({
      data: {
        roomId,
        senderId,
        kind: data.kind,
        body: data.body,
        offerAmount: data.offerAmount ?? null,
        offerStatus: data.kind === "offer" ? "pending" : null,
        clientId: data.clientId,
      },
      select: messageSelect,
    }),
    prisma.chatRoom.update({ where: { id: roomId }, data: { lastMessageAt: new Date() } }),
  ]);
  return toChatMessage(message);
}

export async function sendMessage(roomId: string, clientId: string, body: string): Promise<{ ok: true; message: ChatMessage } | Fail> {
  const text = typeof body === "string" ? body.trim() : "";
  if (!text) return { ok: false, error: E.empty };
  if (text.length > CHAT_CONFIG.messageMax) return { ok: false, error: E.tooLong };

  const user = await chatUser();
  if (isFail(user)) return user;
  const room = await getRoomForUser(roomId, user.id);
  if (!room) return { ok: false, error: E.notFound };
  if (await isBlockedBetween(room.buyerId, room.sellerId)) return { ok: false, error: REPORT_COPY.chatBlocked };

  return { ok: true, message: await insertMessage(room.id, user.id, { kind: "text", body: text, clientId: validClientId(clientId) }) };
}

/**
 * Make offer (M7). From a listing page (listingId, buyer only) or inside a chat (roomId: buyer offer or seller counter).
 * Returns the room id so the caller can open the chat.
 */
export async function makeOffer(input: {
  listingId?: string;
  roomId?: string;
  amount: number;
  note: string;
  clientId: string;
}): Promise<{ ok: true; roomId: string; message: ChatMessage } | Fail> {
  const amount = Number(input.amount);
  const note = typeof input.note === "string" ? input.note.trim().slice(0, CHAT_CONFIG.offerNoteMax) : "";
  if (!Number.isInteger(amount) || amount < 1 || amount > LISTING_LIMITS.priceMax) return { ok: false, error: E.amount };

  const user = await chatUser();
  if (isFail(user)) return user;

  let roomId: string;
  let isSeller = false;
  if (input.roomId) {
    const room = await getRoomForUser(input.roomId, user.id);
    if (!room || room.listing.deletedAt) return { ok: false, error: E.notFound };
    if (await isBlockedBetween(room.buyerId, room.sellerId)) return { ok: false, error: REPORT_COPY.chatBlocked };
    isSeller = room.sellerId === user.id;
    // Buyers can only offer on "Accept price offers" listings; sellers can always counter.
    if (!isSeller && !room.listing.negotiable) return { ok: false, error: E.notNegotiable };
    roomId = room.id;
  } else if (input.listingId) {
    const opened = await openRoom(input.listingId, user.id);
    if ("error" in opened) return { ok: false, error: opened.error ?? E.generic };
    if (!opened.listing.negotiable) return { ok: false, error: E.notNegotiable };
    roomId = opened.room.id;
  } else {
    return { ok: false, error: E.notFound };
  }

  const message = await insertMessage(roomId, user.id, { kind: "offer", body: note, offerAmount: amount, clientId: validClientId(input.clientId) });
  return { ok: true, roomId, message };
}

/** Accept / decline an offer (M8). Only the person who received it, only while pending and not expired. */
export async function respondToOffer(roomId: string, seq: number, decision: "accepted" | "declined"): Promise<{ ok: true; message: ChatMessage } | Fail> {
  if (decision !== "accepted" && decision !== "declined") return { ok: false, error: E.generic };
  if (!Number.isSafeInteger(seq) || seq < 1) return { ok: false, error: E.offerGone };

  const user = await chatUser();
  if (isFail(user)) return user;
  const room = await getRoomForUser(roomId, user.id);
  if (!room) return { ok: false, error: E.notFound };

  const notBefore = new Date(Date.now() - CHAT_CONFIG.offerTtlHours * 3_600_000);
  // Compare-and-set: only a pending, unexpired offer from the OTHER person in this room can change.
  const { count } = await prisma.message.updateMany({
    where: { seq: BigInt(seq), roomId: room.id, kind: "offer", offerStatus: "pending", senderId: { not: user.id }, createdAt: { gte: notBefore } },
    data: { offerStatus: decision },
  });
  if (count === 0) return { ok: false, error: E.offerGone };

  const updated = await prisma.message.findUniqueOrThrow({ where: { seq: BigInt(seq) }, select: messageSelect });
  return { ok: true, message: toChatMessage(updated) };
}

/** Polling: new messages for an open room (after `afterSeq`), plus read receipts. */
export async function pollRoomAction(roomId: string, afterSeq: number): Promise<({ ok: true } & RoomPoll) | Fail> {
  const user = await chatUser();
  if (isFail(user)) return user;
  const room = await getRoomForUser(roomId, user.id);
  if (!room) return { ok: false, error: E.notFound };
  return { ok: true, ...(await pollRoom(room, user.id, Number.isSafeInteger(afterSeq) && afterSeq > 0 ? afterSeq : 0)) };
}

/** Polling: the chats list. */
export async function pollChatList(): Promise<{ ok: true; items: ChatListItem[] } | Fail> {
  const session = await getSession();
  if (!session) return { ok: false, error: E.login };
  return { ok: true, items: await getChatList(session.user.id) };
}
