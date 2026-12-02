"use server";

import { refresh } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

// Settings → Logged-in devices. Deleting a Session row logs that browser out on its next request
// (no session cookie cache is configured, so Better Auth always checks the database).
// Only the session id reaches the browser, never its token.

type Result = { ok: true } | { ok: false; error: string };
const LOGGED_OUT: Result = { ok: false, error: "Please log in again." };

/** Log out one other device. The current one is logged out with the normal "Log out" instead. */
export async function revokeSession(sessionId: string): Promise<Result> {
  if (typeof sessionId !== "string" || !sessionId) return { ok: false, error: "Something went wrong. Try again." };
  const session = await getSession();
  if (!session) return LOGGED_OUT;
  if (sessionId === session.session.id) return { ok: false, error: "That's this device. Use Log out instead." };

  await prisma.session.deleteMany({ where: { id: sessionId, userId: session.user.id } }); // only your own
  refresh();
  return { ok: true };
}

/** Log out every device except this one. */
export async function revokeOtherSessions(): Promise<Result> {
  const session = await getSession();
  if (!session) return LOGGED_OUT;

  await prisma.session.deleteMany({ where: { userId: session.user.id, id: { not: session.session.id } } });
  refresh();
  return { ok: true };
}
