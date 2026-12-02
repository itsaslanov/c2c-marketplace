"use server";

import { refresh } from "next/cache";
import { NOTIFICATIONS } from "@/constants/notifications";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { getNotifications, getUnreadNotificationCount } from "./queries";
import type { NotificationItem } from "./types";

// Bell badge polling, the desktop dropdown (D29) and marking read. Only ever the signed-in user's own rows.

type Fail = { ok: false };

export async function pollUnreadNotifications(): Promise<{ ok: true; count: number } | Fail> {
  const session = await getSession();
  if (!session) return { ok: false };
  return { ok: true, count: await getUnreadNotificationCount(session.user.id) };
}

/** D29 dropdown contents (loaded when it opens). */
export async function loadNotifications(): Promise<{ ok: true; items: NotificationItem[] } | Fail> {
  const session = await getSession();
  if (!session) return { ok: false };
  return { ok: true, items: await getNotifications(session.user.id, NOTIFICATIONS.dropdownSize, new Date()) };
}

/** Opening one notification. */
export async function markNotificationRead(id: string): Promise<{ ok: boolean }> {
  if (typeof id !== "string" || id.length > 64) return { ok: false };
  const session = await getSession();
  if (!session) return { ok: false };
  await prisma.notification.updateMany({ where: { id, userId: session.user.id, readAt: null }, data: { readAt: new Date() } });
  return { ok: true };
}

export async function markAllNotificationsRead(): Promise<{ ok: boolean }> {
  const session = await getSession();
  if (!session) return { ok: false };
  await prisma.notification.updateMany({ where: { userId: session.user.id, readAt: null }, data: { readAt: new Date() } });
  refresh();
  return { ok: true };
}
