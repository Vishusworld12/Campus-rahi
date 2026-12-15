import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { COURSES, getCourse, collegesForCourse } from "@/data/courses";
import { CollegeCard } from "@/components/CollegeCard";
import { PageHero, SubHead } from "@/components/PageHero";
import { WaContext } from "@/components/WaContext";
import { StreamIcon } from "@/components/StreamIcon";
import { waLink, waCourseMessage } from "@/lib/wa";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) return {};
  return {
    title: `${c.name} in Uttarakhand — Colleges, Eligibility, Careers`,
    description: `${c.blurb} Eligibility: ${c.eligibility}`,
    alternates: { canonical: `/courses/${c.slug}` },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) notFound();
  const colleges = collegesForCourse(slug);

  return (
    <>
      <WaContext value={c.name} />
      <PageHero
        crumbs={[{ label: "Courses", href: "/courses" }]}
        crumbLabel={c.name.split(" (")[0]}
        title={
          <span className="flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl2 bg-white/10 text-lime">
              <StreamIcon stream={c.stream} className="h-7 w-7" />
            </span>
            {c.name}
          </span>
        }
        sub={c.blurb}
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-lime">
          {colleges.length} verified institution{colleges.length === 1 ? "" : "s"} offering this in Uttarakhand
        </p>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { k: "Eligibility", v: c.eligibility },
            { k: "Duration", v: c.duration },
            { k: "Career opportunities", v: c.careers.join(" · ") },
          ].map((x) => (
            <div key={x.k} className="rounded-xl2 border border-line bg-white p-5 shadow-soft">
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-aqua-dark">{x.k}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">{x.v}</p>
            </div>
          ))}
        </div>

        <div className="mt-12"><SubHead>Popular branches &amp; specialisations</SubHead></div>
        <div className="mt-4 flex flex-wrap gap-2">
          {c.branches.map((b) => (
            <span key={b} className="rounded-full border border-aqua/25 bg-aqua-light px-3.5 py-1.5 text-xs font-semibold text-aqua-dark">{b}</span>
          ))}
        </div>

        <div className="mt-14">
          <SubHead>Verified colleges offering {c.name.split(" (")[0]} ({colleges.length})</SubHead>
        </div>
        {colleges.length ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {colleges.map((col) => <CollegeCard key={col.slug} college={col} />)}
          </div>
        ) : (
          <p className="mt-4 rounded-xl2 border border-dashed border-line bg-white p-5 text-sm leading-relaxed text-muted">
            We haven&apos;t verified institutions for this course yet — research is in progress. Ask us on
            WhatsApp and we&apos;ll point you to official options.
          </p>
        )}

        <div className="mt-14 rounded-xl3 border border-lime/40 bg-lime-light p-8 text-center shadow-soft">
          <p className="font-heading text-xl font-extrabold text-navy">Not sure if {c.name.split(" (")[0]} fits you?</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/75">
            Ask about eligibility, fees or career scope — free, text-only guidance, no forms and no calls.
          </p>
          <a
            href={waLink(waCourseMessage(c.name))}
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
