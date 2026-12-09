import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DISTRICTS, districtSlug, districtFromSlug, COLLEGES } from "@/data/colleges";
import { CollegeCard } from "@/components/CollegeCard";
import { waLink } from "@/lib/wa";

type Params = Promise<{ districtSlug: string }>;

export function generateStaticParams() {
  return DISTRICTS.map((d) => ({ districtSlug: districtSlug(d) }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { districtSlug: ds } = await params;
  const d = districtFromSlug(ds);
  if (!d) return {};
  return {
    title: `Private Colleges in ${d} District`,
    description: `Verified private colleges and universities in ${d} district, Uttarakhand — courses, fees and admission guidance.`,
    alternates: { canonical: `/districts/${ds}` },
  };
}

export default async function DistrictPage({ params }: { params: Params }) {
  const { districtSlug: ds } = await params;
  const d = districtFromSlug(ds);
  if (!d) notFound();
  const colleges = COLLEGES.filter((c) => c.district === d);
  const others = DISTRICTS.filter((x) => x !== d);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link> /{" "}
        <Link href="/colleges" className="hover:underline">Colleges</Link> / {d} district
      </nav>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy">Private Colleges in {d}</h1>

      {colleges.length ? (
        <>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            {colleges.length} verified private institution{colleges.length === 1 ? "" : "s"} in {d} district.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {colleges.map((c) => <CollegeCard key={c.slug} college={c} />)}
          </div>
        </>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-line bg-white p-10 text-center">
          <p className="font-heading text-lg font-bold text-navy">Research in progress for {d}</p>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
            We haven&apos;t yet verified any privately owned higher-education institution in {d} district —
            much of higher education in the hill districts is government-run, which is outside
            CampusRaahi&apos;s private-only scope. We list only verified institutions, never invented ones.
            If you know a recognised private college here, tell us and we&apos;ll verify it.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <a
              href={waLink(`Hi! I'd like to suggest a private college in ${d} district for CampusRaahi.in: `)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-wa px-6 py-2.5 text-sm font-bold text-white"
            >
              💬 Suggest a college
            </a>
            <Link href="/colleges" className="rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white">
              Browse all districts
            </Link>
          </div>
        </div>
      )}

      <h2 className="mt-14 font-heading text-lg font-extrabold text-navy">Other districts</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {others.map((x) => (
          <Link key={x} href={`/districts/${districtSlug(x)}`} className="rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold text-navy hover:border-navy">
            {x}
          </Link>
        ))}
      </div>
    </div>
  );
}
