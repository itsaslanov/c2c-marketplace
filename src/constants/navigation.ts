import type { IconName } from "@/components/ui/Icon";

// Mobile bottom tab bar (Figma M1 "tab bar"). The middle item is the Sell button.
export const TAB_BAR_ITEMS: ReadonlyArray<{ href: string; label: string; icon: IconName; primary?: boolean }> = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/me/saved", label: "Saved", icon: "heart" },
  { href: "/listings/new", label: "Sell", icon: "plus", primary: true },
  { href: "/chat", label: "Chats", icon: "chat" },
  { href: "/me", label: "Me", icon: "user" },
];

// Desktop footer (Figma D1 "footer"). TODO: these pages don't exist yet.
export const FOOTER_LINKS = [
  // "How it works" / "Help" from the design come later (no pages yet).
  { href: "/rules#safety", label: "Safety tips" },
  { href: "/rules#prohibited", label: "Prohibited items" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
] as const;
