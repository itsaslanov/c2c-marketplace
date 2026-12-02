import { timingSafeEqual } from "node:crypto";
import { purgeExpiredAccounts, purgeExpiredRecords } from "@/lib/account/deletion";

// Wipes accounts whose 30-day deletion grace period has ended, and expired sessions / login codes / counters. Runs daily from Vercel Cron (vercel.json,
// 18:00 UTC = 03:00 Korea time), which sends "Authorization: Bearer <CRON_SECRET>" when CRON_SECRET is set.
// The daily database hit also keeps the Supabase Free project from pausing after a week without traffic.
// Without CRON_SECRET configured, every request is refused.
function authorized(request: Request) {
  const secret = process.env.CRON_SECRET;
  const header = request.headers.get("authorization") ?? "";
  if (!secret) return false;
  const expected = Buffer.from(`Bearer ${secret}`);
  const given = Buffer.from(header);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function GET(request: Request) {
  if (!authorized(request)) return new Response("Unauthorized", { status: 401 });
  const purged = await purgeExpiredAccounts();
  const expired = await purgeExpiredRecords();
  return Response.json({ purged, expired });
}
