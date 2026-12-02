import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LEGAL_COPY } from "@/constants/legal/types";
import { FOOTER_LINKS } from "@/constants/navigation";

// Figma D1 "footer": top border, padding 32/48, space-between. "© year Name" Meta muted · links Body/S muted, gap 24.
// Desktop only (mobile has the TabBar instead).
export function SiteFooter() {
  return (
    <footer className="hidden border-t border-line lg:block">
      <div className="page-container flex items-center justify-between gap-8 pt-8 pb-12">
        <div className="flex flex-col gap-1">
          <p className="type-meta text-muted">
            © {siteConfig.copyrightYear} {siteConfig.name}
          </p>
          <p className="type-meta text-muted">{LEGAL_COPY.notParty}</p>
        </div>
        <nav className="flex gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.label} href={link.href} prefetch={false} className="type-body-s text-muted hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
