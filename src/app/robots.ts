import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Required by output: "export" — this metadata route is generated at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.domain}/sitemap.xml`,
  };
}
