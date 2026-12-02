// Reviews (Figma M5 "Leave a review", M6 "Seller reviews").

export const REVIEW_TAGS = [
  { slug: "as_described", label: "Item as described" },
  { slug: "on_time", label: "On time" },
  { slug: "friendly", label: "Friendly" },
  { slug: "fair_price", label: "Fair price" },
  { slug: "quick_replies", label: "Quick replies" },
  { slug: "clean_item", label: "Clean item" },
] as const;

export type ReviewTag = (typeof REVIEW_TAGS)[number]["slug"];

export const isReviewTag = (v: unknown): v is ReviewTag => REVIEW_TAGS.some((t) => t.slug === v);
export const reviewTagLabel = (slug: string) => REVIEW_TAGS.find((t) => t.slug === slug)?.label ?? slug;

/** Label under the stars (M5 shows "Great" for 5). */
export const RATING_LABELS = ["", "Bad", "Not great", "Okay", "Good", "Great"] as const;

export const REVIEW_LIMITS = { bodyMax: 300 } as const;

export const REVIEW_COPY = {
  title: "Leave a review",
  boughtFrom: (price: string, name: string) => `${price} · Bought from ${name}`,
  soldTo: (price: string, name: string) => `${price} · Sold to ${name}`,
  completed: (date: string) => `Deal completed · ${date}`,
  howWas: (name: string) => `How was your deal with ${name}?`,
  wentWell: "What went well?",
  pickAny: "Pick any",
  write: "Write a review",
  optional: "Optional",
  placeholder: "What should others know about this deal?",
  // Figma text is cut off after "shows on Minji's pro…"; ending assumed.
  publicNote: (name: string) => `Your review is public and shows on ${name}'s profile.`,
  submit: "Submit review",
  submitting: "Submitting…",
  pickStars: "Tap the stars to rate the deal.",
  already: "You already reviewed this deal.",
  notAllowed: "You can review a deal after the seller marks it sold to you.",
  backToChat: "Back to chats",
  // M6 list
  reviewsTitle: "Reviews",
  count: (n: number) => (n === 1 ? "1 review" : `${n} reviews`),
  bought: (title: string) => `Bought: ${title}`,
  sold: (title: string) => `Sold: ${title}`,
  none: "No reviews yet. Reviews appear after a completed sale.",
  stars: (n: number) => `${n} out of 5 stars`,
} as const;
