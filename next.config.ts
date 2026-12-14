import type { NextConfig } from "next";

/**
 * Built as a fully static site (`output: "export"`) and served from
 * Cloudflare Pages. Nothing here needs a Node runtime: there are no route
 * handlers, no server actions, and every page is prerendered.
 *
 * Two consequences worth knowing:
 *
 * - next/image optimisation is unavailable, so every file in public/images is
 *   pre-sized and compressed to what it is actually displayed at. Check the
 *   weight of anything new you add there; it ships as-is.
 * - `redirects()` does not run. The three legacy paths live in
 *   public/_redirects, which Cloudflare Pages reads directly.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
