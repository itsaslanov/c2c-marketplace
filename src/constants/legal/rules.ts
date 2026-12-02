import { siteConfig } from "@/config/site";
import { MODERATION } from "@/constants/admin";
import { CONTACT_SENTENCE, type LegalDoc } from "./types";

const N = siteConfig.name;

// /rules. Section ids are linked from the footer (#prohibited, #safety) and the warned / suspended banners.
export const RULES: LegalDoc = {
  title: "Community rules",
  intro: `${N} works because people trust each other. These rules apply to listings, chats, reviews and meet-ups.`,
  sections: [
    {
      id: "respect",
      title: "Be kind and honest",
      blocks: [
        {
          list: [
            "Treat people politely, whatever their language, country or background. No insults, threats, hate or sexual messages.",
            "Answer messages, and tell the other person if you change your mind.",
            "Show up when you agreed to meet. If you can't, say so early.",
          ],
        },
      ],
    },
    {
      id: "listings",
      title: "Honest listings",
      blocks: [
        {
          list: [
            "Real photos of the real item, a clear title, and the right category and condition.",
            "One listing per item. Mark it Reserved or Sold when it is.",
            "Personal items only: no business ads or reselling as a shop.",
          ],
        },
      ],
    },
    {
      id: "prohibited",
      title: "Prohibited items",
      blocks: [
        "Don't list:",
        {
          list: [
            "Weapons, ammunition, fireworks and dangerous chemicals.",
            "Drugs, prescription or over-the-counter medicine, and medical devices that need a licence in Korea (for example contact lenses).",
            "Health supplements (건강기능식품), and cosmetic samples marked \"not for sale\".",
            "Alcohol and tobacco, including e-cigarettes.",
            "Live animals.",
            "Fake, copied or stolen goods.",
            "Adult content and products, and any secretly filmed or non-consensual images.",
            "Accounts, personal information, ID cards, SIM cards with a registered number, or bank cards.",
            "Military or police uniforms and equipment.",
            "Electronics you bought abroad for personal use without Korean KC certification (reselling them breaks the Radio Waves Act).",
            "Tickets bought with bots or resold above their face value.",
            "Homemade food, and recalled or unsafe products.",
            "Anything else that is illegal to sell in Korea.",
          ],
        },
      ],
    },
    {
      id: "safety",
      title: "Meet-up safety tips",
      blocks: [
        {
          list: [
            "Meet in a busy public place, like a station exit or a convenience store, ideally in daylight.",
            "Check the item before you pay. Test electronics.",
            "Pay at the meet-up, in cash or by bank transfer once you have the item. Never send a deposit to someone you haven't met.",
            "Keep the conversation in the app, and be careful with anyone who wants to move to another messenger or asks for personal details.",
            "Trust your feeling: if a deal seems too good to be true, it probably is.",
            "In danger? Call the police on 112.",
          ],
        },
      ],
    },
    {
      id: "reviews",
      title: "Reviews",
      blocks: ["Review only real deals, and say what actually happened. Don't trade reviews with friends or other accounts."],
    },
    {
      id: "enforcement",
      title: "What happens if rules are broken",
      blocks: [
        "Use Report on a listing, a profile or in a chat, and Block to stop someone from contacting you.",
        {
          list: [
            `A listing reported by ${MODERATION.autoHideReporters} different people is hidden until we review it.`,
            "We may hide listings or reviews and send a warning.",
            `Serious or repeated problems lead to a ${MODERATION.suspendDays}-day suspension (you can browse, but not chat, make offers or post), or a permanent ban.`,
          ],
        },
        `Think we made a mistake, or does a post violate your rights (privacy, defamation, copyright)? ${CONTACT_SENTENCE} and tell us why.`,
        { links: [{ href: "/terms", label: "Terms of Service" }, { href: "/privacy", label: "Privacy Policy" }] },
      ],
    },
  ],
};
