import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { EMAIL_CODE } from "@/constants/auth";

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Local testing with any email (Resend test mode only delivers to the account owner's address):
 * with DEV_LOGIN_CODES="console" in .env, `npm run dev` prints the code in the terminal instead of emailing it.
 * Never active in production builds, whatever the env var says.
 */
const printCodesInTerminal = process.env.NODE_ENV === "development" && process.env.DEV_LOGIN_CODES === "console";

export async function sendLoginCode(email: string, code: string) {
  const minutes = EMAIL_CODE.expiresInSeconds / 60;

  if (printCodesInTerminal) {
    console.info(`\n[dev] Login code for ${email}: ${code}  (DEV_LOGIN_CODES=console, not emailed)\n`);
    return;
  }

const { error } = await resend.emails.send({
    from: `${siteConfig.name} <${process.env.EMAIL_FROM}>`,
    to: email,
    subject: `${code} is your ${siteConfig.name} login code`,
    template: {
      id: "verification-code", // Replace with your exact Resend template alias if different
      variables: {
        CODE: code,
      },
    },
  });

  // Log the reason only. Never log the code or the API key (the dev switch above is the only exception).
  if (error) {
    console.error("[email] login code not sent:", error.name, error.message);
    throw new Error("Could not send the login code.");
  }
}


