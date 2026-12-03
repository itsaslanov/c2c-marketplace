// Browser-safe Naver Maps helpers: only the PUBLIC key id (NEXT_PUBLIC_NAVER_MAP_CLIENT_ID).
// The secret lives in src/lib/maps/naver.ts (server only).

export const NAVER_MAP_KEY_ID = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID ?? "";

/**
 * "Use my current location" (sell form + area picker). On by default (decided 2026-12-03); set
 * NEXT_PUBLIC_ENABLE_GEOLOCATION="false" to switch it off (build-time value, needs a redeploy).
 * The Location Information Act (위치정보법) check is still open (todo-task.md, legal follow-ups).
 * Also read by locateArea on the server and by the Permissions-Policy header in next.config.ts.
 */
export const GEOLOCATION_ENABLED = process.env.NEXT_PUBLIC_ENABLE_GEOLOCATION !== "false";

type StaticMapOptions = { lat: number; lng: number; width: number; height: number; level?: number };

/**
 * Static map image with a pin (listing page preview). Uses Naver's referer-checked endpoint (raster-cors), so only the
 * key id is in the URL; it works on the Web service URLs registered in the NCP console. Requested at 2× for sharp
 * screens (Naver caps width/height at 1024).
 */
export function staticMapUrl({ lat, lng, width, height, level = 16 }: StaticMapOptions) {
  const p = new URLSearchParams({
    w: String(Math.min(width, 1024)),
    h: String(Math.min(height, 1024)),
    center: `${lng},${lat}`,
    level: String(level),
    scale: "2",
    lang: "en",
    markers: `type:d|size:mid|pos:${lng} ${lat}`,
    "X-NCP-APIGW-API-KEY-ID": NAVER_MAP_KEY_ID,
  });
  return `https://maps.apigw.ntruss.com/map-static/v2/raster-cors?${p.toString()}`;
}

/** "Open in Naver Map": searches the place name (works in the browser and opens the Naver Map app on phones). */
export function naverMapLink(placeName: string) {
  return `https://map.naver.com/p/search/${encodeURIComponent(placeName)}`;
}

let loading: Promise<typeof naver.maps> | null = null;

/** Loads the Naver Maps JS v3 script once (loader param `ncpKeyId`). */
export function loadNaverMaps(): Promise<typeof naver.maps> {
  if (window.naver?.maps) return Promise.resolve(window.naver.maps);
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(NAVER_MAP_KEY_ID)}`;
    script.async = true;
    script.onload = () => (window.naver?.maps ? resolve(window.naver.maps) : reject(new Error("Naver Maps didn't load")));
    script.onerror = () => {
      loading = null;
      reject(new Error("Naver Maps script failed"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/** Browser GPS, once (no watching). Coordinates go straight to locateArea and are dropped after that. */
export function getBrowserPosition(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("unavailable"));
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(new Error(err.code === err.PERMISSION_DENIED ? "denied" : "unavailable")),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 },
    );
  });
}
