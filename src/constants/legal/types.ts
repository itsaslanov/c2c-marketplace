import { siteConfig } from "@/config/site";

// Legal pages (/terms, /privacy, /rules) are data: sections of blocks, rendered by <LegalDocument>.
export type LegalBlock =
  | string
  | { list: readonly string[] }
  /** A row of links to other pages / sections. */
  | { links: readonly { href: string; label: string }[] };

export type LegalSection = { id: string; title: string; blocks: readonly LegalBlock[] };

export type LegalDoc = { title: string; intro: string; sections: readonly LegalSection[] };

const L = siteConfig.legal;

/** How to reach us, in a sentence. Until the email exists, say so honestly. */
export const CONTACT = L.contactEmail ? `email ${L.contactEmail}` : "use the contact email that will be listed here before launch";
/** Same, starting a sentence. */
export const CONTACT_SENTENCE = `${CONTACT[0].toUpperCase()}${CONTACT.slice(1)}`;

export const LEGAL_COPY = {
  lastUpdated: (date: string) => `Last updated: ${date}`,
  draft: "Draft for the test version. These texts will be reviewed by a lawyer before the public launch and may change.",
  contents: "On this page",
  terms: "Terms of Service",
  privacy: "Privacy Policy",
  rules: "Community rules",
  appeal: "Appeal this decision",
  /** E-Commerce Act Art. 20: a mail-order broker must tell users it is not a party to their sales. */
  notParty: `${siteConfig.name} connects buyers and sellers and is not a party to their sales. Each deal is between the buyer and the seller.`,
} as const;
