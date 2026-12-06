import Link from "next/link";
import { Suspense } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { NavAvatar } from "./NavAvatar";
import { ThemeToggle } from "./ThemeToggle";
import { TopNavSearch, TopNavSearchView } from "./TopNavSearch";
import { Wordmark } from "./Wordmark";

// Figma D1 "top nav": 72 high, card bg, bottom border, gap 32.
// Wordmark · search (fill, 44, pill, bg) · theme toggle (not in Figma) · heart · chat · "Sell an item" (Primary M) · avatar 36.
// Desktop only; mobile uses the TabBar + each screen's own app bar.
export function TopNav() {
  return (
    <header className="hidden border-b border-line bg-card lg:block">
      <div className="page-container flex h-[72px] items-center gap-8">
        <Wordmark />

        {/* Shows the current words on /search; reads the URL, so it sits in Suspense (empty box meanwhile). */}
        <Suspense fallback={<TopNavSearchView />}>
          <TopNavSearch />
        </Suspense>

        <nav className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/me/saved" className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-surface">
            <Icon name="heart" label="Saved" />
          </Link>
          <Link href="/chat" className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-surface">
            <Icon name="chat" label="Chats" />
          </Link>
          {/* D29: bell opens the notifications dropdown */}
          <NotificationBell variant="dropdown" />
          <Link href="/listings/new" className={buttonStyles({ size: "m", className: "w-[120px]" })}>
            Sell an item
          </Link>
          <NavAvatar />
        </nav>
      </div>
    </header>
  );
}
