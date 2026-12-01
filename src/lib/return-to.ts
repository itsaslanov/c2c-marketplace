// Where to go after login. Only relative paths like "/listings/new" are allowed,
// never "//evil.com" or "https://…" (prevents open redirects).
export function safeReturnTo(value: string | null | undefined, fallback = "/") {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : fallback;
}
