import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "./auth";
import { isAdminVerified } from "./admin/step-up";
import { prisma } from "./prisma";

// Server-side session helpers. These are the real auth checks;
// src/proxy.ts only does a fast cookie check to redirect early.

/** Cached per request: the nav avatar and the page can both call it with one session lookup. */
export const getSession = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  // A timed suspension ("Suspend 7 days") that has ended lifts itself on the user's next request.
  const until = session?.user.suspendedUntil ? new Date(session.user.suspendedUntil) : null;
  if (session && session.user.status === "suspended" && until && until <= new Date()) {
    await prisma.user.update({ where: { id: session.user.id }, data: { status: "active", suspendedUntil: null, moderationReason: null } });
    session.user.status = "active";
    session.user.suspendedUntil = null;
  }
  return session;
});

/**
 * Logged-in admin (role = admin), or a 404 for everyone else so the admin area doesn't reveal itself.
 * Admins also need a fresh email code for this session (step-up, ADMIN_VERIFY.validHours): otherwise → /admin-verify.
 */
export async function requireAdmin(returnTo: string) {
  const user = await requireUser(returnTo);
  if (user.role !== "admin") notFound();
  const session = await getSession();
  if (!session || !(await isAdminVerified(session.session.id))) redirect(`/admin-verify?next=${encodeURIComponent(returnTo)}`);
  return user;
}

/**
 * Logged-in user, or redirect to /login and come back to `returnTo` afterwards.
 * Users who haven't finished onboarding go to /onboarding first, unless `allowIncomplete` (the onboarding page itself).
 * "Finished" = terms accepted, not "has a name": Kakao / Google sign-ups arrive with a name already.
 */
export async function requireUser(returnTo: string, { allowIncomplete = false }: { allowIncomplete?: boolean } = {}) {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  // Account scheduled for deletion: offer to restore it before anything else.
  if (session.user.deletionRequestedAt) redirect("/account/restore");
  if (!allowIncomplete && !isOnboarded(session.user)) redirect(`/onboarding?next=${encodeURIComponent(returnTo)}`);
  return session.user;
}


/** Onboarding done: display name set and Terms + Privacy Policy accepted (the consent record). */
export function isOnboarded(user: { name: string; termsAcceptedAt?: Date | null }) {
  return Boolean(user.name && user.termsAcceptedAt);
}
