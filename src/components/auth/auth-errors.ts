import { AUTH_COPY } from "@/constants/auth";

// Better Auth client errors → friendly text (codes from the emailOTP plugin + rate limiter).
type AuthError = { code?: string; status?: number; message?: string };

export function authErrorMessage(error: AuthError, fallback: string = AUTH_COPY.errors.generic) {
  if (error.status === 429) return AUTH_COPY.errors.rateLimited;
  const known = AUTH_COPY.errors as Record<string, string>;
  return (error.code && Object.hasOwn(known, error.code) && known[error.code]) || fallback;
}

/** Kakao / Google failures come back as ?error=<code> (Better Auth OAuth callback codes). */
export function socialErrorMessage(code: string) {
  const known = AUTH_COPY.socialErrors;
  return (Object.hasOwn(known, code) && known[code]) || known.generic;
}
