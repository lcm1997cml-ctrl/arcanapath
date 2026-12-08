// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
    unoptimized: true,
  },
  // Baseline security headers (no CSP yet — Stripe/fonts/inline JSON-LD need a
  // tested policy first).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Brand domain: send old vercel.app URLs and www to https://tarotanka.com.
  // /api/* is excluded so the Stripe webhook (still registered on the old
  // domain) and other API calls are never redirected.
  async redirects() {
    return [
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "arcanapath-two.vercel.app" }],
        destination: "https://tarotanka.com/:path",
        permanent: true,
      },
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "www.tarotanka.com" }],
        destination: "https://tarotanka.com/:path",
        permanent: true,
      },
    ];
  },
  // Allow large JSON imports
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
    };
    return config;
  },
};

export default nextConfig;
