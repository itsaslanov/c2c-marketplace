// What warned / suspended users see (Figma M21 / M22 / M23, D19–D21).
// Banner links ("Appeal this decision" once siteConfig.legal.contactEmail is set, "Community rules"): AccountStatusBanner.
// The admin's internal note is never shown to the user, so these texts are general.

export const MODERATION_COPY = {
  warnedTitle: "You received a warning",
  warnedReason: "People reported your account and an admin agreed. Please follow the community rules, or your account may be suspended.",
  suspendedTitle: (days: number | null) => (days === null ? "Your account is suspended" : `Your account is suspended for ${days} ${days === 1 ? "day" : "days"}`),
  suspendedUntil: (date: string) => `Suspended until ${date}, after reports from other people.`,
  bannedReason: "Your account was suspended after reports from other people.",
  canDo: "You can still browse and save listings",
  cantDo: "You can't chat, make offers or post listings",
  cantChatTitle: "You can't chat right now",
  cantChatBody: (until: string | null) =>
    until ? `Your account is suspended until ${until}. You can still browse and save listings.` : "Your account is suspended. You can still browse and save listings.",
  gotIt: "Got it",
} as const;
