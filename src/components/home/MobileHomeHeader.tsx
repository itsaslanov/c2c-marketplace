import Link from "next/link";
import { Wordmark } from "@/components/layout/Wordmark";
import { Icon } from "@/components/ui/Icon";
import { HOME_COPY } from "@/constants/copy";

// Figma M1: "app bar" (56, padding 0/16, wordmark + bell 44) and
// "search block" (padding 16/16/0/16, gap 16): H1 headline, search field, location.
export function MobileHomeHeader() {
  return (
    <div className="bg-card lg:hidden">
      <div className="flex h-14 items-center justify-between px-4">
        <Wordmark />
        <Link href="/me/notifications" className="-mr-2.5 flex size-11 items-center justify-center text-ink">
          <Icon name="bell" label="Notifications" />
        </Link>
      </div>

      <div className="flex flex-col gap-4 px-4 pt-4">
        <h1 className="type-h1 text-ink-strong">{HOME_COPY.mobileHeadline}</h1>

        {/* search field: 52 high, pill, padding 0/6/0/16, gap 12 */}
        <form action="/search" role="search" className="flex h-[52px] items-center gap-3 rounded-pill border border-line bg-card pr-1.5 pl-4 focus-within:border-ink-strong">
          <Icon name="search" size={20} className="text-ink" />
          <input
            name="q"
            type="search"
            placeholder={HOME_COPY.mobileSearchPlaceholder}
            aria-label="Search"
            className="type-body-m h-full min-w-0 flex-1 bg-transparent text-ink-strong outline-none placeholder:text-muted"
          />
          <Link href="/search" className="flex size-10 shrink-0 items-center justify-center rounded-pill bg-surface text-ink">
            <Icon name="sliders" size={20} label="Filters" />
          </Link>
        </form>

        {/* location: gap 6, pin + Label/S + chevron-down */}
        <Link href="/area" className="flex items-center gap-1.5 self-start text-ink">
          <Icon name="pin" size={16} />
          <span className="type-label-s">{HOME_COPY.allLocations}</span>
          <Icon name="chevron-down" size={16} />
        </Link>
      </div>
    </div>
  );
}
