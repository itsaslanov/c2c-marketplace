import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { EMAIL_CODE } from "@/constants/auth";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendLoginCode(email: string, code: string) {
  const minutes = EMAIL_CODE.expiresInSeconds / 60;

  const { error } = await resend.emails.send({
    from: `${siteConfig.name} <${process.env.EMAIL_FROM}>`,
    to: email,
    subject: `${code} is your ${siteConfig.name} login code`,
    text: `Your ${siteConfig.name} login code is ${code}.\n\nIt expires in ${minutes} minutes. If you didn't ask for this, ignore this email.`,
  });

  // Log the reason only. Never log the code or the API key.
  if (error) {
    console.error("[email] login code not sent:", error.name, error.message);
    throw new Error("Could not send the login code.");
  }
}
