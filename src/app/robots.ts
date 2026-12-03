import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// Private and personal areas stay out of search engines. Admin pages also send noindex (admin layout metadata),
// since a Disallow alone doesn't stop a linked URL from being listed.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/me", "/chat", "/login", "/onboarding", "/reviews/new", "/api/", "/dev"],
    },
    sitemap: siteUrl("/sitemap.xml"),
  };
}
