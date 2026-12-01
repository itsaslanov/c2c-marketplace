// Manual run of the account purge (same code the cron route uses): `npm run purge:deleted`
import "dotenv/config";
import { purgeExpiredAccounts } from "@/lib/account/deletion";
import { prisma } from "@/lib/prisma";

purgeExpiredAccounts()
  .then((n) => console.log(`Purged ${n} account(s) past the deletion grace period.`))
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
