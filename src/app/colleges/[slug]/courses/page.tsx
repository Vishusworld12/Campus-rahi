import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COLLEGES, getCollege } from "@/data/colleges";
import { getProgrammes } from "@/data/programmes";
import { PageHero } from "@/components/PageHero";
import { WaContext } from "@/components/WaContext";
import { CourseExplorer } from "./explorer";

export function generateStaticParams() {
  return COLLEGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollege(slug);
  if (!c) return {};
  return {
    title: `All Courses at ${c.shortName} — Programmes, Branches, Fees`,
    description: `Every verified programme at ${c.shortName} with branches, specialisations, duration and fees where published.`,
    alternates: { canonical: `/colleges/${c.slug}/courses` },
  };
}

export default async function CollegeCoursesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCollege(slug);
  if (!c) notFound();
  const programmes = getProgrammes(c.slug);

  return (
    <>
      <WaContext value={`courses at ${c.shortName}`} />
      <PageHero
        compact
        crumbs={[
          { label: "Colleges", href: "/colleges" },
          { label: c.shortName, href: `/colleges/${c.slug}` },
        ]}
        crumbLabel="Courses"
        title={
          <>
            Courses at {c.shortName}
            {c.featured && (
              <span className="ml-3 align-middle rounded-full bg-lime px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider text-navy">
                Promoted
              </span>
            )}
          </>
        }
        sub={
          <>
            {programmes.length} verified programme{programmes.length === 1 ? "" : "s"} from the official
            website — every branch and specialisation listed is one this institution actually offers.
            {c.verification && !c.verification.programmesComplete &&
              " The complete official catalogue is still being researched; more programmes will appear as they're verified."}
          </>
        }
      />
      <CourseExplorer college={{ slug: c.slug, shortName: c.shortName }} programmes={programmes} />
    </>
  );
}
