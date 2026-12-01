import Link from "next/link";
import { siteConfig } from "@/config/site";

// Admin shell (Figma page 04, 1440). TODO: allow only role = admin (check on the server).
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
    <div className="flex flex-1">
      <aside className="w-56 shrink-0 border-r border-line p-4">
        <p className="mb-4 font-semibold">{siteConfig.name} Admin</p>
        <nav className="flex flex-col gap-2 text-sm">
          {adminLinks.map(([href, label]) => (
            <Link key={href} href={href} className="text-muted hover:text-ink">
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}
