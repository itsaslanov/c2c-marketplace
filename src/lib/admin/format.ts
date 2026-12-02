import type { BadgeTone } from "@/components/ui/Badge";
import { ADMIN_COPY } from "@/constants/admin";

// Prisma-free admin display helpers (safe for client components too).

type StatusInput = { status: string; suspendedUntil: Date | null; deletedAt?: Date | null };

/** A4 / A5 status chip. A ban is "suspended" with no end date. */
export function userStatusChip(u: StatusInput, now: Date): { label: string; tone: BadgeTone } {
  const S = ADMIN_COPY.status;
  if (u.deletedAt) return { label: S.deleted, tone: "neutral" };
  if (u.status === "suspended" && !u.suspendedUntil) return { label: S.banned, tone: "danger" };
  if (u.status === "suspended" && u.suspendedUntil) {
    const days = Math.max(1, Math.ceil((u.suspendedUntil.getTime() - now.getTime()) / 86_400_000));
    return { label: ADMIN_COPY.daysLeft(days), tone: "danger" };
  }
  if (u.status === "warned") return { label: S.warned, tone: "warning" };
  return { label: S.active, tone: "success" };
}

const KST = "Asia/Seoul";

/** "Nov 30, 23:12" (Korea time). */
export function formatAdminTime(d: Date) {
  return new Intl.DateTimeFormat("en-US", { timeZone: KST, month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(d);
}

/** "Nov 28". */
export function formatAdminDay(d: Date) {
  return new Intl.DateTimeFormat("en-US", { timeZone: KST, month: "short", day: "numeric" }).format(d);
}

/** "Mar 2025". */
export function formatMonthYear(d: Date) {
  return new Intl.DateTimeFormat("en-US", { timeZone: KST, month: "short", year: "numeric" }).format(d);
}

const KST_OFFSET = 9 * 3_600_000;

/** Midnight in Korea, `daysAgo` days before `now`, as a real Date (for createdAt >= … filters). */
export function kstDayStart(now: Date, daysAgo = 0) {
  const k = new Date(now.getTime() + KST_OFFSET); // its UTC fields now read as Korea time
  return new Date(Date.UTC(k.getUTCFullYear(), k.getUTCMonth(), k.getUTCDate() - daysAgo) - KST_OFFSET);
}

/** "2026-12-02" for the Korea day that `d` falls in. */
export function kstDateKey(d: Date) {
  return new Date(d.getTime() + KST_OFFSET).toISOString().slice(0, 10);
}

/** Hour of day in Korea (0–23). */
export function kstHour(now: Date) {
  return new Date(now.getTime() + KST_OFFSET).getUTCHours();
}

/** "Wednesday, 2 December" (Korea time). */
export function formatLongDay(d: Date) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: KST, weekday: "long", day: "numeric", month: "long" }).format(d);
}
