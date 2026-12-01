// Chat (polling for v1, CLAUDE.md) + Make offer (Figma M3 / M7 / M8 / M29 / M35, D3 / D7 / D8).

export const CHAT_CONFIG = {
  /** Open chat room: poll every 3s, doubling while nothing new arrives, up to 30s. */
  roomPollMs: 3_000,
  /** Chat list: slower. */
  listPollMs: 15_000,
  maxPollMs: 30_000,
  /** Re-fetch messages from the last few seconds on every poll (catches rare out-of-order inserts). */
  overlapSeconds: 15,
  messageMax: 1000,
  offerNoteMax: 200,
  /** Offers expire after 24h ("Expires in 23h"). */
  offerTtlHours: 24,
  roomPageSize: 50,
  listPageSize: 50,
} as const;

export const CHAT_COPY = {
  chats: "Chats",
  back: "Back",
  searchChats: "Search chats",
  filters: { all: "All", buying: "Buying", selling: "Selling", unread: "Unread" },
  emptyTitle: "No chats yet",
  // Figma text is cut off after "someone asks abou…"; ending assumed.
  emptyText: "When you message a seller or someone asks about your item, the chat shows up here.",
  browse: "Browse listings",
  pickChat: "Select a chat to start messaging.",
  buyer: "Buyer",
  seller: "Seller",
  memberSince: (year: number) => `Member since ${year}`,
  writeMessage: "Write a message…",
  send: "Send",
  sending: "Sending…",
  failed: "Not sent. Tap to retry.",
  read: "Read",
  today: "Today",
  yesterday: "Yesterday",
  offerButton: "Offer",
  reserveButton: "Reserve",
  reserved: "Reserved",
  deletedUser: "Deleted user",
  listingGone: "This listing is no longer available.",
  noChatOwn: "This is your listing.",
  // Offer card (M8)
  offerTag: "Offer",
  expiresIn: (h: number) => (h <= 1 ? "Expires within an hour" : `Expires in ${h}h`),
  expired: "Expired",
  accepted: "Accepted",
  declined: "Declined",
  listedAt: (price: string, pct: number) => (pct > 0 ? `Listed at ${price} · ${pct}% lower` : `Listed at ${price}`),
  decline: "Decline",
  counter: "Counter",
  accept: "Accept",
  // Offer sheet (M7)
  makeOffer: "Make an offer",
  counterOffer: "Counter offer",
  yourOffer: "Your offer",
  belowListed: (pct: number) => `${pct}% below the listed price`,
  aboveListed: "That's at or above the listed price.",
  quickPicks: "Quick picks",
  messageTo: (name: string) => `Message to ${name}`,
  optional: "Optional",
  notePlaceholder: "When and where you can pick it up",
  // Figma text is cut off after "You'll g…"; ending assumed.
  offerNote: (name: string) => `${name} can accept, counter or decline. You'll get a message when they reply.`,
  sendOffer: "Send offer",
  listedBy: (price: string, name: string) => `Listed at ${price} · ${name}`,
  errors: {
    login: "Please log in again.",
    suspended: "Your account is suspended, so you can't chat.",
    notFound: "This chat doesn't exist.",
    empty: "Write a message first.",
    tooLong: "That message is too long.",
    own: "You can't chat about your own listing.",
    notNegotiable: "This seller isn't taking offers.",
    amount: "Enter an amount.",
    offerGone: "This offer can't be changed anymore.",
    generic: "Something went wrong. Try again.",
  },
} as const;
