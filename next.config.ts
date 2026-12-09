import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Photos are pre-sized and compressed to WebP in /public/img (scripts/optimize-images.mjs),
  // so skip the Vercel Image Optimization service and its quota.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
