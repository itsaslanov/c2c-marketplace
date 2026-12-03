"use server";

import { ADMIN_VERIFY, ADMIN_VERIFY_COPY as T } from "@/constants/auth";
import { sendAdminCode } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { hashAdminCode, newAdminCode, parsePending, sameHash, stepUpIdentifier } from "./step-up";

type Result = { ok: true } | { ok: false; error: string };

/** The logged-in admin's session (role only: the step-up itself is what these actions grant). */
async function adminSession() {
  const session = await getSession();
  return session?.user.role === "admin" && !session.user.deletionRequestedAt ? session : null;
}

/** "Send code": one pending code per session, a new one replaces the old; at most one per ADMIN_VERIFY.resendSeconds. */
export async function sendAdminStepUpCode(): Promise<Result> {
  const session = await adminSession();
  if (!session) return { ok: false, error: T.errors.notAdmin };
  const identifier = stepUpIdentifier(session.session.id);

  const last = await prisma.verification.findFirst({ where: { identifier }, orderBy: { createdAt: "desc" }, select: { createdAt: true } });
  const waited = last ? (Date.now() - last.createdAt.getTime()) / 1000 : Infinity;
  if (waited < ADMIN_VERIFY.resendSeconds) return { ok: false, error: T.errors.wait(Math.ceil(ADMIN_VERIFY.resendSeconds - waited)) };

  const code = newAdminCode();
  await prisma.$transaction([
    prisma.verification.deleteMany({ where: { identifier } }),
    prisma.verification.create({
      data: { identifier, value: JSON.stringify({ h: hashAdminCode(session.session.id, code), a: 0 }), expiresAt: new Date(Date.now() + ADMIN_VERIFY.codeMinutes * 60_000) },
    }),
  ]);
  try {
    await sendAdminCode(session.user.email, code);
  } catch {
    return { ok: false, error: T.errors.sendFailed };
  }
  return { ok: true };
}

/** "Verify": right code → this session may use /admin for ADMIN_VERIFY.validHours. Wrong codes count; the last one burns it. */
export async function verifyAdminStepUpCode(input: string): Promise<Result> {
  const code = typeof input === "string" ? input.trim() : "";
  if (!/^\d{6}$/.test(code)) return { ok: false, error: T.errors.format };
  const session = await adminSession();
  if (!session) return { ok: false, error: T.errors.notAdmin };
  const sessionId = session.session.id;
  const identifier = stepUpIdentifier(sessionId);

  const row = await prisma.verification.findFirst({ where: { identifier, expiresAt: { gt: new Date() } }, orderBy: { createdAt: "desc" } });
  const pending = row ? parsePending(row.value) : null;
  if (!row || !pending || pending.a >= ADMIN_VERIFY.maxAttempts) return { ok: false, error: T.errors.expired };

  if (!sameHash(pending.h, hashAdminCode(sessionId, code))) {
    const attempts = pending.a + 1;
    // Compare-and-set on the stored value: two wrong guesses at once can't both count as the same attempt.
    const { count } = await prisma.verification.updateMany({ where: { id: row.id, value: row.value }, data: { value: JSON.stringify({ h: pending.h, a: attempts }) } });
    if (count === 0) return { ok: false, error: T.errors.expired };
    return { ok: false, error: T.errors.wrong(ADMIN_VERIFY.maxAttempts - attempts) };
  }

  // Right code: used once (delete only succeeds for one request), then mark the session.
  const { count } = await prisma.verification.deleteMany({ where: { id: row.id, value: row.value } });
  if (count === 0) return { ok: false, error: T.errors.expired };
  await prisma.session.update({ where: { id: sessionId }, data: { adminVerifiedAt: new Date() } });
  return { ok: true };
}
