import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COURSES, getCourse, collegesForCourse } from "@/data/courses";
import { CollegeCard } from "@/components/CollegeCard";
import { WaContext } from "@/components/WaContext";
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
      <section className="bg-navy-dark text-white">
        <div className="mx-auto max-w-7xl px-5 py-12">
          <nav className="text-xs text-white/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-lime">Home</Link> / <Link href="/courses" className="hover:text-lime">Courses</Link> / {c.name.split(" (")[0]}
          </nav>
          <h1 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl">
            <span aria-hidden="true">{c.emoji}</span> {c.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">{c.blurb}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Eligibility</p>
            <p className="mt-1.5 text-sm text-ink/85">{c.eligibility}</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Duration</p>
            <p className="mt-1.5 text-sm text-ink/85">{c.duration}</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Career opportunities</p>
            <p className="mt-1.5 text-sm text-ink/85">{c.careers.join(" · ")}</p>
          </div>
        </div>

        <h2 className="mt-10 font-heading text-xl font-extrabold text-navy">Popular branches &amp; specialisations</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {c.branches.map((b) => (
            <span key={b} className="rounded-full bg-lime-light px-3.5 py-1.5 text-xs font-semibold text-navy">{b}</span>
          ))}
        </div>

        <h2 className="mt-12 font-heading text-xl font-extrabold text-navy">
          Verified colleges offering {c.name.split(" (")[0]} ({colleges.length})
        </h2>
        {colleges.length ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {colleges.map((col) => <CollegeCard key={col.slug} college={col} />)}
          </div>
        ) : (
          <p className="mt-4 rounded-xl border border-dashed border-line bg-white p-5 text-sm text-muted">
            We haven&apos;t verified institutions for this course yet — research is in progress. Ask us on
            WhatsApp and we&apos;ll point you to official options.
          </p>
        )}

        <div className="mt-12 rounded-3xl bg-lime-light p-6 text-center">
          <p className="font-heading text-lg font-extrabold text-navy">Not sure if {c.name.split(" (")[0]} fits you?</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-ink/75">Ask about eligibility, fees or career scope — free, text-only, no forms.</p>
          <a
            href={waLink(waCourseMessage(c.name))}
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
