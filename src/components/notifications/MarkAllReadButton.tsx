"use client";

import { useTransition } from "react";
import { NOTIFICATION_COPY as T } from "@/constants/notifications";
import { markAllNotificationsRead } from "@/lib/notifications/actions";

/** M33 header "Mark all read" (Label/S brand). The action refreshes the page afterwards. */
export function MarkAllReadButton() {
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(async () => void (await markAllNotificationsRead()))}
      className="type-label-s text-brand hover:underline disabled:opacity-50"
    >
      {T.markAllRead}
    </button>
  );
}
