// Areas: city / province → district (Figma M37 area picker: "All of Korea" › "Busan" › "Haeundae-gu").
// A listing stores `city` (slug below) + `district` (one of that city's names, or null when the city has none).
// Exact addresses are never stored or shown.
// TODO: provinces without districts here (Gangwon … Gyeongnam) can get their city lists later.
export const CITIES = [
  {
    slug: "seoul",
    label: "Seoul",
    districts: [
      "Gangnam-gu", "Gangdong-gu", "Gangbuk-gu", "Gangseo-gu", "Gwanak-gu", "Gwangjin-gu", "Guro-gu",
      "Geumcheon-gu", "Nowon-gu", "Dobong-gu", "Dongdaemun-gu", "Dongjak-gu", "Mapo-gu", "Seodaemun-gu",
      "Seocho-gu", "Seongdong-gu", "Seongbuk-gu", "Songpa-gu", "Yangcheon-gu", "Yeongdeungpo-gu",
      "Yongsan-gu", "Eunpyeong-gu", "Jongno-gu", "Jung-gu", "Jungnang-gu",
    ],
  },
  {
    slug: "busan",
    label: "Busan",
    districts: [
      "Haeundae-gu", "Nam-gu", "Busanjin-gu", "Suyeong-gu", "Geumjeong-gu", "Jung-gu", "Seo-gu", "Dong-gu",
      "Yeongdo-gu", "Dongnae-gu", "Buk-gu", "Saha-gu", "Gangseo-gu", "Yeonje-gu", "Sasang-gu", "Gijang-gun",
    ],
  },
  {
    slug: "incheon",
    label: "Incheon",
    districts: [
      "Jung-gu", "Dong-gu", "Michuhol-gu", "Yeonsu-gu", "Namdong-gu", "Bupyeong-gu", "Gyeyang-gu", "Seo-gu",
      "Ganghwa-gun", "Ongjin-gun",
    ],
  },
  {
    slug: "gyeonggi",
    label: "Gyeonggi",
    districts: [
      "Suwon", "Seongnam", "Goyang", "Yongin", "Bucheon", "Ansan", "Anyang", "Namyangju", "Hwaseong",
      "Pyeongtaek", "Uijeongbu", "Siheung", "Paju", "Gimpo", "Gwangmyeong", "Gwangju-si", "Gunpo", "Hanam",
      "Osan", "Icheon", "Anseong", "Uiwang", "Yangju", "Pocheon", "Yeoju", "Dongducheon", "Gwacheon", "Guri",
      "Yangpyeong", "Gapyeong", "Yeoncheon",
    ],
  },
  {
    slug: "daegu",
    label: "Daegu",
    districts: ["Jung-gu", "Dong-gu", "Seo-gu", "Nam-gu", "Buk-gu", "Suseong-gu", "Dalseo-gu", "Dalseong-gun", "Gunwi-gun"],
  },
  { slug: "daejeon", label: "Daejeon", districts: ["Yuseong-gu", "Seo-gu", "Jung-gu", "Dong-gu", "Daedeok-gu"] },
  { slug: "gwangju", label: "Gwangju", districts: ["Buk-gu", "Seo-gu", "Nam-gu", "Dong-gu", "Gwangsan-gu"] },
  { slug: "ulsan", label: "Ulsan", districts: ["Nam-gu", "Jung-gu", "Dong-gu", "Buk-gu", "Ulju-gun"] },
  { slug: "sejong", label: "Sejong", districts: [] },
  { slug: "jeju", label: "Jeju", districts: ["Jeju-si", "Seogwipo-si"] },
  { slug: "gangwon", label: "Gangwon", districts: [] },
  { slug: "chungbuk", label: "Chungbuk", districts: [] },
  { slug: "chungnam", label: "Chungnam", districts: [] },
  { slug: "jeonbuk", label: "Jeonbuk", districts: [] },
  { slug: "jeonnam", label: "Jeonnam", districts: [] },
  { slug: "gyeongbuk", label: "Gyeongbuk", districts: [] },
  { slug: "gyeongnam", label: "Gyeongnam", districts: [] },
] as const satisfies ReadonlyArray<{ slug: string; label: string; districts: readonly string[] }>;

export type CitySlug = (typeof CITIES)[number]["slug"];

export function getCity(slug: string | null | undefined) {
  return CITIES.find((c) => c.slug === slug);
}

/** True when the district belongs to the city (or the city has no districts and district is empty). */
export function isValidArea(city: string, district: string | null | undefined) {
  const c = getCity(city);
  if (!c) return false;
  if (c.districts.length === 0) return !district;
  return !!district && (c.districts as readonly string[]).includes(district);
}

/** "Mapo-gu, Seoul" (detail page) */
export function areaLabel(city: string, district: string | null) {
  const label = getCity(city)?.label ?? city;
  return district ? `${district}, ${label}` : label;
}

/** "Mapo-gu" (cards: the most specific part only) */
export function shortAreaLabel(city: string, district: string | null) {
  return district ?? getCity(city)?.label ?? city;
}

/** Feed/search area filter label: "All of Korea" · "Busan" · "Haeundae-gu, Busan" */
export function areaFilterLabel(city?: string, district?: string) {
  if (!city) return "All of Korea";
  return areaLabel(city, district ?? null);
}

export const AREA_COPY = {
  title: "Choose an area",
  allOfKorea: "All of Korea",
  allOf: (city: string) => `All of ${city}`,
  searchDistrict: "Search a district",
  noMatch: "No district matches.",
  back: "Back",
} as const;
