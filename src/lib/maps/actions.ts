"use server";

import { MAP_CONFIG, MAP_COPY, isInKorea } from "@/constants/maps";
import { getSession } from "@/lib/session";
import { GEOLOCATION_ENABLED } from "./public";
import { type Place, reverseGeocode, searchPlaces } from "./naver";

// Browser → server → Naver (the secret keys never reach the browser).

type Fail = { ok: false; error: string };

/** Sell / edit form: "Search a station or neighborhood". Logged-in sellers only (it uses our daily Naver quota). */
export async function searchMeetPlaces(query: string): Promise<{ ok: true; places: Place[] } | Fail> {
  const q = typeof query === "string" ? query.trim() : "";
  if (q.length < MAP_CONFIG.queryMin || q.length > MAP_CONFIG.queryMax) return { ok: true, places: [] };
  const session = await getSession();
  if (!session) return { ok: false, error: MAP_COPY.errors.login };
  const places = await searchPlaces(q);
  return places ? { ok: true, places } : { ok: false, error: MAP_COPY.errors.search };
}

/**
 * "Use my current location" (sell form, area picker): coordinates → city + district.
 * The coordinates are used for this one lookup only: not stored, not logged (decided, Privacy Policy).
 * Logged-in users only: every call spends our Naver quota, so guests (and bots) can't run it.
 */
export async function locateArea(lat: number, lng: number): Promise<{ ok: true; city: string; district: string | null } | Fail> {
  if (!GEOLOCATION_ENABLED) return { ok: false, error: MAP_COPY.errors.off }; // switched off: the buttons are hidden too
  if (typeof lat !== "number" || typeof lng !== "number" || !isInKorea(lat, lng)) return { ok: false, error: MAP_COPY.errors.outside };
  const session = await getSession();
  if (!session) return { ok: false, error: MAP_COPY.errors.login };
  const area = await reverseGeocode(lat, lng);
  return area ? { ok: true, city: area.city, district: area.district } : { ok: false, error: MAP_COPY.errors.unknownArea };
}
