-- CreateEnum
CREATE TYPE "ListingStatus" AS ENUM ('active', 'reserved', 'sold');

-- CreateEnum
CREATE TYPE "Condition" AS ENUM ('new', 'good', 'fair', 'for_parts');

-- CreateEnum
CREATE TYPE "Category" AS ENUM ('furniture', 'electronics', 'kitchen', 'clothing', 'bikes', 'books');

-- CreateTable
CREATE TABLE "Listing" (
    "id" TEXT NOT NULL,
    "sellerId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "negotiable" BOOLEAN NOT NULL DEFAULT false,
    "condition" "Condition" NOT NULL,
    "category" "Category" NOT NULL,
    "status" "ListingStatus" NOT NULL DEFAULT 'active',
    "city" TEXT NOT NULL,
    "district" TEXT,
    "meetSpot" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Listing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ListingPhoto" (
    "id" TEXT NOT NULL,
    "listingId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ListingPhoto_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Listing_sellerId_idx" ON "Listing"("sellerId");

-- CreateIndex
CREATE INDEX "Listing_feed_idx" ON "Listing"("createdAt" DESC, "id" DESC) WHERE ("deletedAt" IS NULL AND "status" <> 'sold');

-- CreateIndex
CREATE INDEX "Listing_feed_category_idx" ON "Listing"("category", "createdAt" DESC, "id" DESC) WHERE ("deletedAt" IS NULL AND "status" <> 'sold');

-- CreateIndex
CREATE UNIQUE INDEX "ListingPhoto_listingId_position_key" ON "ListingPhoto"("listingId", "position");

-- AddForeignKey
ALTER TABLE "Listing" ADD CONSTRAINT "Listing_sellerId_fkey" FOREIGN KEY ("sellerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ListingPhoto" ADD CONSTRAINT "ListingPhoto_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "Listing"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- ---------------------------------------------------------------------------
-- Added by hand (Prisma can't express these; it leaves them alone).

-- Data guards: the database rejects bad values even if app validation is skipped.
ALTER TABLE "Listing" ADD CONSTRAINT "Listing_price_check" CHECK ("price" >= 0);
ALTER TABLE "ListingPhoto" ADD CONSTRAINT "ListingPhoto_position_check" CHECK ("position" BETWEEN 0 AND 4);

-- Row Level Security with no policies: blocks Supabase's Data API (anon/authenticated
-- roles) from every table. Prisma connects as the table owner, which RLS doesn't restrict.
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Session" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Account" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Verification" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "RateLimit" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Listing" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ListingPhoto" ENABLE ROW LEVEL SECURITY;
