import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Basic security and performance headers (applied via Netlify/Vercel
  // proxy-compatible responses). Values stay conservative so we do not
  // break the inline analytics script.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            // Restrict domains that may load resources. Inline scripts are
            // allowed (Next.js + the GA bootstrap). Extend as needed.
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
              "img-src 'self' data: blob: https://*.google.com https://*.gstatic.com",
              "style-src 'self' 'unsafe-inline'",
              "frame-src https://www.google.com https://www.google.co.in https://maps.google.com",
              "font-src 'self' data:",
              "connect-src 'self' https://www.google-analytics.com https://analytics.google.com",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;