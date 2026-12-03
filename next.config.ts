import type { NextConfig } from "next";

// Photos are served from object storage (Supabase Storage now, Cloudflare R2 later).
// Allow next/image to load from NEXT_PUBLIC_STORAGE_PUBLIC_URL, whatever host it points to.
const storageUrl = process.env.NEXT_PUBLIC_STORAGE_PUBLIC_URL ? new URL(process.env.NEXT_PUBLIC_STORAGE_PUBLIC_URL) : null;

// Sent on every response. Geolocation is allowed for our own origin only while "Use my current location" is on
// (on unless NEXT_PUBLIC_ENABLE_GEOLOCATION="false", see src/lib/maps/public.ts); camera, microphone and payment are never used.
const geolocation = process.env.NEXT_PUBLIC_ENABLE_GEOLOCATION === "false" ? "()" : "(self)";
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: `camera=(), microphone=(), payment=(), usb=(), browsing-topics=(), geolocation=${geolocation}` },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // My page (Figma M24) is the same screen as M25 at /me/listings; the "Me" tab and nav avatar link to /me.
  // A config redirect (not a page calling redirect()) so dev's instant-navigation check has nothing to render.
  async redirects() {
    return [{ source: "/me", destination: "/me/listings", permanent: false }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // On every /admin response (redirects and 404s too), not only pages that render the noindex meta tag.
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  images: {
    remotePatterns: storageUrl
      ? [
          {
            protocol: storageUrl.protocol.replace(":", "") as "http" | "https",
            hostname: storageUrl.hostname,
            pathname: `${storageUrl.pathname.replace(/\/$/, "")}/**`,
          },
        ]
      : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
