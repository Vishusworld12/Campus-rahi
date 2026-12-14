import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import { COLLEGES } from "@/data/colleges";
import { CollegeCard } from "@/components/CollegeCard";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Private Universities in Uttarakhand",
  description:
    "All verified private and deemed universities in Uttarakhand — programmes, fees, hostels and placements from official sources.",
  alternates: { canonical: "/universities" },
};

export default function UniversitiesPage() {
  const universities = COLLEGES.filter((c) => c.kind === "university");

  return (
    <>
      <PageHero
        eyebrow="Universities"
        title="Private Universities in Uttarakhand"
        sub="CampusRaahi covers private institutions only. Every profile links its official website and official social channels, and says plainly where a figure is still unverified."
        crumbs={[{ label: "Colleges", href: "/colleges" }]}
      >
        <span className="inline-flex items-center gap-1.5 text-xs text-white/60">
          <GraduationCap className="h-4 w-4 text-lime" /> {universities.length} verified private &amp; deemed universities
        </span>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {universities.map((c) => (
            <CollegeCard key={c.slug} college={c} />
          ))}
        </div>
      </div>
    </>
  );
}
