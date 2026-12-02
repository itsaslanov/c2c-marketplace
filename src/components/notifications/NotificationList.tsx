"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { NOTIFICATION_COPY as T } from "@/constants/notifications";
import { cn } from "@/lib/cn";
import { markNotificationRead } from "@/lib/notifications/actions";
import type { NotificationItem, NotificationTone } from "@/lib/notifications/types";

// Figma M33 / D29 list: "Today" / "Earlier" (Label/S muted, gap 16), rows padding 12/0, gap 12:
// circle 40 (tone bg + icon) · title (unread Label/M, read Body/M, ink-strong) · body (Body/S muted) · time (Meta muted).

const TONES: Record<NotificationTone, string> = {
  good: "bg-cond-good-bg text-cond-good-ink",
  fair: "bg-cond-fair-bg text-cond-fair-ink",
  new: "bg-cond-new-bg text-cond-new-ink",
  surface: "bg-surface text-ink",
  danger: "bg-danger-soft text-danger",
};

type Props = { items: NotificationItem[]; onOpen?: () => void };

export function NotificationList({ items, onOpen }: Props) {
  const router = useRouter();
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-surface text-muted">
          <Icon name="bell" size={24} />
        </span>
        <p className="type-label-m text-ink-strong">{T.empty}</p>
        <p className="type-body-s text-muted">{T.emptyText}</p>
      </div>
    );
  }

  const open = (n: NotificationItem) => {
    onOpen?.();
    if (n.unread) void markNotificationRead(n.id);
    router.push(n.href);
  };

  const groups = [
    { label: T.today, list: items.filter((n) => n.today) },
    { label: T.earlier, list: items.filter((n) => !n.today) },
  ].filter((g) => g.list.length > 0);

  return (
    <div className="flex flex-col gap-4">
      {groups.map((g) => (
        <section key={g.label} className="flex flex-col">
          <h3 className="type-label-s text-muted">{g.label}</h3>
          {g.list.map((n) => (
            <button key={n.id} type="button" onClick={() => open(n)} className="flex gap-3 rounded-sm py-3 text-left hover:bg-surface/60">
              <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", TONES[n.tone])}>
                <Icon name={n.icon} size={20} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className={cn("text-ink-strong", n.unread ? "type-label-m" : "type-body-m")}>{n.title}</span>
                <span className="type-body-s truncate text-muted">{n.body}</span>
                <span className="type-meta text-muted">{n.time}</span>
              </span>
              {n.unread && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />}
            </button>
          ))}
        </section>
      ))}
    </div>
  );
}
