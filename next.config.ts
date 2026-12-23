import type { NextConfig } from "next";

/**
 * Report-only CSP. It does not block anything; it records violations so the
 * policy can be enforced later. Origins below were checked against a live
 * load of this page plus the Hawaii News Now (Arc PoWa) player that the
 * Press section embeds:
 *
 * Observed on load:
 * - maps.google.com (Visit map iframes)
 * - gray.video-player.arcpublishing.com (powaBoot.js, org/gray.js, hls.js)
 * - gray-config-prod.api.arc-cdn.net (video metadata)
 * - gray-config-prod.api.cdn.arcpublishing.com (geo restriction check)
 * - powa-ingest-prod-us-east-1.video-player.arcpublishing.com (player beacon;
 *   localhost uses powa-ingest-dev-us-east-1 instead)
 * - do0bihdskp9dy.cloudfront.net (player poster image)
 *
 * Used when that clip plays (video API for the embedded uuid, and the
 * player bundle, which turns ads on for this video):
 * - d1l66zlxaqpl1u.cloudfront.net (HLS / MP4)
 * - imasdk.googleapis.com, Google ad hosts (playVideoAds is true)
 * - *.litix.io (Mux beacons shipped inside the player)
 *
 * Blog (/blog): photos inside a post load straight from cdn.sanity.io.
 *
 * Google tag (GTM-TZKQN89D), installed from the root layout:
 * - www.googletagmanager.com (gtm.js, and the noscript iframe if a tag uses it)
 * - www.google-analytics.com, *.google-analytics.com, *.analytics.google.com
 *   (GA4 collect / gtag beacons once a destination is configured in GTM)
 *
 * 'unsafe-inline' covers Next's bootstrap scripts, the JSON-LD block, and
 * the style attributes already in the markup. Nonces would force the page
 * to render dynamically, which fights the LCP work.
 */
function contentSecurityPolicy(): string {
  const isDev = process.env.NODE_ENV === "development";
  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    [
      "script-src 'self' 'unsafe-inline'",
      isDev ? "'unsafe-eval'" : "",
      "https://gray.video-player.arcpublishing.com",
      "https://imasdk.googleapis.com",
      "https://pagead2.googlesyndication.com",
      "https://securepubads.g.doubleclick.net",
      "https://www.googletagservices.com",
      "https://tpc.googlesyndication.com",
      "https://www.google.com",
      "https://adservice.google.com",
      "https://www.gstatic.com",
      "https://www.googletagmanager.com",
    ]
      .filter(Boolean)
      .join(" "),
    "style-src 'self' 'unsafe-inline'",
    [
      "img-src 'self' data: blob:",
      "https://do0bihdskp9dy.cloudfront.net",
      "https://d1l66zlxaqpl1u.cloudfront.net",
      "https://img.litix.io",
      "https://pagead2.googlesyndication.com",
      "https://securepubads.g.doubleclick.net",
      "https://tpc.googlesyndication.com",
      "https://googleads.g.doubleclick.net",
      "https://www.gstatic.com",
      "https://www.google.com",
      "https://maps.gstatic.com",
      "https://cdn.sanity.io",
      "https://www.googletagmanager.com",
      "https://www.google-analytics.com",
      "https://*.google-analytics.com",
      "https://*.analytics.google.com",
    ].join(" "),
    "font-src 'self' data:",
    [
      "media-src 'self' blob:",
      "https://d1l66zlxaqpl1u.cloudfront.net",
      "https://do0bihdskp9dy.cloudfront.net",
      "https://redirector.googlevideo.com",
    ].join(" "),
    [
      "connect-src 'self'",
      "https://gray.video-player.arcpublishing.com",
      "https://gray-config-prod.api.arc-cdn.net",
      "https://gray-config-prod.api.cdn.arcpublishing.com",
      "https://powa-ingest-prod-us-east-1.video-player.arcpublishing.com",
      // The player switches its beacon to the dev ingest host on localhost.
      "https://powa-ingest-dev-us-east-1.video-player.arcpublishing.com",
      "https://d1l66zlxaqpl1u.cloudfront.net",
      "https://*.litix.io",
      "https://pagead2.googlesyndication.com",
      "https://securepubads.g.doubleclick.net",
      "https://googleads.g.doubleclick.net",
      "https://adservice.google.com",
      "https://tpc.googlesyndication.com",
      "https://csi.gstatic.com",
      "https://www.googletagmanager.com",
      "https://www.google-analytics.com",
      "https://*.google-analytics.com",
      "https://*.analytics.google.com",
      "https://www.google.com",
    ].join(" "),
    [
      "frame-src",
      "https://maps.google.com",
      "https://www.google.com",
      "https://imasdk.googleapis.com",
      "https://googleads.g.doubleclick.net",
      "https://tpc.googlesyndication.com",
      "https://securepubads.g.doubleclick.net",
      "https://www.googletagmanager.com",
    ].join(" "),
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "upgrade-insecure-requests",
  ];
  return directives.join("; ");
}

function securityHeaders() {
  return [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: [
        "accelerometer=()",
        "camera=()",
        "geolocation=()",
        "gyroscope=()",
        "magnetometer=()",
        "microphone=()",
        "payment=()",
        "usb=()",
        "browsing-topics=()",
      ].join(", "),
    },
    { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy() },
  ];
}

const longCache = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Optimized responses live at least this long. /img itself is immutable
    // for a year (see headers), and the optimizer keeps the longer of the two.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    // Blog covers and cards come from Sanity. A replaced photo gets a new
    // asset URL, so the long cache above never serves a stale one.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" }],
  },
  async headers() {
    const rules = [
      { source: "/:path*", headers: securityHeaders() },
      // Photos, brand SVGs, the story poster, and story.mp4 all live under /img.
      { source: "/img/:path*", headers: longCache },
    ];
    // next/font files are hashed under /_next/static. Next already marks that
    // tree immutable in production; set it here too so the header is explicit.
    // Skip it in development — an immutable cache there serves stale chunks.
    if (process.env.NODE_ENV === "production") {
      rules.push({ source: "/_next/static/:path*", headers: longCache });
    }
    return rules;
  },
};

export default nextConfig;
