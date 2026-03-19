import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    // Supabase Storage already serves assets from a global CDN.
    // Skipping Next.js re-optimization avoids remotePatterns matching issues
    // and prevents double-CDN latency.
    unoptimized: true,
  },
};

export default nextConfig;
