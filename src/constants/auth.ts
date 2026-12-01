// Email login code limits (see CLAUDE.md → Limits).
export const EMAIL_CODE = {
  length: 6,
  expiresInSeconds: 10 * 60,
  maxAttempts: 5,
  maxSendsPerWindow: 3,
  sendWindowSeconds: 10 * 60,
} as const;
