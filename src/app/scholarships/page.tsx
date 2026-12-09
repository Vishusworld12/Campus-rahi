import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { COLLEGES } from "@/data/colleges";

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
    <div className="mx-auto max-w-7xl px-5 py-10">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link> / Scholarships
      </nav>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy">Scholarships &amp; Affordable Education</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Quality education in Uttarakhand doesn&apos;t have to be expensive. Start with official
        government portals — they&apos;re free to apply and scam-proof when accessed directly.
      </p>

      <h2 className="mt-10 font-heading text-xl font-extrabold text-navy">Official government scholarship portals</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {GOV.map((g) => (
          <a key={g.name} href={g.url} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-navy/40 hover:shadow-md">
            <p className="flex items-center gap-1.5 font-heading text-sm font-bold text-navy group-hover:underline">
              {g.name} <ExternalLink className="h-3.5 w-3.5" />
            </p>
            <p className="mt-1.5 text-sm text-muted">{g.note}</p>
          </a>
        ))}
      </div>

      <h2 className="mt-12 font-heading text-xl font-extrabold text-navy">Institutional scholarships (verified from official sources)</h2>
      <div className="mt-4 space-y-4">
        {withScholarships.map((c) => (
          <div key={c.slug} className="rounded-2xl border border-line bg-white p-5">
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

      <h2 className="mt-12 font-heading text-xl font-extrabold text-navy">Ways to reduce private-college fees</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { t: "Merit scholarships at admission", d: "Most private universities tier scholarships on 12th-board or entrance percentage — apply early, before seats and scholarship quotas fill." },
          { t: "Uttarakhand-domicile fee slabs", d: "Several private universities publish a lower fee for Uttarakhand-domicile students. Carry your domicile certificate." },
          { t: "TFW seats in AICTE courses", d: "Up to 5% supernumerary tuition-fee-waiver seats in AICTE-approved programmes, income-based — ask the admission office whether your course has them." },
        ].map((x) => (
          <div key={x.t} className="rounded-2xl border border-line bg-white p-4">
            <p className="font-heading text-sm font-bold text-navy">{x.t}</p>
            <p className="mt-1 text-xs text-muted">{x.d}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 rounded-2xl bg-lime-light/60 p-4 text-xs text-ink/75">
        ⚠️ Never pay an &quot;agent&quot; to get a scholarship — official scholarships are free to apply.
        CampusRaahi never charges students for guidance.
      </p>
    </div>
  );
}
