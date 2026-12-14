import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, BadgeIndianRupee, ShieldCheck, TriangleAlert } from "lucide-react";
import { COLLEGES } from "@/data/colleges";
import { PageHero, SubHead } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Scholarships & Affordable Education in Uttarakhand",
  description:
    "Government scholarship portals and verified institutional scholarships at Uttarakhand's private colleges and universities.",
  alternates: { canonical: "/scholarships" },
};

const GOV = [
  { name: "National Scholarship Portal (NSP)", url: "https://scholarships.gov.in", note: "Central schemes — post-matric, merit-cum-means, minority and disability scholarships." },
  { name: "Uttarakhand Scholarship (Samaj Kalyan)", url: "https://escholarship.uk.gov.in", note: "State post-matric scholarships for SC/ST/OBC/EWS students domiciled in Uttarakhand." },
  { name: "AICTE Pragati & Saksham", url: "https://www.aicte-india.org/schemes/students-development-schemes", note: "For girl students (Pragati) and differently-abled students (Saksham) in AICTE-approved courses." },
  { name: "Tuition Fee Waiver (TFW) scheme", url: "https://www.aicte-india.org", note: "Up to 5% supernumerary seats with tuition waived in AICTE-approved institutes — income-based; Shivalik University lists Uttarakhand-income-certificate TFW in its admission documents." },
];

export default function ScholarshipsPage() {
  const withScholarships = COLLEGES.filter((c) => c.scholarships?.length);

  return (
    <>
      <PageHero
        eyebrow="Fees & funding"
        title="Scholarships & Affordable Education"
        sub="Quality education in Uttarakhand doesn&apos;t have to be expensive. Start with the official government portals — they&apos;re free to apply through and scam-proof when accessed directly."
      >
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs text-white/60">
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-lime" /> Official portals only</span>
          <span className="flex items-center gap-1.5"><BadgeIndianRupee className="h-4 w-4 text-lime" /> {withScholarships.length} institutions with verified schemes</span>
        </div>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 py-12">
      <SubHead>Official government scholarship portals</SubHead>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {GOV.map((g) => (
          <a key={g.name} href={g.url} target="_blank" rel="noopener noreferrer" className="group rounded-xl2 border border-line bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:border-aqua/40 hover:shadow-lift">
            <p className="flex items-center gap-1.5 font-heading text-sm font-bold text-navy group-hover:underline">
              {g.name} <ExternalLink className="h-3.5 w-3.5" />
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{g.note}</p>
          </a>
        ))}
      </div>

      <div className="mt-14"><SubHead>Institutional scholarships (verified from official sources)</SubHead></div>
      <div className="mt-4 space-y-4">
        {withScholarships.map((c) => (
          <div key={c.slug} className="rounded-xl2 border border-line bg-white p-5 shadow-soft transition hover:border-aqua/40">
            <Link href={`/colleges/${c.slug}`} className="font-heading text-sm font-bold text-navy hover:underline">
              {c.shortName}
              {c.featured && <span className="ml-2 rounded-full bg-lime px-2 py-0.5 text-[0.55rem] font-extrabold uppercase text-navy">Promoted</span>}
            </Link>
            <div className="mt-2 flex flex-wrap gap-2">
              {c.scholarships!.map((s) => (
                <span key={s} className="rounded-full bg-lime-light px-3 py-1.5 text-xs font-semibold text-navy">{s}</span>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">Confirm current terms and eligibility with the admission office before applying.</p>
          </div>
        ))}
      </div>

      <div className="mt-14"><SubHead>Ways to reduce private-college fees</SubHead></div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { t: "Merit scholarships at admission", d: "Most private universities tier scholarships on 12th-board or entrance percentage — apply early, before seats and scholarship quotas fill." },
          { t: "Uttarakhand-domicile fee slabs", d: "Several private universities publish a lower fee for Uttarakhand-domicile students. Carry your domicile certificate." },
          { t: "TFW seats in AICTE courses", d: "Up to 5% supernumerary tuition-fee-waiver seats in AICTE-approved programmes, income-based — ask the admission office whether your course has them." },
        ].map((x) => (
          <div key={x.t} className="rounded-xl2 border border-line bg-white p-5 shadow-soft">
            <p className="font-heading text-sm font-bold text-navy">{x.t}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{x.d}</p>
          </div>
        ))}
      </div>

        <p className="mt-12 flex items-start gap-2.5 rounded-xl2 border border-lime/40 bg-lime-light/60 p-4 text-xs leading-relaxed text-ink/75">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
          <span>
            Never pay an &quot;agent&quot; to get a scholarship — official scholarships are free to apply for.
            CampusRaahi never charges students for guidance.
          </span>
        </p>
      </div>
    </>
  );
}
