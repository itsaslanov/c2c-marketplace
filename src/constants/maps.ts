// Naver Maps (meet-up spot in the sell form, map on the listing page, "Use my current location").
// Setup: docs/naver-maps-setup.md. Decided: meet-up spot only (no map browsing, no radius search);
// GPS only fills the area and is never stored.

/** Rough bounding box of South Korea (incl. Jeju, Ulleungdo, Dokdo). Same numbers as the DB CHECK. */
export const KOREA_BOUNDS = { minLat: 33, maxLat: 39, minLng: 124, maxLng: 132 } as const;

export const MAP_CONFIG = {
  /** Naver zoom level for a picked place (16 ≈ a few blocks) and for an area without a place. */
  placeLevel: 16,
  areaLevel: 13,
  /** Place search: Naver returns at most 5 results per call. */
  searchMax: 5,
  queryMin: 2,
  queryMax: 50,
  /** Server calls to Naver give up after this long. */
  timeoutMs: 5000,
} as const;

export function isInKorea(lat: number, lng: number) {
  const b = KOREA_BOUNDS;
  return Number.isFinite(lat) && Number.isFinite(lng) && lat >= b.minLat && lat <= b.maxLat && lng >= b.minLng && lng <= b.maxLng;
}

export const MAP_COPY = {
  useLocation: "Use my current location",
  locating: "Finding your area…",
  searching: "Searching…",
  noResults: "No places found. Try a station or neighborhood name.",
  clear: "Remove place",
  mapLabel: (place: string) => `Map: ${place}`,
  openInNaver: "Open in Naver Map",
  close: "Close",
  errors: {
    denied: "Location access is off. Allow it in your browser, or pick your area by hand.",
    unavailable: "We couldn't find your location. Pick your area by hand.",
    outside: "That location is outside Korea. Pick your area by hand.",
    unknownArea: "We couldn't match your location to an area. Pick it by hand.",
    search: "Place search isn't working right now. Type the spot instead.",
    login: "Please log in again.",
    off: "Location lookup is turned off. Pick your area by hand.",
  },
} as const;
