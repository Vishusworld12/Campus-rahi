import type { Metadata } from "next";
import Link from "next/link";
import { SupportCard } from "@/components/SupportCard";
import { Faq } from "@/components/Faq";
import { FAQS } from "@/data/faqs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About CampusRaahi",
  description:
    "CampusRaahi is an independent, student-first education discovery platform for Uttarakhand — verified information, honest labels, optional WhatsApp guidance.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link> / About
      </nav>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy">About {SITE.name}</h1>
      <p className="mt-4 text-sm leading-relaxed text-ink/85">
        <b>{SITE.name}</b> (<i>raahi</i> — traveller) is your complete guide to higher education in
        Uttarakhand. We help students and parents discover, research, shortlist and compare
        recognised colleges and universities — with information researched from official websites,
        official social media, NIRF and regulatory records, and labelled honestly where it isn&apos;t
        verified yet.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["Student-first", "Explore everything — fees, placements, hostels, comparisons — without registration, pop-ups or forced forms."],
          ["Verified & attributed", "Every figure carries its source. University-stated claims are labelled; missing data is admitted, not invented."],
          ["Transparent promotion", "Featured institutions (currently Shivalik University) are always labelled 'Promoted' and never affect factual content."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-line bg-white p-5">
            <p className="font-heading text-sm font-bold text-navy">{t}</p>
            <p className="mt-1.5 text-sm text-muted">{d}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-heading text-xl font-extrabold text-navy">Admission support</h2>
      <p className="mt-2 text-sm text-muted">
        If you want personal help, {SITE.consultant.name} offers free, text-only guidance on
        WhatsApp — shortlisting, eligibility, documents and applications. This is an optional
        service; the platform is fully usable without it, and students are never charged.
      </p>
      <div className="mt-4 max-w-sm"><SupportCard /></div>

      <h2 className="mt-12 font-heading text-xl font-extrabold text-navy">Questions students ask us</h2>
      <div className="mt-4"><Faq items={FAQS} /></div>
    </div>
  );
}
