import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COURSES, collegesForCourse } from "@/data/courses";

export const metadata: Metadata = {
  title: "Explore Courses in Uttarakhand",
  description:
    "Engineering, management, medical, pharmacy, law, agriculture and more — eligibility, duration, branches, careers and verified Uttarakhand colleges for each course.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link> / Courses
      </nav>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy">Explore Courses</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Each course page covers eligibility, duration, branches, career paths and the verified
        Uttarakhand institutions offering it.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COURSES.map((c) => {
          const n = collegesForCourse(c.slug).length;
          return (
            <Link
              key={c.slug}
              href={`/courses/${c.slug}`}
              className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-lg"
            >
              <span className="text-3xl" aria-hidden="true">{c.emoji}</span>
              <h2 className="mt-2 font-heading text-base font-bold text-navy group-hover:underline">{c.name}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{c.blurb}</p>
              <p className="mt-3 flex items-center gap-1 text-xs font-bold text-navy">
                {n} verified college{n === 1 ? "" : "s"} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
