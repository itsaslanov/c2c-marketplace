import { CITIES, type CitySlug } from "./areas";

// Korean region names (what Naver's place search and reverse geocoding return) → our area slugs / district names
// (src/constants/areas.ts). Used to fill city + district from a picked place or "Use my current location".

/** Naver `area1` names (full and short forms) → city slug. */
const CITY_BY_KO: Record<string, CitySlug> = {
  서울특별시: "seoul",
  서울: "seoul",
  부산광역시: "busan",
  부산: "busan",
  인천광역시: "incheon",
  인천: "incheon",
  경기도: "gyeonggi",
  경기: "gyeonggi",
  대구광역시: "daegu",
  대구: "daegu",
  대전광역시: "daejeon",
  대전: "daejeon",
  광주광역시: "gwangju",
  광주: "gwangju",
  울산광역시: "ulsan",
  울산: "ulsan",
  세종특별자치시: "sejong",
  세종: "sejong",
  제주특별자치도: "jeju",
  제주: "jeju",
  강원특별자치도: "gangwon",
  강원도: "gangwon",
  강원: "gangwon",
  충청북도: "chungbuk",
  충북: "chungbuk",
  충청남도: "chungnam",
  충남: "chungnam",
  전북특별자치도: "jeonbuk",
  전라북도: "jeonbuk",
  전북: "jeonbuk",
  전라남도: "jeonnam",
  전남: "jeonnam",
  경상북도: "gyeongbuk",
  경북: "gyeongbuk",
  경상남도: "gyeongnam",
  경남: "gyeongnam",
};

// Gu names that exist in several cities.
const COMMON: Record<string, string> = { 중구: "Jung-gu", 동구: "Dong-gu", 서구: "Seo-gu", 남구: "Nam-gu", 북구: "Buk-gu" };

/** Naver `area2` names → our district names, per city (only cities that have districts in areas.ts). */
const DISTRICT_BY_KO: Partial<Record<CitySlug, Record<string, string>>> = {
  seoul: {
    강남구: "Gangnam-gu", 강동구: "Gangdong-gu", 강북구: "Gangbuk-gu", 강서구: "Gangseo-gu", 관악구: "Gwanak-gu",
    광진구: "Gwangjin-gu", 구로구: "Guro-gu", 금천구: "Geumcheon-gu", 노원구: "Nowon-gu", 도봉구: "Dobong-gu",
    동대문구: "Dongdaemun-gu", 동작구: "Dongjak-gu", 마포구: "Mapo-gu", 서대문구: "Seodaemun-gu", 서초구: "Seocho-gu",
    성동구: "Seongdong-gu", 성북구: "Seongbuk-gu", 송파구: "Songpa-gu", 양천구: "Yangcheon-gu", 영등포구: "Yeongdeungpo-gu",
    용산구: "Yongsan-gu", 은평구: "Eunpyeong-gu", 종로구: "Jongno-gu", 중랑구: "Jungnang-gu",
  },
  busan: {
    해운대구: "Haeundae-gu", 부산진구: "Busanjin-gu", 수영구: "Suyeong-gu", 금정구: "Geumjeong-gu", 영도구: "Yeongdo-gu",
    동래구: "Dongnae-gu", 사하구: "Saha-gu", 강서구: "Gangseo-gu", 연제구: "Yeonje-gu", 사상구: "Sasang-gu", 기장군: "Gijang-gun",
  },
  incheon: {
    미추홀구: "Michuhol-gu", 연수구: "Yeonsu-gu", 남동구: "Namdong-gu", 부평구: "Bupyeong-gu", 계양구: "Gyeyang-gu",
    강화군: "Ganghwa-gun", 옹진군: "Ongjin-gun",
  },
  gyeonggi: {
    수원시: "Suwon", 성남시: "Seongnam", 고양시: "Goyang", 용인시: "Yongin", 부천시: "Bucheon", 안산시: "Ansan",
    안양시: "Anyang", 남양주시: "Namyangju", 화성시: "Hwaseong", 평택시: "Pyeongtaek", 의정부시: "Uijeongbu",
    시흥시: "Siheung", 파주시: "Paju", 김포시: "Gimpo", 광명시: "Gwangmyeong", 광주시: "Gwangju-si", 군포시: "Gunpo",
    하남시: "Hanam", 오산시: "Osan", 이천시: "Icheon", 안성시: "Anseong", 의왕시: "Uiwang", 양주시: "Yangju",
    포천시: "Pocheon", 여주시: "Yeoju", 동두천시: "Dongducheon", 과천시: "Gwacheon", 구리시: "Guri",
    양평군: "Yangpyeong", 가평군: "Gapyeong", 연천군: "Yeoncheon",
  },
  daegu: { 수성구: "Suseong-gu", 달서구: "Dalseo-gu", 달성군: "Dalseong-gun", 군위군: "Gunwi-gun" },
  daejeon: { 유성구: "Yuseong-gu", 대덕구: "Daedeok-gu" },
  gwangju: { 광산구: "Gwangsan-gu" },
  ulsan: { 울주군: "Ulju-gun" },
  jeju: { 제주시: "Jeju-si", 서귀포시: "Seogwipo-si" },
};

/**
 * "서울특별시" + "마포구" → { city: "seoul", district: "Mapo-gu" }. Gyeonggi cities come as "수원시 영통구":
 * the first word is the city. A district we don't list → district null (the user can still pick one).
 */
export function areaFromKorean(area1: string, area2?: string | null): { city: CitySlug; district: string | null } | null {
  const city = CITY_BY_KO[area1.trim()];
  if (!city) return null;
  const known: readonly string[] = CITIES.find((c) => c.slug === city)?.districts ?? [];
  const first = (area2 ?? "").trim().split(/\s+/)[0] ?? "";
  const district = DISTRICT_BY_KO[city]?.[first] ?? COMMON[first] ?? null;
  return { city, district: district && known.includes(district) ? district : null };
}

/** Splits a Korean address ("서울특별시 마포구 양화로 ...") into area1 + area2 for areaFromKorean. */
export function areaFromAddress(address: string) {
  const [area1, area2] = address.trim().split(/\s+/);
  return area1 ? areaFromKorean(area1, area2) : null;
}
