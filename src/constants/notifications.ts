// In-app notifications (Figma M33 page, D29 desktop dropdown). In-app only for v1 (decided): no email, no push.

export const NOTIFICATIONS = {
  /** Bell badge poll: slow, backs off to the max while nothing changes. */
  pollMs: 30_000,
  maxPollMs: 120_000,
  /** Newest N on the page / in the dropdown. */
  pageSize: 50,
  dropdownSize: 15,
  /** Read notifications older than this are deleted by the daily purge (Privacy Policy section 7). */
  keepDays: 90,
} as const;

export const NOTIFICATION_COPY = {
  title: "Notifications",
  markAllRead: "Mark all read",
  today: "Today",
  earlier: "Earlier",
  empty: "No notifications yet",
  emptyText: "Offers, messages, reviews and price drops on saved items show up here.",
  back: "Back",
  someone: "Someone",
  open: (n: number) => (n > 0 ? `Notifications, ${n} unread` : "Notifications"),
  // Titles + previews (built when shown, never stored).
  message: (name: string) => `New message from ${name}`,
  offer: (name: string) => `${name} made an offer`,
  offerFor: (amount: string, title: string) => `${amount} for ${title}`,
  offerAccepted: (name: string) => `${name} accepted your offer`,
  offerDeclined: (name: string) => `${name} declined your offer`,
  reviewRequest: (name: string) => `Leave a review for ${name}`,
  youSold: (title: string) => `You sold ${title}`,
  youBought: (title: string) => `You bought ${title}`,
  reviewReceived: (name: string) => `${name} left you a review`,
  priceDrop: "Price drop on a saved item",
  priceNow: (title: string, price: string) => `${title} is now ${price}`,
  warning: "You received a warning",
  warningText: "Tap to read why and how to appeal",
  offerTag: "Offer",
  deletedMessage: "This message was deleted",
} as const;
