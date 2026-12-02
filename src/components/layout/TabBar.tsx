"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { TAB_BAR_ITEMS } from "@/constants/navigation";
import { cn } from "@/lib/cn";

// Figma M1 "tab bar": 84 high (56 tabs + 20 bottom padding), card bg, top border.
// Tabs 70×56: icon + Label/S (ink-strong when active, muted otherwise). Sell = 48px action circle.
// Mobile only, fixed to the bottom of the screen.
function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Reads the URL to highlight the current tab. Render inside <Suspense fallback={<TabBarView />}>. */
export function TabBar() {
  return <TabBarView pathname={usePathname()} />;
}

// Screens with their own bottom bar (M4 post bar, M2 action bar, chat composer) hide the tab bar.
const HIDDEN_ON = [/^\/listings\/[^/]+/, /^\/chat\/[^/]+/, /^\/reviews\//];

/** The bar itself. Without a pathname (Suspense fallback) no tab is highlighted. */
export function TabBarView({ pathname = "" }: { pathname?: string }) {
  if (HIDDEN_ON.some((re) => re.test(pathname))) return null;

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-line bg-card px-2 pb-[max(20px,env(safe-area-inset-bottom))] lg:hidden"
    >
      {TAB_BAR_ITEMS.map((item) => {
        // "Me" stays inactive on /me/saved, which has its own tab.
        const active = !!pathname && isActive(pathname, item.href) && !(item.href === "/me" && pathname.startsWith("/me/saved"));

        if (item.primary) {
          return (
            <Link key={item.href} href={item.href} className="flex h-14 w-[70px] items-center justify-center">
              <span className="flex size-12 items-center justify-center rounded-pill bg-action text-action-ink">
                <Icon name={item.icon} label={item.label} />
              </span>
            </Link>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn("flex h-14 w-[70px] flex-col items-center justify-center gap-1", active ? "text-ink-strong" : "text-muted")}
          >
            <Icon name={item.icon} filled={active && item.icon === "heart"} />
            <span className="type-label-s">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
