import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { DISTRICTS, districtSlug, districtFromSlug, COLLEGES } from "@/data/colleges";
import { CollegeCard } from "@/components/CollegeCard";
import { PageHero, SubHead } from "@/components/PageHero";
import { districtPhoto } from "@/data/district-photos";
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
  const photo = districtPhoto(ds);

  return (
    <>
      <PageHero
        eyebrow={`${d} district`}
        title={`Private Colleges in ${d}`}
        sub={
          colleges.length
            ? `${colleges.length} verified private institution${colleges.length === 1 ? "" : "s"} in ${d} district — courses, fees, hostels and campus details researched from official sources.`
            : "Research in progress — we publish an institution only once it is verified from official sources."
        }
        crumbs={[{ label: "Colleges", href: "/colleges" }]}
        image={photo}
      />

      <div className="mx-auto max-w-7xl px-5 py-12">
        {colleges.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {colleges.map((c) => (
              <CollegeCard key={c.slug} college={c} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl3 border border-dashed border-line bg-white p-10 text-center shadow-soft">
            <p className="font-heading text-lg font-bold text-navy">Research in progress for {d}</p>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
              We haven&apos;t yet verified any privately owned higher-education institution in {d} district —
              much of higher education in the hill districts is government-run, which is outside
              CampusRaahi&apos;s private-only scope. We list only verified institutions, never invented ones.
              If you know a recognised private college here, tell us and we&apos;ll verify it.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={waLink(`Hi! I'd like to suggest a private college in ${d} district for CampusRaahi.in: `)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-wa px-6 py-2.5 text-sm font-bold text-white transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" /> Suggest a college
              </a>
              <Link
                href="/colleges"
                className="rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition hover:bg-navy-dark"
              >
                Browse all districts
              </Link>
            </div>
          </div>
        )}

        <div className="mt-14">
          <SubHead>Other districts</SubHead>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {others.map((x) => (
            <Link
              key={x}
              href={`/districts/${districtSlug(x)}`}
              className="rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold text-navy shadow-soft transition hover:border-aqua hover:text-aqua-dark"
            >
              {x}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
