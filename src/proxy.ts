import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

// Next 16 proxy (formerly middleware): a fast, optimistic check only.
// No session cookie on a protected page → go to /login, then come back.
// The real checks (valid session, user status, admin role) happen on the server
// in each page and Server Action, because a cookie can exist but be expired or fake.
export function proxy(request: NextRequest) {
  if (getSessionCookie(request)) return NextResponse.next();

  const login = new URL("/login", request.url);
  login.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(login);
}

// Changing this list? Update LOGIN_REQUIRED in src/lib/return-to.ts too (sign-in "Back" skips these pages).
export const config = {
  matcher: ["/chat", "/chat/:path*", "/reviews/:path*", "/me/:path*", "/admin/:path*", "/admin-verify", "/listings/new", "/listings/:id/edit", "/onboarding", "/account/restore"],
};
