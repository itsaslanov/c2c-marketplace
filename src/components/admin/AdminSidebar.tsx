"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark } from "@/components/layout/Wordmark";
import { Avatar } from "@/components/ui/Avatar";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ADMIN_COPY, ADMIN_NAV } from "@/constants/admin";
import { cn } from "@/lib/cn";

// Figma A1–A7 sidebar: 248 wide, card, right border, padding 24/16, gap 4.
// Nav item: padding 10/12, gap 10, radius 10; selected = surface + Label/M ink-strong, else Body/M ink.
const ICONS: Record<(typeof ADMIN_NAV)[number]["href"], IconName> = {
  "/admin": "home",
  "/admin/reports": "flag",
  "/admin/listings": "tag",
  "/admin/users": "user",
  "/admin/reviews": "star",
  "/admin/audit-log": "clock",
};

export function AdminSidebar({ openReports, me }: { openReports: number; me: { name: string; avatarUrl: string | null } }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <aside className="sticky top-0 flex h-screen w-[248px] shrink-0 flex-col gap-1 border-r border-line bg-card px-4 py-6">
      <div className="flex items-center gap-2 pb-5 pl-2">
        <Wordmark />
        <span className="type-label-s rounded-pill bg-surface px-2 py-[3px] text-muted">{ADMIN_COPY.admin}</span>
      </div>

      <nav className="flex flex-col gap-1">
        {ADMIN_NAV.map(({ href, label }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-3 py-2.5 transition",
                active ? "type-label-m bg-surface text-ink-strong" : "type-body-m text-ink hover:bg-surface",
              )}
            >
              <Icon name={ICONS[href]} size={20} />
              <span className="flex-1">{label}</span>
              {href === "/admin/reports" && openReports > 0 && (
                <span className="type-label-s rounded-pill bg-danger-soft px-2 py-[3px] text-danger">{openReports}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-2.5 p-2">
        <Avatar size={32} src={me.avatarUrl} alt="" />
        <div className="flex min-w-0 flex-col">
          <span className="type-label-m truncate text-ink-strong">{me.name}</span>
          <span className="type-meta text-muted">{ADMIN_COPY.roleAdmin}</span>
        </div>
      </div>
    </aside>
  );
}
