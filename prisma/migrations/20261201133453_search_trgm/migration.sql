-- Search box (ILIKE "%word%" on title / description), served by trigram indexes.
-- Added by hand: Prisma doesn't track extensions here (Supabase pre-installs some, which would look like drift).
-- Supabase keeps extensions in the "extensions" schema; create it if missing (e.g. Prisma's shadow database).
CREATE SCHEMA IF NOT EXISTS "extensions";
CREATE EXTENSION IF NOT EXISTS pg_trgm WITH SCHEMA "extensions";

-- CreateIndex
CREATE INDEX "Listing_title_trgm_idx" ON "Listing" USING GIN ("title" "extensions".gin_trgm_ops);

-- CreateIndex
CREATE INDEX "Listing_description_trgm_idx" ON "Listing" USING GIN ("description" "extensions".gin_trgm_ops);
