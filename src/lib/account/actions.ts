"use server";

import { redirect } from "next/navigation";
import { ACCOUNT_DELETION, DELETE_COPY } from "@/constants/profile";
import { getSession } from "@/lib/session";
import { deletionDueDate, purgeUser, requestDeletion, restoreAccount } from "./deletion";

// Settings → "Delete account" and the restore screen. Order (CLAUDE.md): validate → session → write.

export async function requestAccountDeletion(confirmText: string): Promise<{ ok: false; error: string } | never> {
  if (confirmText !== ACCOUNT_DELETION.confirmWord) return { ok: false, error: DELETE_COPY.wrongWord(ACCOUNT_DELETION.confirmWord) };

  const session = await getSession();
  if (!session) redirect("/login");
  await requestDeletion(session.user.id); // also deletes all sessions → logged out everywhere

  redirect("/account/deleted");
}

export async function restoreMyAccount(): Promise<{ ok: false; error: string } | never> {
  const session = await getSession();
  if (!session) redirect("/login?next=/account/restore");

  const requestedAt = session.user.deletionRequestedAt ? new Date(session.user.deletionRequestedAt) : null;
  if (requestedAt && deletionDueDate(requestedAt) <= new Date()) {
    // Too late: the grace period is over. Finish the deletion now instead of restoring.
    await purgeUser(session.user.id);
    redirect("/");
  }

  await restoreAccount(session.user.id);
  redirect("/me/listings");
}
