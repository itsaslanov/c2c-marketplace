-- ListingPhoto stores only the storage object key (src/lib/storage.ts builds URLs from it).
-- Rename instead of drop + add, so existing rows keep their value.
ALTER TABLE "ListingPhoto" RENAME COLUMN "url" TO "key";
