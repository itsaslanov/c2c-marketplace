import { timingSafeEqual } from "node:crypto";
import { purgeExpiredAccounts } from "@/lib/account/deletion";

// Wipes accounts whose 30-day deletion grace period has ended. Call it once a day from a scheduler
// (e.g. Vercel Cron, which sends "Authorization: Bearer <CRON_SECRET>"). TODO(hosting): add the schedule.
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
  return Response.json({ purged });
}
