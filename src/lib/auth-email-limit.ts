import { createHash } from "node:crypto";
import { EMAIL_CODE } from "@/constants/auth";
import { prisma } from "@/lib/prisma";

// Login codes per EMAIL (CLAUDE.md → Limits: max 3 codes per email per 10 minutes).
// Better Auth's own limiter only counts per IP; this one stops a single address from being flooded with codes,
// and lets people behind a shared IP (dorm Wi-Fi, mobile carrier NAT) log in independently.
// Stored in the RateLimit table under a hash of the email (no address in that table). Server only.

const keyFor = (email: string) => `email|${createHash("sha256").update(email.trim().toLowerCase()).digest("hex")}`;

/** Counts one code send for this email. Returns false when the email is over its limit for this window. */
export async function consumeEmailCodeQuota(email: string, now = Date.now()): Promise<boolean> {
  const key = keyFor(email);
  const windowMs = EMAIL_CODE.sendWindowSeconds * 1000;
  const max = EMAIL_CODE.maxSendsPerEmail;

  for (let attempt = 0; attempt < 3; attempt++) {
    const row = await prisma.rateLimit.findUnique({ where: { key } });
    // New email, or its window is over: start a new window (lastRequest = window start).
    if (!row || now - Number(row.lastRequest) >= windowMs) {
      const started = row
        ? await prisma.rateLimit.updateMany({ where: { key, lastRequest: row.lastRequest }, data: { count: 1, lastRequest: BigInt(now) } })
        : await prisma.rateLimit.createMany({ data: [{ key, count: 1, lastRequest: BigInt(now) }], skipDuplicates: true });
      if (started.count === 1) return true;
      continue; // another request got there first: read again
    }
    if (row.count >= max) return false;
    // Compare-and-set on the count so two requests at once can't both take the last code.
    const taken = await prisma.rateLimit.updateMany({ where: { key, count: row.count }, data: { count: { increment: 1 } } });
    if (taken.count === 1) return true;
  }
  return false;
}
