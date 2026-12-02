import type { NextConfig } from "next";

// Photos are served from object storage (Supabase Storage now, Cloudflare R2 later).
// Allow next/image to load from NEXT_PUBLIC_STORAGE_PUBLIC_URL, whatever host it points to.
const storageUrl = process.env.NEXT_PUBLIC_STORAGE_PUBLIC_URL ? new URL(process.env.NEXT_PUBLIC_STORAGE_PUBLIC_URL) : null;

const nextConfig: NextConfig = {
  /* config options here */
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
