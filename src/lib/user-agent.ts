// "Chrome on Windows" from a User-Agent string, for Settings → Logged-in devices. No package: only the
// browsers and systems people in Korea really use. Order matters (Edge/Whale/Samsung UAs also say "Chrome").

const BROWSERS: Array<[RegExp, string]> = [
  [/KAKAOTALK/i, "KakaoTalk"],
  [/NAVER\(inapp/i, "Naver app"],
  [/Whale\//, "Whale"],
  [/SamsungBrowser\//, "Samsung Internet"],
  [/Edg(A|iOS)?\//, "Edge"],
  [/OPR\//, "Opera"],
  [/Firefox\/|FxiOS\//, "Firefox"],
  [/Chrome\/|CriOS\//, "Chrome"],
  [/Safari\//, "Safari"],
];

const SYSTEMS: Array<[RegExp, string]> = [
  [/iPhone/, "iPhone"],
  [/iPad/, "iPad"],
  [/Android/, "Android"],
  [/Windows/, "Windows"],
  [/Mac OS X|Macintosh/, "Mac"],
  [/CrOS/, "ChromeOS"],
  [/Linux/, "Linux"],
];

const match = (ua: string, list: Array<[RegExp, string]>) => list.find(([re]) => re.test(ua))?.[1];

/** e.g. "Chrome on Windows", "Safari on iPhone", or "Unknown device". */
export function describeUserAgent(ua: string | null | undefined) {
  if (!ua) return "Unknown device";
  const browser = match(ua, BROWSERS);
  const system = match(ua, SYSTEMS);
  if (browser && system) return `${browser} on ${system}`;
  return browser ?? system ?? "Unknown device";
}

/** Phone/tablet vs computer, for the row icon. */
export function isMobileUserAgent(ua: string | null | undefined) {
  return !!ua && /iPhone|iPad|Android|Mobile/.test(ua);
}
