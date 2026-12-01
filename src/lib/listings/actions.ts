"use server";

import { redirect } from "next/navigation";
import { getCity, isValidArea } from "@/constants/areas";
import { isCategorySlug } from "@/constants/categories";
import { CONDITIONS, type ConditionLevel } from "@/constants/condition";
import { LISTING_LIMITS } from "@/constants/listings";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { objectExists, thumbKeyFor } from "@/lib/storage";
import { ownsPhotoKey } from "./photo-keys";

export type ListingField = "photos" | "title" | "category" | "price" | "condition" | "description" | "city" | "district" | "meetSpot";

export type CreateListingState = {
  errors?: Partial<Record<ListingField, string>>;
  message?: string;
  /** What the user typed, so the form can be refilled after an error (React resets forms after an action). */
  values?: Record<string, string>;
};

const text = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

/**
 * Create a listing from the sell form (Figma M4 / D4).
 * Order (CLAUDE.md): validate input → check session + user status → write → redirect.
 */
export async function createListing(_prev: CreateListingState, data: FormData): Promise<CreateListingState> {
  const values = Object.fromEntries([...data.entries()].filter(([k]) => k !== "photoKeys").map(([k, v]) => [k, String(v)]));
  // Photo keys in display order (first = cover). Uploaded to storage already; we only verify + save them.
  const photoKeys = [...new Set(data.getAll("photoKeys").map(String))];

  const title = text(data, "title");
  const category = text(data, "category");
  const free = data.get("free") === "on";
  const priceDigits = text(data, "price").replace(/[^\d]/g, "");
  const price = free ? 0 : Number(priceDigits);
  const negotiable = !free && data.get("negotiable") === "on";
  const condition = text(data, "condition");
  const categorySlug = isCategorySlug(category) ? category : undefined;
  const conditionLevel = Object.hasOwn(CONDITIONS, condition) ? (condition as ConditionLevel) : undefined;
  const description = text(data, "description");
  const city = text(data, "city");
  const district = text(data, "district") || null;
  const meetSpot = text(data, "meetSpot") || null;

  const errors: CreateListingState["errors"] = {};
  if (!title) errors.title = "Add a title.";
  else if (title.length > LISTING_LIMITS.titleMax) errors.title = `Keep it under ${LISTING_LIMITS.titleMax} characters.`;
  if (!categorySlug) errors.category = "Choose a category.";
  if (!free) {
    if (!priceDigits || price < 1) errors.price = "Enter a price, or give it away for free.";
    else if (price > LISTING_LIMITS.priceMax) errors.price = "That price looks too high.";
  }
  if (!conditionLevel) errors.condition = "Choose the condition.";
  if (!description) errors.description = "Describe the item for buyers.";
  else if (description.length > LISTING_LIMITS.descriptionMax) errors.description = `Keep it under ${LISTING_LIMITS.descriptionMax} characters.`;
  if (!getCity(city)) errors.city = "Choose a city or province.";
  else if (!isValidArea(city, district)) errors.district = "Choose a district.";
  if (meetSpot && meetSpot.length > LISTING_LIMITS.meetSpotMax) errors.meetSpot = `Keep it under ${LISTING_LIMITS.meetSpotMax} characters.`;

  if (Object.keys(errors).length > 0 || !categorySlug || !conditionLevel) return { errors, values };

  const session = await getSession();
  if (!session) redirect("/login?next=/listings/new");
  if (session.user.status === "suspended") {
    return { message: "Your account is suspended, so you can't post listings.", values };
  }
  if (photoKeys.length > LISTING_LIMITS.photosMax) {
    return { errors: { photos: `Up to ${LISTING_LIMITS.photosMax} photos.` }, values };
  }
  const userId = session.user.id;
  // Every photo needs BOTH files in storage: the full image and its thumbnail (cards show the thumbnail).
  const photosOk =
    photoKeys.every((k) => ownsPhotoKey(userId, k)) &&
    (await Promise.all(photoKeys.flatMap((k) => [objectExists(k), objectExists(thumbKeyFor(k))]))).every(Boolean);
  if (!photosOk) return { errors: { photos: "A photo didn't finish uploading. Remove it and try again." }, values };

  // TODO(kakao): selling requires a linked Kakao account (CLAUDE.md) — enforce once Kakao login exists.

  const listing = await prisma.listing.create({
    data: {
      sellerId: session.user.id,
      title,
      description,
      price,
      negotiable,
      condition: conditionLevel,
      category: categorySlug,
      city,
      district,
      meetSpot,
      photos: { create: photoKeys.map((key, position) => ({ key, position })) },
    },
    select: { id: true },
  });

  redirect(`/listings/${listing.id}`);
}
