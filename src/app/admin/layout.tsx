import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { requireUser } from "@/lib/session";

// Admin shell (Figma page 04, 1440). Only role = admin, checked on the server.
// (proxy.ts already sent logged-out visitors to /login.)
const adminLinks = [
  ["/admin", "Dashboard"],
  ["/admin/reports", "Reports"],
  ["/admin/listings", "Listings"],
  ["/admin/users", "Users"],
  ["/admin/reviews", "Reviews"],
  ["/admin/audit-log", "Audit log"],
] as const;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}

// Reads the session (per request), so it renders inside <Suspense>.
// Non-admins get a 404, so the admin area doesn't reveal that it exists.
async function AdminGate({ children }: { children: React.ReactNode }) {
  const user = await requireUser("/admin");
  if (user.role !== "admin") notFound();

  return (
    <div className="flex flex-1">
      <aside className="w-56 shrink-0 border-r border-line p-4">
        <p className="type-label-m mb-4 text-ink-strong">{siteConfig.name} Admin</p>
        <nav className="flex flex-col gap-2">
          {adminLinks.map(([href, label]) => (
            <Link key={href} href={href} className="type-body-s text-muted hover:text-ink">
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}
