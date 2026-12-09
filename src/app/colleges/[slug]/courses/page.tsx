import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLEGES, getCollege } from "@/data/colleges";
import { getProgrammes } from "@/data/programmes";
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
      <section className="bg-navy-dark text-white">
        <div className="mx-auto max-w-7xl px-5 py-10">
          <nav className="text-xs text-white/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-lime">Home</Link> /{" "}
            <Link href="/colleges" className="hover:text-lime">Colleges</Link> /{" "}
            <Link href={`/colleges/${c.slug}`} className="hover:text-lime">{c.shortName}</Link> / Courses
          </nav>
          <h1 className="mt-3 font-heading text-3xl font-extrabold">
            Courses at {c.shortName}
            {c.featured && (
              <span className="ml-3 align-middle rounded-full bg-lime px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider text-navy">Promoted</span>
            )}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            {programmes.length} verified programme{programmes.length === 1 ? "" : "s"} from the official
            website — every branch and specialisation listed is one this institution actually offers.
            {c.verification && !c.verification.programmesComplete &&
              " The complete official catalogue is still being researched; more programmes will appear as they're verified."}
          </p>
        </div>
      </section>
      <CourseExplorer college={{ slug: c.slug, shortName: c.shortName }} programmes={programmes} />
    </>
  );
}
