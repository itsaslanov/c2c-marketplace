import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins";
import { EMAIL_CODE } from "@/constants/auth";
import { sendLoginCode } from "@/lib/email";
import { prisma } from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),

  // Our own fields on User, so they show up on session.user.
  user: {
    additionalFields: {
      role: { type: "string", input: false },
      status: { type: "string", input: false },
    },
  },

  rateLimit: {
    enabled: true, // Better Auth turns it off in dev by default; we want to test it.
    storage: "database",
    customRules: {
      // Max 3 codes per 10 minutes (per IP).
      "/email-otp/send-verification-otp": {
        window: EMAIL_CODE.sendWindowSeconds,
        max: EMAIL_CODE.maxSendsPerWindow,
      },
    },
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
