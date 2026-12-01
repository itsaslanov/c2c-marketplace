import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

// One client per server process. In dev it's kept on globalThis so hot reload doesn't open
// new DB connections on every file save.
//
// We also remember WHICH generated PrismaClient class built it: after `npx prisma generate`
// the dev server reloads src/generated/prisma, so the class changes and we create a fresh client
// (otherwise the old one keeps the old schema: "Unknown field `city`" until a restart).
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient; prismaClass?: typeof PrismaClient };

function createPrismaClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  return new PrismaClient({ adapter });
}

function getPrisma() {
  const cached = globalForPrisma.prisma;
  if (cached && globalForPrisma.prismaClass === PrismaClient) return cached;

  void cached?.$disconnect(); // stale client from before the last `prisma generate`
  const client = createPrismaClient();
  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = client;
    globalForPrisma.prismaClass = PrismaClient;
  }
  return client;
}

export const prisma = getPrisma();
