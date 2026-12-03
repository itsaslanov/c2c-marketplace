import { createHash, randomInt, timingSafeEqual } from "node:crypto";
import { ADMIN_VERIFY } from "@/constants/auth";
import { prisma } from "@/lib/prisma";

// Admin step-up (decided): even a logged-in admin enters a fresh email code before /admin, valid ADMIN_VERIFY.validHours
// per session (Session.adminVerifiedAt). Kakao / Google logins never asked for a code, so this is the second factor.
// Server only. Checked by requireAdmin() (pages) and adminId() (every admin Server Action).
// The pending code lives hashed in Verification (identifier per session); the daily purge removes expired rows.

/** True when this session entered an admin code within the last ADMIN_VERIFY.validHours. */
export async function isAdminVerified(sessionId: string) {
  const row = await prisma.session.findUnique({ where: { id: sessionId }, select: { adminVerifiedAt: true } });
  return !!row?.adminVerifiedAt && row.adminVerifiedAt.getTime() > Date.now() - ADMIN_VERIFY.validHours * 3_600_000;
}

export const stepUpIdentifier = (sessionId: string) => `admin-step-up:${sessionId}`;

/** A new random 6-digit code. */
export function newAdminCode() {
  return String(randomInt(0, 1_000_000)).padStart(6, "0");
}

/** Hash tied to the session, so a stored hash is useless for any other session. */
export function hashAdminCode(sessionId: string, code: string) {
  return createHash("sha256").update(`${sessionId}:${code}`).digest("hex");
}

export function sameHash(a: string, b: string) {
  const x = Buffer.from(a, "hex");
  const y = Buffer.from(b, "hex");
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Stored Verification.value: code hash + wrong attempts so far. */
export type PendingCode = { h: string; a: number };

export function parsePending(value: string): PendingCode | null {
  try {
    const v = JSON.parse(value) as Partial<PendingCode>;
    return typeof v.h === "string" && typeof v.a === "number" ? { h: v.h, a: v.a } : null;
  } catch {
    return null;
  }
}
