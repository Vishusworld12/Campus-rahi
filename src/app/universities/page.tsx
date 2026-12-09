import type { Metadata } from "next";
import Link from "next/link";
import { COLLEGES } from "@/data/colleges";
import { CollegeCard } from "@/components/CollegeCard";

export const metadata: Metadata = {
  title: "Private Universities in Uttarakhand",
  description:
    "All verified private and deemed universities in Uttarakhand — programmes, fees, hostels and placements from official sources.",
  alternates: { canonical: "/universities" },
};

export default function UniversitiesPage() {
  const universities = COLLEGES.filter((c) => c.kind === "university");
  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link> / Universities
      </nav>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy">Private Universities in Uttarakhand</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        {universities.length} verified private and deemed universities. CampusRaahi covers private
        institutions only; every profile links its official website and social channels.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {universities.map((c) => <CollegeCard key={c.slug} college={c} />)}
      </div>
    </div>
  );
}
