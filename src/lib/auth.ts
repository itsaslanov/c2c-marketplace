import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { emailOTP } from "better-auth/plugins";
import { EMAIL_CODE } from "@/constants/auth";
import { consumeEmailCodeQuota } from "@/lib/auth-email-limit";
import { sendLoginCode } from "@/lib/email";
import { prisma } from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),

  // Our own fields on User, so they show up on session.user.
  user: {
    additionalFields: {
      role: { type: "string", input: false },
      status: { type: "string", input: false },
      deletionRequestedAt: { type: "date", required: false, input: false },
      suspendedUntil: { type: "date", required: false, input: false },
    },
  },

  rateLimit: {
    enabled: true, // Better Auth turns it off in dev by default; we want to test it.
    storage: "database",
    customRules: {
      // Per IP: 10 codes per 10 minutes in production (the per-EMAIL limit of 3 is the hook below).
      // `npm run dev` allows more: testing several accounts from one computer shares one IP.
      "/email-otp/send-verification-otp": {
        window: EMAIL_CODE.sendWindowSeconds,
        max: process.env.NODE_ENV === "development" ? EMAIL_CODE.devMaxSendsPerIp : EMAIL_CODE.maxSendsPerIp,
      },
    },
  },

  advanced: {
    // Where the real visitor IP is. Vercel sets x-vercel-forwarded-for / x-real-ip itself (visitors can't fake them).
    // Without this, a multi-address x-forwarded-for made Better Auth put EVERY visitor in one shared rate-limit
    // bucket, so one person using up the codes blocked everyone. Local dev has none of these → 127.0.0.1.
    ipAddress: { ipAddressHeaders: ["x-vercel-forwarded-for", "x-real-ip", "x-forwarded-for"] },
  },

  hooks: {
    // Max EMAIL_CODE.maxSendsPerEmail codes per email address per window (429 → "Too many codes requested").
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/email-otp/send-verification-otp") return;
      const email: unknown = ctx.body?.email;
      if (typeof email !== "string" || !email.trim()) return; // the plugin rejects it with its own error
      if (!(await consumeEmailCodeQuota(email))) {
        throw new APIError("TOO_MANY_REQUESTS", { message: "Too many codes requested for this email." });
      }
    }),
  },

  plugins: [
    emailOTP({
      otpLength: EMAIL_CODE.length,
      expiresIn: EMAIL_CODE.expiresInSeconds,
      allowedAttempts: EMAIL_CODE.maxAttempts,
      storeOTP: "hashed",
      async sendVerificationOTP({ email, otp }) {
        await sendLoginCode(email, otp);
      },
    }),
    nextCookies(), // must stay last
  ],
});

export type Session = typeof auth.$Infer.Session;
