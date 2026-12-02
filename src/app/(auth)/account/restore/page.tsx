import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCardSkeleton } from "@/components/loading/skeletons";
import { AuthShell } from "@/components/auth/AuthShell";
import { RestoreAccount } from "@/components/profile/RestoreAccount";
import { DELETE_COPY as T } from "@/constants/profile";
import { deletionDueDate } from "@/lib/account/deletion";
import { getSession } from "@/lib/session";

export const metadata = { title: "Restore your account" };

// Shown when someone logs in to an account that is scheduled for deletion (within the 30 days).
export default function RestoreAccountPage() {
  return (
    <AuthShell>
      <Suspense fallback={<AuthCardSkeleton />}>
        <RestoreGate />
      </Suspense>
    </AuthShell>
  );
}

async function RestoreGate() {
  const session = await getSession();
  if (!session) redirect("/login?next=/account/restore");
  const requestedAt = session.user.deletionRequestedAt ? new Date(session.user.deletionRequestedAt) : null;
  if (!requestedAt) redirect("/"); // nothing to restore

  const due = deletionDueDate(requestedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="type-h1 text-ink-strong">{T.restoreTitle}</h1>
        <p className="type-body-m text-muted">{T.restoreText(due)}</p>
      </div>
      <RestoreAccount />
    </>
  );
}
