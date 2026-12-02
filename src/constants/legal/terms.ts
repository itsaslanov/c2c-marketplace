import { siteConfig } from "@/config/site";
import { ACCOUNT_DELETION } from "@/constants/profile";
import { MODERATION } from "@/constants/admin";
import { CONTACT, CONTACT_SENTENCE, type LegalDoc } from "./types";

const N = siteConfig.name;
const L = siteConfig.legal;

export const TERMS: LegalDoc = {
  title: "Terms of Service",
  intro: `These terms are the agreement between you and ${L.operator}, who runs ${N} ("we", "us"). By creating an account or using ${N}, you agree to them. Please also read our Privacy Policy and Community rules.`,
  sections: [
    {
      id: "what",
      title: `1. What ${N} is`,
      blocks: [
        `${N} is a place where people living in Korea list secondhand items, chat, and agree to meet up to buy and sell.`,
        "We are not a party to any sale. We don't take payments, ship items, inspect items or guarantee them. Each deal is between the buyer and the seller.",
        `${N} is free to use.`,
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
            "One account per person. Use your own email address and keep access to it safe: we sign you in with a 6-digit code sent to that address.",
            "Give a display name and area that are true and not misleading. Don't pretend to be someone else.",
            "You are responsible for what happens in your account.",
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
            "Only list items you own and are allowed to sell.",
            "Describe the item honestly: title, condition, price and photos must match the real item. Use photos you took or have the right to use.",
            "Prices are in Korean won. \"Free\" means free.",
            "Some items can't be listed at all. See the prohibited items in our Community rules.",
            "We may hide or remove a listing that breaks these terms or the rules.",
          ],
        },
      ],
    },
    {
      id: "deals",
      title: "4. Chats, offers and deals",
      blocks: [
        "Offers and messages help you agree on a deal, but a deal only happens when you both meet and complete it. Either side can still say no before that.",
        "Meet in a public place, check the item before you pay, and never send money in advance to someone you haven't met. Keep the conversation in the app so we can help if you report a problem.",
        "We are not responsible for what users do at a meet-up or for the condition of items. If something goes wrong, report it to us; where a crime is involved, also contact the police (112).",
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
        "You keep the rights to what you post (listings, photos, messages, reviews). You give us permission to store, show, resize and copy it as needed to run the service, only for that purpose and only while it is on the service.",
        "What happens to your content when you delete your account is explained in the Privacy Policy.",
      ],
    },
    {
      id: "not-allowed",
      title: "7. What you must not do",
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
      title: "8. Reports, warnings and suspensions",
      blocks: [
        `Anyone can report a listing or a person. A listing reported by ${MODERATION.autoHideReporters} different people is hidden until we review it.`,
        `If you break these terms or the rules, we may hide your listings or reviews, warn you, suspend your account for ${MODERATION.suspendDays} days, or close it for good. A suspended account can still browse and save listings, but can't chat, make offers or post. Every action we take is recorded.`,
        `If you think we got it wrong, ${CONTACT} and tell us why. We will look at it again.`,
      ],
    },
    {
      id: "delete",
      title: "9. Leaving",
      blocks: [
        `You can delete your account at any time in Settings. You have ${ACCOUNT_DELETION.graceDays} days to change your mind by logging in again; after that it is deleted for good.`,
        "We may close accounts that seriously or repeatedly break these terms.",
      ],
    },
    {
      id: "service",
      title: "10. Changes to the service",
      blocks: [
        `${N} is new and still being built. Features may change, and the service may sometimes be unavailable. We may stop the service; if we do, we'll tell you in advance where we can.`,
      ],
    },
    {
      id: "liability",
      title: "11. Liability",
      blocks: [
        "To the extent the law allows, we are not liable for deals between users, for items, or for losses caused by other users. Nothing in these terms limits liability that can't be limited under Korean law, including for our intentional acts or gross negligence.",
      ],
    },
    {
      id: "changes",
      title: "12. Changes to these terms",
      blocks: ["If we change these terms, we'll show a notice on the site at least 7 days before the change takes effect (30 days if the change is to your disadvantage). If you keep using the service after that, the new terms apply."],
    },
    {
      id: "law",
      title: "13. Law and disputes",
      blocks: ["These terms are governed by the laws of the Republic of Korea. Disputes go to the competent court under the Korean Civil Procedure Act."],
    },
    {
      id: "contact",
      title: "14. Contact",
      blocks: [`Questions about these terms? ${CONTACT_SENTENCE}.`],
    },
  ],
};
