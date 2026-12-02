// Reports + blocking (Figma M11 "Report user", M12 "Report listing", D10 / D11; "Blocked users" in settings).

export const REPORT_REASONS = {
  user: [
    { slug: "scam", label: "Scam or asked to pay outside the app" },
    { slug: "no_show", label: "Didn't show up to the meet-up" },
    { slug: "harassment", label: "Rude, hateful or harassing messages" },
    { slug: "prohibited", label: "Selling prohibited items" },
    { slug: "professional", label: "Professional seller posing as a person" },
    { slug: "other", label: "Something else" },
  ],
  listing: [
    { slug: "prohibited", label: "Prohibited item" },
    { slug: "scam_fake", label: "Looks like a scam or fake" },
    { slug: "misleading", label: "Wrong category or misleading photos" },
    { slug: "already_sold", label: "Item already sold" },
    { slug: "business_ad", label: "Business ad, not a personal sale" },
    { slug: "other", label: "Something else" },
  ],
  // One chat message (M9 menu → Report). Slugs shared with "user" so the A2 queue labels them the same.
  message: [
    { slug: "scam", label: "Scam or asked to pay outside the app" },
    { slug: "harassment", label: "Rude, hateful or harassing" },
    { slug: "spam", label: "Spam or advertising" },
    { slug: "other", label: "Something else" },
  ],
} as const;

export type ReportKind = keyof typeof REPORT_REASONS;

export function isReportReason(kind: ReportKind, slug: unknown) {
  return REPORT_REASONS[kind].some((r) => r.slug === slug);
}

export const REPORT_LIMITS = { detailsMax: 500 } as const;

export const REPORT_COPY = {
  reportUser: "Report user",
  reportListing: "Report this listing",
  reportMessage: "Report message",
  whyMessage: "What's wrong with this message?",
  reportUserLink: "Report this user",
  whyUser: (name: string) => `Why are you reporting ${name}?`,
  whyListing: "What's wrong with this listing?",
  tellUs: "Tell us what happened",
  optional: "Optional",
  userPlaceholder: "What happened, and when? Screenshots help.",
  listingPlaceholder: "Anything that helps us check it.",
  alsoBlock: (name: string) => `Also block ${name}`,
  blockHint: "You won't see each other's listings or messages.",
  // Figma texts are cut off ("Our team review…", "We review …"); endings assumed.
  noteUser: (name: string) => `${name} won't know who reported. Our team reviews every report.`,
  noteListing: "The seller won't know who reported. We review every report.",
  submit: "Submit report",
  submitting: "Sending…",
  pickReason: "Choose a reason.",
  thanksTitle: "Thanks for letting us know",
  thanksText: "Our team will review it. We may contact you if we need more details.",
  done: "Done",
  memberSince: (year: number) => `Member since ${year}`,
  // Blocking
  block: (name: string) => `Block ${name}`,
  unblock: (name: string) => `Unblock ${name}`,
  blockTitle: (name: string) => `Block ${name}?`,
  blockText: "You won't see each other's listings, and neither of you can send messages or offers.",
  blockConfirm: "Block",
  cancel: "Cancel",
  youBlocked: (name: string) => `You blocked ${name}.`,
  chatBlocked: "You can't send messages in this chat.",
  blockedUsers: "Blocked users",
  noBlocked: "You haven't blocked anyone.",
  unblockShort: "Unblock",
  more: "More",
  errors: {
    login: "Please log in again.",
    self: "You can't report or block yourself.",
    notFound: "This no longer exists.",
    tooLong: "Keep it under 500 characters.",
    generic: "Something went wrong. Try again.",
  },
} as const;
