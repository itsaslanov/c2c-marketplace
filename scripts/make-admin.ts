// Give (or take away) the admin role: `npm run make-admin -- you@example.com` · `npm run make-admin -- you@example.com --remove`
// The user must have logged in once. They need to log in again (or reload) for the new role to show.
import "dotenv/config";
import { prisma } from "@/lib/prisma";

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  const remove = process.argv.includes("--remove");
  if (!email || !email.includes("@")) throw new Error("Usage: npm run make-admin -- <email> [--remove]");

  const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  if (!user) throw new Error(`No user with email ${email}. Log in once first.`);
  await prisma.user.update({ where: { id: user.id }, data: { role: remove ? "user" : "admin" } });
  console.log(`${email} is now ${remove ? "a regular user" : "an admin"}.`);
}

main()
  .catch((e: unknown) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
