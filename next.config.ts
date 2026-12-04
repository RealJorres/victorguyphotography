import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy.
 *
 * Pages are prerendered (static shell), so nonces are not available; Next's inline
 * bootstrap scripts therefore need 'unsafe-inline'. Everything else is locked down.
 * See node_modules/next/dist/docs/app/guides/content-security-policy.md ("Without Nonces").
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.squarespace-cdn.com",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src https://my.matterport.com https://www.zillow.com https://www.youtube-nocookie.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Photos are served by the Squarespace CDN (or any CDN later) through a custom
    // loader, so no Next image-optimization server is needed and hosting stays cheap.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [500, 750, 1000, 1500, 2500],
    imageSizes: [100, 300],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Keep every old Squarespace URL working (SEO equity + bookmarks).
    return [
      { source: "/home-1", destination: "/", permanent: true },
      { source: "/pricing", destination: "/portraits#sessions", permanent: true },
      {
        source: "/real-estate-photograghy-terms-licensing",
        destination: "/real-estate/terms",
        permanent: true,
      },
      { source: "/cart", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
