import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { COURSES, collegesForCourse } from "@/data/courses";
import { PageHero } from "@/components/PageHero";
import { StreamIcon } from "@/components/StreamIcon";

export const metadata: Metadata = {
  title: "Explore Courses in Uttarakhand",
  description:
    "Engineering, management, medical, pharmacy, law, agriculture and more — eligibility, duration, branches, careers and verified Uttarakhand colleges for each course.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  const totalColleges = new Set(COURSES.flatMap((c) => collegesForCourse(c.slug).map((x) => x.slug))).size;

  return (
    <>
      <PageHero
        eyebrow="Course library"
        title="Explore Courses"
        sub="Every course page covers eligibility, duration, branches, career paths and the verified private institutions in Uttarakhand offering it — all open, nothing behind a form."
      >
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs text-white/60">
          <span className="flex items-center gap-1.5">
            <GraduationCap className="h-4 w-4 text-lime" /> {COURSES.length} course categories
          </span>
          <span className="flex items-center gap-1.5">
            <GraduationCap className="h-4 w-4 text-lime" /> {totalColleges} institutions mapped
          </span>
        </div>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c) => {
            const n = collegesForCourse(c.slug).length;
            return (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                className="group flex flex-col rounded-xl2 border border-line bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:border-aqua/40 hover:shadow-lift"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl2 bg-aqua-light text-navy transition group-hover:bg-lime-light">
                  <StreamIcon stream={c.stream} className="h-6 w-6" />
                </span>
                <h2 className="mt-3 font-heading text-base font-bold text-navy group-hover:text-aqua-dark">{c.name}</h2>
                <p className="mt-1 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{c.blurb}</p>
                <p className="mt-4 flex items-center gap-1 text-xs font-bold text-navy">
                  {n} verified college{n === 1 ? "" : "s"}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
