import type { NextConfig } from "next";

// When NEXT_PUBLIC_STATIC_EXPORT=true (GitHub Pages workflow), emit a fully
// static export under the /fossradar project subpath. Otherwise this is a
// normal server-capable Next.js build (Vercel).
const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const basePath = isStaticExport
  ? process.env.NEXT_PUBLIC_BASE_PATH || "/fossradar"
  : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isStaticExport
    ? {
        output: "export" as const,
        basePath,
        trailingSlash: true,
      }
    : {}),
  images: {
    // next/image optimisation needs a server; ship originals on Pages.
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  // Custom headers are not supported by static exports, so only add them
  // to the server (Vercel) build.
  ...(isStaticExport
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "DENY" },
                {
                  key: "Referrer-Policy",
                  value: "strict-origin-when-cross-origin",
                },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
