import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCardSkeleton } from "@/components/loading/skeletons";
import { AuthShell } from "@/components/auth/AuthShell";
import { OnboardingForm } from "@/components/profile/OnboardingForm";
import { AUTH_COPY } from "@/constants/auth";
import { safeReturnTo } from "@/lib/return-to";
import { isOnboarded, requireUser } from "@/lib/session";

export const metadata = { title: "Finish your profile" };

// Finish profile: Figma M16 (mobile) + D15 (desktop). Shown once, right after the first login.
export default function OnboardingPage({ searchParams }: PageProps<"/onboarding">) {
  return (
    <AuthShell mobileTop="code" back={{ href: "/", label: AUTH_COPY.back }}>
      <Suspense fallback={<AuthCardSkeleton />}>
        <OnboardingGate searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function OnboardingGate({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = (await searchParams).next;
  const next = safeReturnTo(Array.isArray(raw) ? raw[0] : raw);
  const user = await requireUser(`/onboarding?next=${encodeURIComponent(next)}`, { allowIncomplete: true });
  if (isOnboarded(user)) redirect(next); // already finished
  // Kakao / Google sign-ups: their nickname / name is suggested; the user can change it.
  return <OnboardingForm next={next} initialName={user.name} />;
}
