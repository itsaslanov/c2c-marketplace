// Brand is not decided yet. Never hardcode the name: import siteConfig instead.
export const siteConfig = {
  name: "Nabi",
  description: "Buy and sell secondhand items with foreigners living in Korea.",
  copyrightYear: 2026,
  /** Used by /terms, /privacy, /rules. TODO before launch: contact email + lawyer review (then draft: false). */
  legal: {
    /** The operator ("we") and privacy officer. An individual for now; a business name later. */
    operator: "Azizbek Aslanov",
    /** Public contact for privacy requests, appeals and support. Empty = not set yet (pages say so). */
    contactEmail: "",
    minimumAge: 14,
    lastUpdated: "2 December 2026",
    /** Shows a "draft" notice on the legal pages until a lawyer has reviewed them. */
    draft: true,
  },
} as const;
