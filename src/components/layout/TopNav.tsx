import Form from "next/form";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { HOME_COPY } from "@/constants/copy";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { NavAvatar } from "./NavAvatar";
import { Wordmark } from "./Wordmark";

// Figma D1 "top nav": 72 high, card bg, bottom border, gap 32.
// Wordmark · search (fill, 44, pill, bg) · heart · chat · "Sell an item" (Primary M) · avatar 36.
// Desktop only; mobile uses the TabBar + each screen's own app bar.
export function TopNav() {
  return (
    <header className="hidden border-b border-line bg-card lg:block">
      <div className="page-container flex h-[72px] items-center gap-8">
        <Wordmark />

        <Form action="/search" role="search" className="flex h-11 flex-1 items-center gap-3 rounded-pill border border-line bg-bg px-4 focus-within:border-ink-strong">
          <Icon name="search" size={20} className="text-muted" />
          <input
            name="q"
            type="search"
            placeholder={HOME_COPY.desktopSearchPlaceholder}
            aria-label="Search"
            className="type-body-m h-full flex-1 bg-transparent text-ink-strong outline-none placeholder:text-muted"
          />
        </Form>

        <nav className="flex items-center gap-2">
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
