import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy: only this site's own files plus the few Google services it really uses
 * (Analytics/Tag Manager when NEXT_PUBLIC_GA_ID is set, and the click-to-load Google Map iframe).
 * 'unsafe-inline' scripts are required by Next.js static rendering (inline hydration data);
 * everything else (other script hosts, plugins, framing, form posts, <base> hijacking) is blocked.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com" + (isDev ? " ws: wss:" : ""),
  "frame-src https://www.google.com https://maps.google.com",
  "media-src 'self' https://assets.mixkit.co", // free-licence background clips (Mixkit)
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Origin-Agent-Cluster", value: "?1" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  compress: true,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // the old manpower-mauve.vercel.app address must not be indexed as a duplicate of the real domain
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*\\.vercel\\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        // machine files (robots.txt, sitemap, llms.txt, IndexNow key, security.txt) must never appear as Google results.
        // Crawlers still read them normally; noindex only keeps the file itself out of search listings.
        source: "/:file(robots\\.txt|sitemap\\.xml|llms\\.txt|4df8e47e889b7dd098328fe33dc8eba6\\.txt)",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/.well-known/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        // favicons: cache 1 day (stable URLs for Google's favicon crawler, still updatable)
        source: "/:file(favicon.ico|icon.png|apple-icon.png)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/icons/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        // long-cache static images (logos, photos)
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      // common alternate URLs people (and old links) may use
      { source: "/home", destination: "/", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/our-clients", destination: "/clients", permanent: true },
      { source: "/request-manpower", destination: "/contact#request-form", permanent: true },
      { source: "/jobs", destination: "/careers", permanent: true },
      { source: "/workforce", destination: "/#trades", permanent: true },
    ];
  },
};

export default nextConfig;
