import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminShellSkeleton } from "@/components/loading/skeletons";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { getOpenReportCount } from "@/lib/admin/queries";
import { requireAdmin } from "@/lib/session";
import { avatarUrl } from "@/lib/storage";

// Admin shell (Figma 04 Admin, 1440): sidebar + main (padding 32/40/48/40, gap 24).
// Only role = admin, checked on the server; everyone else gets a 404 so the area doesn't reveal itself.
// (Every admin action also re-checks the role on the server.)

// Never in search results (robots.txt also disallows /admin).
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<AdminShellSkeleton />}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}

async function AdminGate({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin("/admin");
  const openReports = await getOpenReportCount();

  return (
    <div className="flex min-h-screen flex-1 bg-bg">
      <AdminSidebar openReports={openReports} me={{ name: user.name, avatarUrl: avatarUrl(user.image) }} />
      <main className="flex min-w-0 flex-1 flex-col gap-6 px-10 pt-8 pb-12">{children}</main>
    </div>
  );
}
