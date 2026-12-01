// Prisma 7 does not load .env by itself.
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    // `npx prisma db seed`: demo seller + sample listings (safe to re-run).
    seed: "tsx prisma/seed.ts",
  },
  // CLI (migrate, studio) uses the session pooler (port 5432).
  // The app uses DATABASE_URL (transaction pooler) in src/lib/prisma.ts.
  datasource: {
    url: process.env["DIRECT_URL"],
  },
});
