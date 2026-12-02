// Parse + validate the listing form (sell form and edit form share it).
// Plain module (not "use server"), so it isn't exposed as an endpoint.
import { isInKorea } from "@/constants/maps";
import { getCity, isValidArea } from "@/constants/areas";
import { isCategorySlug, type CategorySlug } from "@/constants/categories";
import { CONDITIONS, type ConditionLevel } from "@/constants/condition";
import { LISTING_LIMITS } from "@/constants/listings";

export type ListingField = "photos" | "title" | "category" | "price" | "condition" | "description" | "city" | "district" | "meetSpot";

export type ListingFormState = {
  errors?: Partial<Record<ListingField, string>>;
  message?: string;
  /** What the user typed, so the form can be refilled after an error (React resets forms after an action). */
  values?: Record<string, string>;
};

export type ListingInput = {
  title: string;
  description: string;
  price: number;
  negotiable: boolean;
  condition: ConditionLevel;
  category: CategorySlug;
  city: string;
  district: string | null;
  meetSpot: string | null;
  /** Coordinates of a meet-up place picked from place search (both or neither; only with a meetSpot). */
  meetLat: number | null;
  meetLng: number | null;
  /** In display order, first = cover. Not verified here (needs the session + storage). */
  photoKeys: string[];
};

const text = (data: FormData, key: string) => String(data.get(key) ?? "").trim();

export function parseListingForm(
  data: FormData,
): { ok: true; input: ListingInput; values: Record<string, string> } | { ok: false; errors: NonNullable<ListingFormState["errors"]>; values: Record<string, string> } {
  const values = Object.fromEntries([...data.entries()].filter(([k]) => k !== "photoKeys").map(([k, v]) => [k, String(v)]));
  const photoKeys = [...new Set(data.getAll("photoKeys").map(String))];

  const title = text(data, "title");
  const category = text(data, "category");
  const free = data.get("free") === "on";
  const priceDigits = text(data, "price").replace(/[^\d]/g, "");
  const price = free ? 0 : Number(priceDigits);
  const condition = text(data, "condition");
  const description = text(data, "description");
  const city = text(data, "city");
  const district = text(data, "district") || null;
  const meetSpot = text(data, "meetSpot") || null;
  // Hidden inputs from MeetSpotPicker. Kept only with a spot name and inside Korea; anything else is dropped.
  const lat = Number(text(data, "meetLat"));
  const lng = Number(text(data, "meetLng"));
  const coords = meetSpot && text(data, "meetLat") && text(data, "meetLng") && isInKorea(lat, lng) ? { lat, lng } : null;

  const categorySlug = isCategorySlug(category) ? category : undefined;
  const conditionLevel = Object.hasOwn(CONDITIONS, condition) ? (condition as ConditionLevel) : undefined;

  const errors: NonNullable<ListingFormState["errors"]> = {};
  if (photoKeys.length > LISTING_LIMITS.photosMax) errors.photos = `Up to ${LISTING_LIMITS.photosMax} photos.`;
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

  if (Object.keys(errors).length > 0 || !categorySlug || !conditionLevel) return { ok: false, errors, values };

  return {
    ok: true,
    values,
    input: {
      title,
      description,
      price,
      negotiable: !free && data.get("negotiable") === "on",
      condition: conditionLevel,
      category: categorySlug,
      city,
      district,
      meetSpot,
      meetLat: coords?.lat ?? null,
      meetLng: coords?.lng ?? null,
      photoKeys,
    },
  };
}
