import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminVerifyForm } from "@/components/auth/AdminVerifyForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthCardSkeleton } from "@/components/loading/skeletons";
import { ADMIN_VERIFY_COPY as T } from "@/constants/auth";
import { isAdminVerified } from "@/lib/admin/step-up";
import { safeReturnTo } from "@/lib/return-to";
import { getSession, requireUser } from "@/lib/session";

export const metadata: Metadata = { title: T.title, robots: { index: false, follow: false } };

// Admin step-up: a fresh email code before /admin (valid ADMIN_VERIFY.validHours per session).
// Outside /admin on purpose: the admin layout's requireAdmin() sends unverified admins here.
export default function AdminVerifyPage({ searchParams }: PageProps<"/admin-verify">) {
  return (
    <AuthShell>
      <Suspense fallback={<AuthCardSkeleton />}>
        <AdminVerifyGate searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function AdminVerifyGate({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = (await searchParams).next;
  const next = safeReturnTo(typeof raw === "string" ? raw : null, "/admin");
  const user = await requireUser(`/admin-verify?next=${encodeURIComponent(next)}`);
  if (user.role !== "admin") notFound(); // same as /admin: the area doesn't reveal itself
  const session = await getSession();
  if (session && (await isAdminVerified(session.session.id))) redirect(next);

  return <AdminVerifyForm email={user.email} next={next} />;
}
