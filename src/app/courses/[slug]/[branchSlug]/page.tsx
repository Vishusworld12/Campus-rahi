import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COURSES, getCourse } from "@/data/courses";
import { branchesForStream } from "@/data/programmes";
import { getCollege } from "@/data/colleges";
import { CollegeCard } from "@/components/CollegeCard";
import { WaContext } from "@/components/WaContext";
import { waLink } from "@/lib/wa";

type Params = Promise<{ slug: string; branchSlug: string }>;

export function generateStaticParams() {
  return COURSES.flatMap((c) =>
    branchesForStream(c.stream).map((b) => ({ slug: c.slug, branchSlug: b.branchSlug }))
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, branchSlug } = await params;
  const course = getCourse(slug);
  const branch = branchesForStream(course?.stream ?? "").find((b) => b.branchSlug === branchSlug);
  if (!course || !branch) return {};
  return {
    title: `${branch.branchName} Colleges in Uttarakhand`,
    description: `Verified private colleges offering ${branch.programmeName} in ${branch.branchName} in Uttarakhand — fees, eligibility and admission guidance.`,
    alternates: { canonical: `/courses/${slug}/${branchSlug}` },
  };
}

export default async function CourseBranchPage({ params }: { params: Params }) {
  const { slug, branchSlug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const branch = branchesForStream(course.stream).find((b) => b.branchSlug === branchSlug);
  if (!branch) notFound();
  const colleges = branch.colleges.map(getCollege).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <WaContext value={`${branch.programmeName} ${branch.branchName}`} />
      <section className="relative overflow-hidden bg-navy-dark text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(55% 55% at 80% 15%, rgba(31,195,224,0.18), transparent 70%), radial-gradient(45% 45% at 10% 90%, rgba(180,229,26,0.12), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 py-12">
          <nav className="text-xs text-white/45" aria-label="Breadcrumb">
            <Link href="/courses" className="hover:text-lime">Courses</Link> /{" "}
            <Link href={`/courses/${course.slug}`} className="hover:text-lime">{course.name.split(" (")[0]}</Link> / {branch.branchName}
          </nav>
          <h1 className="mt-3 font-heading text-3xl font-extrabold">{branch.programmeName} — {branch.branchName}</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            {colleges.length} verified private institution{colleges.length === 1 ? "" : "s"} in Uttarakhand
            officially list{colleges.length === 1 ? "s" : ""} this branch. Fees and eligibility differ per
            institution — open each college for its own details.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {colleges.map((c) => <CollegeCard key={c.slug} college={c} />)}
        </div>
        <div className="mt-10 rounded-3xl bg-lime-light p-6 text-center">
          <p className="font-heading text-lg font-extrabold text-navy">Comparing {branch.branchName} options?</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-ink/75">Ask which college fits your marks and budget — free, text-only.</p>
          <a
            href={waLink(`Hello, I am exploring CampusRaahi.in and would like guidance about ${branch.programmeName} ${branch.branchName} colleges in Uttarakhand.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-full bg-wa px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
          >
            💬 Ask on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
