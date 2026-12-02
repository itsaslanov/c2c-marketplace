import { siteConfig } from "@/config/site";
import { EMAIL_CODE } from "@/constants/auth";
import { ACCOUNT_DELETION } from "@/constants/profile";
import { CONTACT, CONTACT_SENTENCE, type LegalDoc } from "./types";

// Keep this in sync with what the code really stores (prisma/schema.prisma) and deletes (src/lib/account/deletion.ts).
const N = siteConfig.name;
const L = siteConfig.legal;

export const PRIVACY: LegalDoc = {
  title: "Privacy Policy",
  intro: `This policy explains what personal information ${N} collects, why, who else handles it, how long we keep it and what you can do about it. It follows the Korean Personal Information Protection Act (PIPA).`,
  sections: [
    {
      id: "who",
      title: "1. Who is responsible",
      blocks: [`${N} is run by ${L.operator}, who is also the privacy officer (개인정보 보호책임자). ${CONTACT_SENTENCE} for anything about your personal information.`],
    },
    {
      id: "collect",
      title: "2. What we collect",
      blocks: [
        "When you sign up and use your account:",
        {
          list: [
            `Email address: to sign you in with a ${EMAIL_CODE.length}-digit code and to contact you about your account.`,
            "Display name, an optional profile photo, and your area (city and district).",
            "The time you accepted the Terms and this policy.",
          ],
        },
        "When you use the service:",
        {
          list: [
            "Listings: title, description, price, condition, category, photos, area and an optional meet-up spot that you type.",
            "Chat messages and price offers, items you save, reviews you give and receive, people you block, and reports you send or that are made about you.",
            "Moderation records: warnings, suspensions and hidden content, with the reason.",
          ],
        },
        "Automatically, to keep you signed in and protect the service:",
        {
          list: [
            "Your IP address, browser type (user agent) and sign-in times, stored with your login session.",
            "Short-lived counters per IP address to limit how many login codes can be sent.",
          ],
        },
        "We don't collect your phone number, real-name or ID verification, exact address, GPS location or payment details, and we don't use advertising or analytics trackers.",
      ],
    },
    {
      id: "why",
      title: "3. Why we use it",
      blocks: [
        {
          list: [
            "To run the service: sign-in, listings, search by area, chats, offers, saves and reviews.",
            "To keep people safe: handle reports, block users, prevent scams, spam and abuse, and enforce the Terms.",
            "To answer you when you contact us, and to meet legal obligations.",
          ],
        },
        "We use this information because it is needed to provide the service you signed up for, and with the consent you give when you create your account.",
      ],
    },
    {
      id: "public",
      title: "4. What other people can see",
      blocks: [
        "Anyone can see your display name, profile photo, area (city and district), the year you joined, your listings, and reviews and ratings about you.",
        "The person you chat with sees your messages and offers. Your email address is never shown to other users, and we never show your exact address.",
      ],
    },
    {
      id: "sharing",
      title: "5. Who else handles it",
      blocks: [
        "We don't sell or rent your information, and we don't share it for advertising. We use these service providers to run the service; they may only use it to do that work for us:",
        {
          list: [
            "Supabase Inc.: hosts our database and photo storage. Servers in Tokyo, Japan. Everything listed in section 2, kept for as long as described in section 7.",
            "Resend, Inc.: sends login-code emails. Servers in the United States. Your email address and the code, for delivering the email.",
            "Vercel Inc.: hosts the website and runs our server code. Servers in Tokyo, Japan, with pages delivered from the location nearest to you. Your IP address and the pages you request, for delivering them and in short-lived server logs.",
          ],
        },
        "Using these providers means your information is transferred outside Korea over the internet while you use the service. You can refuse by not signing up, but we can't run the service without them.",
        "We may also share information when the law requires it, for example with a court order or a police request made under Korean law.",
      ],
    },
    {
      id: "cookies",
      title: "6. Cookies",
      blocks: ["We use one cookie that keeps you signed in. It is needed for the service to work. We don't use advertising or analytics cookies."],
    },
    {
      id: "retention",
      title: "7. How long we keep it",
      blocks: [
        {
          list: [
            "Your account information: until you delete your account.",
            `Login codes: they expire after ${EMAIL_CODE.expiresInSeconds / 60} minutes and are stored only in scrambled (hashed) form.`,
            "Sign-in sessions (with IP address and browser type): until you log out or the session expires after 7 days without use.",
          ],
        },
        `When you delete your account, it is hidden and you are logged out everywhere straight away. You can restore it by logging in within ${ACCOUNT_DELETION.graceDays} days. After that we permanently delete your name, email address, profile photo, area, your listings' text and photos, your saved items and your logins.`,
        "Some things stay, without your name, so other people's records still make sense: messages you sent in chats (shown as from a deleted user), reviews you wrote, and reports and moderation records, which we keep to protect other users.",
        "If Korean law requires us to keep certain records for longer, we'll keep only those, only for the required time, and list them here.",
      ],
    },
    {
      id: "rights",
      title: "8. Your rights",
      blocks: [
        "You can ask to see, correct or delete your personal information, ask us to stop processing it, and withdraw your consent. Much of this you can do yourself:",
        { list: ["Edit your name, photo and area in Settings.", "Delete listings in My listings.", "Delete your whole account in Settings → Delete account."] },
        `For anything else, ${CONTACT}. We'll reply within 10 days.`,
        "If you're not happy with our answer, you can contact the Personal Information Protection Commission (PIPC) or the Personal Information Infringement Report Center (privacy.kisa.or.kr, call 118).",
      ],
    },
    {
      id: "children",
      title: "9. Children",
      blocks: [`${N} is for people aged ${L.minimumAge} and over. We don't knowingly collect information from younger children; if we learn about such an account, we delete it.`],
    },
    {
      id: "security",
      title: "10. How we protect it",
      blocks: [
        {
          list: [
            "All connections are encrypted (HTTPS).",
            "There are no passwords to steal: sign-in uses one-time codes that expire quickly, with a limited number of tries.",
            "The database can't be reached directly from the internet by other apps, and storage keys stay on our servers.",
            "Only the operator can open the admin area, and every admin action is recorded.",
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "11. Changes to this policy",
      blocks: ["If we change this policy, we'll show a notice on the site at least 7 days before the change takes effect (30 days for important changes)."],
    },
  ],
};
