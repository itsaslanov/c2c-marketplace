-- AlterTable
ALTER TABLE "Listing" ADD COLUMN     "meetLat" DOUBLE PRECISION,
ADD COLUMN     "meetLng" DOUBLE PRECISION;

-- Meet-up coordinates: both or neither, and inside Korea (rough bounding box incl. Jeju, Ulleungdo, Dokdo).
ALTER TABLE "Listing" ADD CONSTRAINT "Listing_meet_coords_pair" CHECK (("meetLat" IS NULL) = ("meetLng" IS NULL));
ALTER TABLE "Listing" ADD CONSTRAINT "Listing_meet_coords_korea" CHECK ("meetLat" IS NULL OR ("meetLat" BETWEEN 33 AND 39 AND "meetLng" BETWEEN 124 AND 132));
