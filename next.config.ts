import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    /* AVIF first (smallest), WebP fallback; widths capped at what the photos actually have */
    formats: ["image/avif", "image/webp"],
    deviceSizes: [420, 640, 828, 1080, 1280],
    imageSizes: [256, 384],
    qualities: [75],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },
  experimental: {
    /* only ship the parts of these libraries a page imports */
    optimizePackageImports: ["gsap", "motion"],
    /* shared hosts (Hostinger) kill extra build processes: build in one process */
    cpus: 1,
    webpackBuildWorker: false,
  },
  async headers() {
    return [
      {
        source: "/:all*(webp|jpg|png|svg|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
