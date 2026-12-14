import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { COURSES, getCourse } from "@/data/courses";
import { branchesForStream } from "@/data/programmes";
import { getCollege } from "@/data/colleges";
import { CollegeCard } from "@/components/CollegeCard";
import { PageHero } from "@/components/PageHero";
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
      <PageHero
        compact
        crumbs={[
          { label: "Courses", href: "/courses" },
          { label: course.name.split(" (")[0], href: `/courses/${course.slug}` },
        ]}
        crumbLabel={branch.branchName}
        eyebrow="Branch / specialisation"
        title={`${branch.programmeName} — ${branch.branchName}`}
        sub={
          <>
            {colleges.length} verified private institution{colleges.length === 1 ? "" : "s"} in Uttarakhand
            officially list{colleges.length === 1 ? "s" : ""} this branch. Fees and eligibility differ per
            institution — open each college for its own details.
          </>
        }
      />

      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {colleges.map((c) => <CollegeCard key={c.slug} college={c} />)}
        </div>
        <div className="mt-14 rounded-xl3 border border-lime/40 bg-lime-light p-8 text-center shadow-soft">
          <p className="font-heading text-xl font-extrabold text-navy">Comparing {branch.branchName} options?</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/75">
            Ask which college fits your marks and budget — free, text-only guidance, no forms and no calls.
          </p>
          <a
            href={waLink(`Hello, I am exploring CampusRaahi.in and would like guidance about ${branch.programmeName} ${branch.branchName} colleges in Uttarakhand.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-wa px-6 py-3 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
