import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

// Server-side session helpers. These are the real auth checks;
// src/proxy.ts only does a fast cookie check to redirect early.

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

/** Logged-in user, or redirect to /login and come back to `returnTo` afterwards. */
export async function requireUser(returnTo: string) {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  return session.user;
}

