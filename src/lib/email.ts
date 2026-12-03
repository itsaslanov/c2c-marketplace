import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { ADMIN_VERIFY_COPY, EMAIL_CODE } from "@/constants/auth";

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Local testing with any email (Resend test mode only delivers to the account owner's address):
 * with DEV_LOGIN_CODES="console" in .env, `npm run dev` prints the code in the terminal instead of emailing it.
 * Never active in production builds, whatever the env var says.
 */
const printCodesInTerminal = process.env.NODE_ENV === "development" && process.env.DEV_LOGIN_CODES === "console";

export async function sendLoginCode(email: string, code: string) {
  await sendCode(email, code, `${code} is your ${siteConfig.name} login code`, "Login");
}

/** Admin step-up code (/admin-verify). Same template as the login code, its own subject. */
export async function sendAdminCode(email: string, code: string) {
  await sendCode(email, code, ADMIN_VERIFY_COPY.emailSubject(code, siteConfig.name), "Admin");
}

async function sendCode(email: string, code: string, subject: string, kind: "Login" | "Admin") {
  if (printCodesInTerminal) {
    console.info(`\n[dev] ${kind} code for ${email}: ${code}  (DEV_LOGIN_CODES=console, not emailed)\n`);
    return;
  }

  // Body and layout live in the Resend template; it only receives the code.
  const { error } = await resend.emails.send({
    from: `${siteConfig.name} <${process.env.EMAIL_FROM}>`,
    to: email,
    subject,
    template: { id: EMAIL_CODE.resendTemplateId, variables: { CODE: code } },
  });

  // Log the reason only. Never log the code or the API key (the dev switch above is the only exception).
  if (error) {
    console.error(`[email] ${kind.toLowerCase()} code not sent:`, error.name, error.message);
    throw new Error("Could not send the code.");
  }
}
