// Site-wide constants shared by server and client components.
// Values are inlined at build time from NEXT_PUBLIC_* env vars so the same
// codebase can produce the Vercel deployment (https://fossradar.dev) and the
// static GitHub Pages export (https://swathigampa354-ship-it.github.io/fossradar).

export const isStaticExport =
  process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://fossradar.dev"
).replace(/\/$/, "");

/** Prefix an absolute public-asset path (e.g. "/logos/x.png") with the basePath. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}
