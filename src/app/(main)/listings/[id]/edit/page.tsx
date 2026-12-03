import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EditListingSkeleton } from "@/components/loading/skeletons";
import { ListingForm, ListingFormMobileHeader } from "@/components/listing/ListingForm";
import type { PhotoItem } from "@/components/listing/PhotoPicker";
import { StatusBanner } from "@/components/ui/StatusBanner";
import { LISTING_COPY as T } from "@/constants/listings";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { mapsEnabled, placeSearchEnabled } from "@/lib/maps/naver";
import { publicUrl, thumbKeyFor } from "@/lib/storage";

export const metadata = { title: "Edit listing" };

// Edit listing: Figma M28 (mobile) + D25 (desktop). Same form as the sell page, filled in.
// Only the seller can open it (others get a 404).
export default function EditListingPage({ params }: PageProps<"/listings/[id]/edit">) {
  return (
    <Suspense fallback={<EditListingSkeleton />}>
      <EditGate params={params} />
    </Suspense>
  );
}

async function EditGate({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/listings/${id}/edit`);

  const listing = await prisma.listing.findFirst({
    where: { id, sellerId: user.id, deletedAt: null },
    include: { photos: { orderBy: { position: "asc" }, select: { key: true } } },
  });
  if (!listing) notFound();

  // Same shape as the form fields, so the form can use them as its starting values.
  const initial: Record<string, string> = {
    title: listing.title,
    category: listing.category,
    price: listing.price > 0 ? listing.price.toLocaleString("en-US") : "",
    condition: listing.condition,
    description: listing.description,
    city: listing.city,
    district: listing.district ?? "",
    meetSpot: listing.meetSpot ?? "",
    meetLat: listing.meetLat?.toString() ?? "",
    meetLng: listing.meetLng?.toString() ?? "",
    // Revision for the save (see updateListing): rejects a save if the listing changed meanwhile.
    revision: listing.updatedAt.toISOString(),
    ...(listing.price === 0 && { free: "on" }),
    ...(listing.negotiable && { negotiable: "on" }),
  };
  const initialPhotos: PhotoItem[] = listing.photos.map((p) => ({
    id: p.key,
    key: p.key,
    preview: publicUrl(thumbKeyFor(p.key)),
    status: "done",
    existing: true,
  }));

  return (
    <>
      <ListingFormMobileHeader title={T.editTitle} closeHref={`/listings/${id}`} cancelHref="/me/listings" />
      {/* D25 page head (same as D4): padding 48/120/32/120, H1 */}
      <div className="page-container lg:pt-12 lg:pb-8">
        <h1 className="type-h1 text-ink-strong max-lg:sr-only">{T.editTitle}</h1>
      </div>
      <div className="lg:page-container lg:pb-24">
        {user.status === "suspended" ? (
          <div className="px-4 lg:px-0">
            <StatusBanner tone="suspended" title="Your account is suspended" reason="Suspended accounts can't change listings." />
          </div>
        ) : (
          <ListingForm listingId={listing.id} initial={initial} initialPhotos={initialPhotos} maps={{ map: mapsEnabled(), search: placeSearchEnabled() }} />
        )}
      </div>
    </>
  );
}
