// Prisma 7 does not load .env by itself.
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  // CLI (migrate, studio) uses the session pooler (port 5432).
  // The app uses DATABASE_URL (transaction pooler) in src/lib/prisma.ts.
  datasource: {
    url: process.env["DIRECT_URL"],
  },
});
