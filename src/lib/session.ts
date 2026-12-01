import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

// Server-side session helpers. These are the real auth checks;
// src/proxy.ts only does a fast cookie check to redirect early.

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

/**
 * Logged-in user, or redirect to /login and come back to `returnTo` afterwards.
 * Users who haven't finished onboarding (no display name yet) go to /onboarding first,
 * unless `allowIncomplete` (the onboarding page itself).
 */
export async function requireUser(returnTo: string, { allowIncomplete = false }: { allowIncomplete?: boolean } = {}) {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  // Account scheduled for deletion: offer to restore it before anything else.
  if (session.user.deletionRequestedAt) redirect("/account/restore");
  if (!allowIncomplete && !session.user.name) redirect(`/onboarding?next=${encodeURIComponent(returnTo)}`);
  return session.user;
}

