import { AuthShell } from "@/components/auth/AuthShell";
import { ReturnBackLink } from "@/components/auth/ReturnBackLink";
import { SignInForm } from "@/components/auth/SignInForm";
import { Wordmark } from "@/components/layout/Wordmark";
import { enabledSocialProviders } from "@/lib/social-providers";

export const metadata = { title: "Sign in" };

// Sign in: Figma M14 (mobile) + D13 (desktop). Next step: /login/code.
// "Back" (top nav on desktop, arrow on mobile) returns to the page that sent the user here.
export default function LoginPage() {
  return (
    <AuthShell mobileTop="code" back={<ReturnBackLink variant="nav" />}>
      <ReturnBackLink variant="arrow" />
      <Wordmark className="self-start" />
      <SignInForm providers={enabledSocialProviders()} />
    </AuthShell>
  );
}
