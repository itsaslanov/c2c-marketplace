import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { NotificationsSkeleton } from "@/components/loading/skeletons";
import { MarkAllReadButton } from "@/components/notifications/MarkAllReadButton";
import { NotificationList } from "@/components/notifications/NotificationList";
import { Icon } from "@/components/ui/Icon";
import { NOTIFICATIONS, NOTIFICATION_COPY as T } from "@/constants/notifications";
import { getNotifications } from "@/lib/notifications/queries";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Notifications" };

// Figma M33 (mobile page). Desktop uses the D29 dropdown from the top nav; this page is the full list there too.
// Header (padding 56/20/12/20 on mobile: back · "Notifications" H3 · "Mark all read" Label/S brand) · body (padding 8/20).
export default function NotificationsPage() {
  return (
    <div className="lg:page-container lg:max-w-[640px] lg:pt-12 lg:pb-24">
      <Suspense fallback={<NotificationsSkeleton />}>
        <Notifications />
      </Suspense>
    </div>
  );
}

async function Notifications() {
  const user = await requireUser("/me/notifications");
  await connection(); // "12 min" labels use the current time
  const items = await getNotifications(user.id, NOTIFICATIONS.pageSize, new Date());
  const unread = items.some((n) => n.unread);

  return (
    <>
      <header className="flex items-center gap-3 px-5 pt-3 pb-3 lg:px-0 lg:pb-6">
        <Link href="/me" className="-ml-2 flex size-11 items-center justify-center text-ink lg:hidden">
          <Icon name="chevron-left" label={T.back} />
        </Link>
        <h1 className="type-h3 flex-1 text-ink-strong lg:type-h1">{T.title}</h1>
        {unread && <MarkAllReadButton />}
      </header>
      <div className="px-5 pt-2 pb-8 lg:px-0">
        <NotificationList items={items} />
      </div>
    </>
  );
}
