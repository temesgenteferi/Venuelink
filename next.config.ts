import type { NextConfig } from "next";

/**
 * The site is exported as plain HTML, CSS and JS into `out/` and served by Cloudflare
 * as static files. Static export has no Next.js server, so:
 * - Cache Components and Partial Prefetching stay off (not supported with export).
 * - Images are served as they are; the photos in public/images are already sized for the web.
 * - The /organizers redirect lives in public/_redirects, which Cloudflare reads.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
