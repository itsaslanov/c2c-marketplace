// Chat data as the browser sees it (plain JSON: numbers instead of BigInt, ISO strings for dates).
// No database code here, so client components can import it.

export type ChatMessage = {
  seq: number;
  senderId: string;
  kind: "text" | "offer";
  body: string;
  offerAmount: number | null;
  offerStatus: "pending" | "accepted" | "declined" | null;
  clientId: string | null;
  createdAt: string;
  /** Text only: set when edited (within CHAT_CONFIG.editMinutes). */
  editedAt: string | null;
  /** "This message was deleted": body is then always "" (the text never leaves the server). */
  deleted: boolean;
};

export type RoomPoll = {
  messages: ChatMessage[];
  /** Server time of this poll: the next poll asks for messages changed since then (edits, deletes, offer replies). */
  serverTime: string;
  /** I muted notifications for this chat (D9 details pane). */
  muted: boolean;
  /** Highest seq the other person has read ("Read 14:06" under my last message). */
  otherLastReadSeq: number;
  listingStatus: "active" | "reserved" | "sold";
  /** The listing was sold to THIS chat's buyer ("Deal done" banner, M27). */
  dealDone: boolean;
  /** I already reviewed this deal (banner shows "Review sent" instead of the button). */
  reviewedByMe: boolean;
  /** One of the two blocked the other: no sending (composer replaced by a notice). */
  blocked: boolean;
};

export type ChatListItem = {
  roomId: string;
  role: "buying" | "selling";
  otherName: string;
  otherAvatarUrl: string | null;
  listingTitle: string;
  listingThumbUrl: string | null;
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
};
