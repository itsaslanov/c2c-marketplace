import { AuthShell } from "@/components/auth/AuthShell";
import { CodeForm } from "@/components/auth/CodeForm";
import { AUTH_COPY } from "@/constants/auth";

export const metadata = { title: "Check your email" };

// Email code: Figma M15 (mobile) + D14 (desktop). Reached from /login after the code is sent.
export default function LoginCodePage() {
  return (
    <AuthShell mobileTop="code" back={{ href: "/login", label: AUTH_COPY.back }}>
      <CodeForm />
    </AuthShell>
  );
}
