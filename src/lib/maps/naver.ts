import { areaFromAddress, areaFromKorean } from "@/constants/areas-ko";
import { MAP_CONFIG, isInKorea } from "@/constants/maps";

// Naver Cloud Platform calls that need the SECRET key (server only; never import into client code).
// Map display in the browser uses only the public key id (src/lib/maps/public.ts).
// Docs: maps.apigw.ntruss.com (Reverse Geocoding) and naverapihub.apigw.ntruss.com (local search), both with
// x-ncp-apigw-api-key-id / x-ncp-apigw-api-key headers. Setup: docs/naver-maps-setup.md.

function mapKeys() {
  const id = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID;
  const secret = process.env.NAVER_MAP_CLIENT_SECRET;
  return id && secret ? { id, secret } : null;
}

function searchKeys() {
  const id = process.env.NAVER_SEARCH_CLIENT_ID;
  const secret = process.env.NAVER_SEARCH_CLIENT_SECRET;
  return id && secret ? { id, secret } : null;
}

/** The map, reverse geocoding ("Use my current location") and the static preview. */
export const mapsEnabled = () => mapKeys() !== null;
/** "Search a station or neighborhood" in the sell form. */
export const placeSearchEnabled = () => searchKeys() !== null;

async function ncpGet<T>(url: string, keys: { id: string; secret: string }): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: { "x-ncp-apigw-api-key-id": keys.id, "x-ncp-apigw-api-key": keys.secret },
      signal: AbortSignal.timeout(MAP_CONFIG.timeoutMs),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`[naver] ${new URL(url).pathname} → ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (e) {
    console.error(`[naver] ${new URL(url).pathname} failed`, e);
    return null;
  }
}

type GcResponse = { status?: { code: number }; results?: Array<{ region?: Record<string, { name?: string }> }> };

/**
 * Coordinates → our city + district ("Use my current location"). The coordinates are only sent to Naver for this
 * lookup; nothing is stored or logged (decided). Null when Naver can't place it or it's an area we don't list.
 */
export async function reverseGeocode(lat: number, lng: number) {
  const keys = mapKeys();
  if (!keys || !isInKorea(lat, lng)) return null;
  const url = `https://maps.apigw.ntruss.com/map-reversegeocode/v2/gc?coords=${lng},${lat}&orders=admcode,legalcode&output=json`;
  const data = await ncpGet<GcResponse>(url, keys);
  const region = data?.status?.code === 0 ? data.results?.[0]?.region : undefined;
  const area1 = region?.area1?.name;
  return area1 ? areaFromKorean(area1, region?.area2?.name) : null;
}

export type Place = { name: string; address: string; lat: number; lng: number; city: string | null; district: string | null };

type LocalResponse = { items?: Array<{ title?: string; address?: string; roadAddress?: string; mapx?: string; mapy?: string }> };

/** "<b>합정</b>역 &amp; …" → "합정역 & …" */
function plain(html: string) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

/** WGS84 coordinate as Naver sends it: decimal degrees, or degrees × 10^7 as an integer string. */
function coord(value: string | undefined) {
  const n = Number(value);
  if (!Number.isFinite(n) || n === 0) return NaN;
  return Math.abs(n) > 1000 ? n / 1e7 : n;
}

/** Station / place search for the meet-up spot (NAVER API HUB local search, max 5 results). */
export async function searchPlaces(query: string): Promise<Place[] | null> {
  const keys = searchKeys();
  if (!keys) return null;
  const url = `https://naverapihub.apigw.ntruss.com/search/v1/local?query=${encodeURIComponent(query)}&display=${MAP_CONFIG.searchMax}&format=json`;
  const data = await ncpGet<LocalResponse>(url, keys);
  if (!data) return null;

  const places: Place[] = [];
  for (const item of data.items ?? []) {
    const lat = coord(item.mapy);
    const lng = coord(item.mapx);
    const name = plain(item.title ?? "");
    if (!name || !isInKorea(lat, lng)) continue;
    const address = item.roadAddress || item.address || "";
    const area = areaFromAddress(item.address || item.roadAddress || "");
    places.push({ name, address, lat, lng, city: area?.city ?? null, district: area?.district ?? null });
  }
  return places;
}
