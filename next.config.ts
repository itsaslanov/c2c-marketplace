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
