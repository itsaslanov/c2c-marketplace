import { siteConfig } from "@/config/site";
import { ACCOUNT_DELETION } from "@/constants/profile";
import { MODERATION } from "@/constants/admin";
import { CONTACT, CONTACT_SENTENCE, type LegalDoc } from "./types";

// Written for Korean law: Act on the Regulation of Terms and Conditions (no unfair clauses), Act on Consumer
// Protection in Electronic Commerce Art. 20 (a mail-order broker must say it is not a party to the sale),
// Network Act Art. 44-2 (temporary takedown on a rights complaint), Copyright Act Art. 103, Civil Act (minors).
const N = siteConfig.name;
const L = siteConfig.legal;

export const TERMS: LegalDoc = {
  title: "Terms of Service",
  intro: `These terms are the agreement between you and ${L.operator}, who runs ${N} ("we", "us"). By creating an account you agree to them; if you only browse, the parts about using the site apply. Please also read our Privacy Policy and Community rules, which are part of these terms.`,
  sections: [
    {
      id: "what",
      title: `1. What ${N} is`,
      blocks: [
        `${N} is a place where people living in Korea list their own secondhand items, chat, and agree to meet up to buy and sell.`,
        `${N} only connects buyers and sellers (a mail-order broker, 통신판매중개자, under the Korean E-Commerce Act). We are not a party to any sale. We don't sell items, take payments, ship, inspect or guarantee items. Each deal is a contract between the buyer and the seller, and they are responsible for it.`,
        `${N} is free to use. If we ever add paid features, we'll tell you the price and terms first, and you'll only pay if you choose to.`,
        { links: [{ href: "/privacy", label: "Privacy Policy" }, { href: "/rules", label: "Community rules" }] },
      ],
    },
    {
      id: "account",
      title: "2. Your account",
      blocks: [
        {
          list: [
            `You must be at least ${L.minimumAge} years old.`,
            "If you're under 19, you're a minor under Korean law: ask a parent or guardian before buying or selling. A deal a minor makes without their agreement may be cancelled under the Civil Act.",
            "One account per person, for personal use. Use your own email address and keep access to it safe: we sign you in with a 6-digit code sent to that address, or through your own Kakao or Google account if you choose.",
            "To post listings you need to link your own Kakao account. One Kakao account can be linked to only one account here.",
            "Give a display name and area that are true and not misleading. Don't pretend to be someone else.",
            "You are responsible for what happens in your account. If you think someone else is using it, tell us straight away.",
          ],
        },
      ],
    },
    {
      id: "listings",
      title: "3. Listings",
      blocks: [
        {
          list: [
            "Only list items you own and are allowed to sell, as a private person. Shops and businesses can't sell on the service.",
            "Describe the item honestly: title, condition, price and photos must match the real item. Use photos you took or have the right to use.",
            "Prices are in Korean won. \"Free\" means free.",
            "Some items can't be listed at all. See the prohibited items in our Community rules.",
            "We may hide or remove a listing that breaks these terms, the rules or the law.",
          ],
        },
      ],
    },
    {
      id: "deals",
      title: "4. Chats, offers and deals",
      blocks: [
        "Offers and messages help you agree on a deal, but a deal only happens when you both meet and complete it. Either side can still say no before that.",
        "Meet in a public place, check the item before you pay, and never send money in advance to someone you haven't met. Keep the conversation in the app, so there's a record if you need to report a problem.",
        "Problems with an item or a deal (for example the item isn't as described) are for the buyer and the seller to sort out. We'll help where we can: you can report the other person, and we'll act under these terms. Where a crime is involved, contact the police (112); we'll cooperate with lawful requests from them.",
        "For a dispute you can't settle, you can also ask the Korea Consumer Agency for advice (call 1372, ccn.go.kr) or the E-Commerce Mediation Committee (ecmc.or.kr).",
      ],
    },
    {
      id: "reviews",
      title: "5. Reviews",
      blocks: ["After a deal, the buyer and the seller can review each other. Reviews must be honest and about that deal. We may hide fake, traded or abusive reviews."],
    },
    {
      id: "content",
      title: "6. Your content",
      blocks: [
        "You keep the rights to what you post (listings, photos, messages, reviews). You let us store, show, resize and copy it as needed to run the service, only for that purpose and only while it is on the service. We don't use it for advertising.",
        "You're responsible for what you post, and it must not break the law or anyone's rights.",
        "What happens to your content when you delete your account is explained in the Privacy Policy.",
      ],
    },
    {
      id: "rights-complaints",
      title: "7. If a post violates your rights",
      blocks: [
        `If a listing, photo, review or message invades your privacy, defames you or infringes your copyright, ${CONTACT} with a link to it and why. We may hide it while we look into it; under the Network Act, a post can be blocked temporarily for up to 30 days. We'll tell the person who posted it, who can respond.`,
      ],
    },
    {
      id: "not-allowed",
      title: "8. What you must not do",
      blocks: [
        {
          list: [
            "Scam, mislead or pressure other people, or ask them to pay before meeting.",
            "Harass, threaten or insult anyone, or post hateful or sexual content.",
            "Post spam, ads for a business, or the same listing many times.",
            "Create fake accounts, trade reviews, or use the service to collect other people's information.",
            "Scrape the service, break or overload it, or get around its limits or safety features.",
            "Do anything that is illegal in Korea.",
          ],
        },
      ],
    },
    {
      id: "moderation",
      title: "9. Reports, warnings and suspensions",
      blocks: [
        `Anyone can report a listing or a person. A listing reported by ${MODERATION.autoHideReporters} different people is hidden automatically until we review it.`,
        `If you break these terms, the rules or the law, we may hide your listings or reviews, warn you, suspend your account for ${MODERATION.suspendDays} days, or close it for good, depending on how serious it is and whether it happened before. A suspended account can still browse and save listings, but can't chat, make offers or post. A warning or suspension is shown in the app, every action we take is recorded with its reason, and we'll tell you that reason if you ask.`,
        `If you think we got it wrong, ${CONTACT} and tell us why. A person will look at it again and answer you.`,
      ],
    },
    {
      id: "delete",
      title: "10. Leaving, and closing accounts",
      blocks: [
        `You can delete your account at any time in Settings. You have ${ACCOUNT_DELETION.graceDays} days to change your mind by logging in again; after that it is deleted for good.`,
        "We may close an account that seriously or repeatedly breaks these terms, or that is used for crime. Except in urgent cases (such as fraud or danger to others), we'll tell you the reason first.",
      ],
    },
    {
      id: "our-part",
      title: "11. What we do",
      blocks: [
        "We'll run the service carefully, protect your personal information as described in the Privacy Policy, handle reports and complaints, and answer your messages within a reasonable time.",
        `${N} is new and still being built. Features may change, and the service may sometimes be unavailable, for example for maintenance or because of a provider outage. We may stop the service; if we do, we'll tell you at least 30 days in advance on the site where we can.`,
      ],
    },
    {
      id: "liability",
      title: "12. Liability",
      blocks: [
        "As a broker, we are not responsible for the items, for deals between users, or for what users do at a meet-up, unless we caused the harm ourselves.",
        "We're also not responsible for problems we couldn't reasonably prevent, such as natural disasters, outages of our providers or internet services, or harm caused by your own fault (for example sharing access to your email).",
        "Nothing in these terms limits our liability for harm caused by our intentional acts or gross negligence, or any liability that can't be limited under Korean law.",
      ],
    },
    {
      id: "changes",
      title: "13. Changes to these terms",
      blocks: [
        "If we change these terms, we'll show a notice on the site at least 7 days before the change takes effect, or 30 days if the change is to your disadvantage, explaining what changes.",
        "If you don't agree with the change, you can delete your account before it takes effect. If you keep using the service after that date, the new terms apply.",
      ],
    },
    {
      id: "law",
      title: "14. Law and disputes",
      blocks: [
        "These terms are governed by the laws of the Republic of Korea. A dispute with us goes to the competent court under the Korean Civil Procedure Act.",
        "If one part of these terms isn't valid, the rest still applies. These terms are written in English.",
      ],
    },
    {
      id: "contact",
      title: "15. Contact",
      blocks: [`Questions about these terms? ${CONTACT_SENTENCE}.`, `These terms take effect on ${L.lastUpdated}.`],
    },
  ],
};
