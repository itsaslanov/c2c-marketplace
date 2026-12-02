// Notifications as the browser sees them (no database code: client components import this).
import type { IconName } from "@/components/ui/Icon";

export type NotificationTone = "good" | "fair" | "new" | "surface" | "danger";

export type NotificationItem = {
  id: string;
  /** Figma M33 circle: icon + background tone. */
  icon: IconName;
  tone: NotificationTone;
  title: string;
  body: string;
  href: string;
  /** "12 min", "3 h", "Yesterday", "Nov 28". */
  time: string;
  /** Same Korea-time day as now: the "Today" group. */
  today: boolean;
  unread: boolean;
};
