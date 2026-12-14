import type { MetadataRoute } from "next";
import { COLLEGES, DISTRICTS, districtSlug } from "@/data/colleges";
import { COURSES } from "@/data/courses";
import { getProgrammes } from "@/data/programmes";
import { SITE } from "@/lib/site";

// Required by output: "export" — this metadata route is generated at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = SITE.domain;
  const statics = [
    "",
    "/colleges",
    "/universities",
    "/courses",
    "/compare",
    "/shortlist",
    "/college-finder",
    "/admissions",
    "/scholarships",
    "/about",
    "/privacy-policy",
    "/terms-and-conditions",
    "/disclaimer",
  ].map((p) => ({
    url: `${base}${p || "/"}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));

  const colleges = COLLEGES.flatMap((c) => {
    const progs = getProgrammes(c.slug);
    return [
      {
        url: `${base}/colleges/${c.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: c.featured ? 0.9 : 0.8,
      },
      ...(progs.length
        ? [
            {
              url: `${base}/colleges/${c.slug}/courses`,
              lastModified: now,
              changeFrequency: "weekly" as const,
              priority: 0.7,
            },
          ]
        : []),
      ...progs.flatMap((p) => [
        {
          url: `${base}/colleges/${c.slug}/courses/${p.slug}`,
          lastModified: now,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        },
        ...p.branches.map((b) => ({
          url: `${base}/colleges/${c.slug}/courses/${p.slug}/${b.slug}`,
          lastModified: now,
          changeFrequency: "monthly" as const,
          priority: 0.5,
        })),
      ]),
    ];
  });

  const courses = COURSES.map((c) => ({
    url: `${base}/courses/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const districts = DISTRICTS.map((d) => ({
    url: `${base}/districts/${districtSlug(d)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...statics, ...colleges, ...courses, ...districts];
}
