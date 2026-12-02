import { NOTIFICATIONS } from "@/constants/notifications";
import { ACCOUNT_DELETION } from "@/constants/profile";
import { prisma } from "@/lib/prisma";
import { deletePrefix } from "@/lib/storage";

// Account deletion with a 30-day grace period (CLAUDE.md → Privacy, PIPA). Server only.
//
// request: mark the user, log out every device, hide listings (soft delete stamped with the SAME time,
//          so restore can bring back exactly those and not listings the user had deleted before).
// restore: logging in again within the grace period → clear the mark, un-hide those listings.
// purge:   after the grace period → wipe personal data and storage files. The user row stays as an
//          empty shell (no name/email) so future chats/reviews keep working; listings stay soft-deleted.

export function deletionDueDate(requestedAt: Date) {
  return new Date(requestedAt.getTime() + ACCOUNT_DELETION.graceDays * 24 * 60 * 60 * 1000);
}

export async function requestDeletion(userId: string) {
  const now = new Date();
  await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data: { deletionRequestedAt: now } }),
    prisma.listing.updateMany({ where: { sellerId: userId, deletedAt: null }, data: { deletedAt: now } }),
    prisma.session.deleteMany({ where: { userId } }), // logged out on every device
  ]);
}

export async function restoreAccount(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { deletionRequestedAt: true, deletedAt: true } });
  if (!user?.deletionRequestedAt || user.deletedAt) return false;
  await prisma.$transaction([
    prisma.listing.updateMany({ where: { sellerId: userId, deletedAt: user.deletionRequestedAt }, data: { deletedAt: null } }),
    prisma.user.update({ where: { id: userId }, data: { deletionRequestedAt: null } }),
  ]);
  return true;
}

/** Wipe one user's personal data for good. Safe to run twice. */
export async function purgeUser(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { deletedAt: true } });
  if (!user || user.deletedAt) return;

  // Storage first: if this fails, nothing in the DB changed and the next run retries.
  // Whole folders, so photos uploaded but never attached to a listing go too.
  await deletePrefix(`listings/${userId}/`);
  await deletePrefix(`avatars/${userId}/`);

  const now = new Date();
  await prisma.$transaction([
    prisma.listingPhoto.deleteMany({ where: { listing: { sellerId: userId } } }),
    prisma.listing.updateMany({
      where: { sellerId: userId },
      data: { title: "Deleted listing", description: "", meetSpot: null, deletedAt: now },
    }),
    prisma.favorite.deleteMany({ where: { userId } }),
    // Messages stay for the other person, but the kept originals of edited / deleted ones go (Privacy Policy).
    prisma.message.updateMany({ where: { senderId: userId, originalBody: { not: null } }, data: { originalBody: null } }),
    prisma.notification.deleteMany({ where: { userId } }),
    // Audit log rows about this user keep the action, not the name (Privacy Policy section 7).
    prisma.adminAction.updateMany({ where: { targetType: "user", targetId: userId }, data: { targetLabel: "Deleted user" } }),
    prisma.session.deleteMany({ where: { userId } }),
    prisma.account.deleteMany({ where: { userId } }),
    prisma.user.update({
      where: { id: userId },
      data: {
        name: "",
        // Email must stay unique: a placeholder frees the real address for a fresh sign-up.
        email: `deleted-${userId}@deleted.invalid`,
        emailVerified: false,
        image: null,
        city: null,
        district: null,
        deletedAt: now,
      },
    }),
  ]);
}

/** Purge everyone whose grace period has ended. Returns how many accounts were wiped. */
export async function purgeExpiredAccounts(now = new Date()) {
  const cutoff = new Date(now.getTime() - ACCOUNT_DELETION.graceDays * 24 * 60 * 60 * 1000);
  const due = await prisma.user.findMany({
    where: { deletionRequestedAt: { lte: cutoff }, deletedAt: null },
    select: { id: true },
    take: 100, // a batch per run; the scheduler runs again for the rest
  });
  for (const { id } of due) await purgeUser(id);
  return due.length;
}

/**
 * Deletes short-lived records once they are no longer needed (Privacy Policy sections 7–8): expired sign-in
 * sessions, expired login codes, and login-code limit counters whose window ended over a day ago.
 * Runs with the daily purge.
 */
export async function purgeExpiredRecords(now = new Date()) {
  const dayAgoMs = BigInt(now.getTime() - 24 * 60 * 60 * 1000);
  const oldNotifications = new Date(now.getTime() - NOTIFICATIONS.keepDays * 24 * 60 * 60 * 1000);
  const [sessions, codes, counters, notifications] = await prisma.$transaction([
    prisma.session.deleteMany({ where: { expiresAt: { lt: now } } }),
    prisma.verification.deleteMany({ where: { expiresAt: { lt: now } } }),
    prisma.rateLimit.deleteMany({ where: { lastRequest: { lt: dayAgoMs } } }),
    // Read notifications older than NOTIFICATIONS.keepDays (unread ones stay until seen).
    prisma.notification.deleteMany({ where: { readAt: { not: null }, updatedAt: { lt: oldNotifications } } }),
  ]);
  return { sessions: sessions.count, codes: codes.count, counters: counters.count, notifications: notifications.count };
}
