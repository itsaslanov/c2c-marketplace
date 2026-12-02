// Manual run of the daily purge (same code the cron route uses): `npm run purge:deleted`
import "dotenv/config";
import { purgeExpiredAccounts, purgeExpiredRecords } from "@/lib/account/deletion";
import { prisma } from "@/lib/prisma";

async function main() {
  const n = await purgeExpiredAccounts();
  console.log(`Purged ${n} account(s) past the deletion grace period.`);
  const e = await purgeExpiredRecords();
  console.log(`Deleted ${e.sessions} expired session(s), ${e.codes} expired login code(s), ${e.counters} old limit counter(s), ${e.notifications} old notification(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
