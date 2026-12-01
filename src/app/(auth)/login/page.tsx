import { AuthShell } from "@/components/auth/AuthShell";
import { SignInForm } from "@/components/auth/SignInForm";
import { Wordmark } from "@/components/layout/Wordmark";

export const metadata = { title: "Sign in" };

// Sign in: Figma M14 (mobile) + D13 (desktop). Next step: /login/code.
export default function LoginPage() {
  return (
    <AuthShell>
      <Wordmark className="self-start" />
      <SignInForm />
    </AuthShell>
  );
}
