import type { Metadata } from "next";
import { Users, ShieldCheck, Tag } from "lucide-react";
import { SupportCard } from "@/components/SupportCard";
import { Faq } from "@/components/Faq";
import { PageHero, SubHead } from "@/components/PageHero";
import { FAQS } from "@/data/faqs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About CampusRaahi",
  description:
    "CampusRaahi is an independent, student-first education discovery platform for Uttarakhand — verified information, honest labels, optional WhatsApp guidance.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    icon: Users,
    title: "Student-first",
    body: "Explore everything — fees, placements, hostels, comparisons — without registration, pop-ups or forced forms.",
  },
  {
    icon: ShieldCheck,
    title: "Verified & attributed",
    body: "Every figure carries its source. University-stated claims are labelled; missing data is admitted, not invented.",
  },
  {
    icon: Tag,
    title: "Transparent promotion",
    body: "Featured institutions (currently Shivalik University) are always labelled \u201cPromoted\u201d and never affect factual content.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Who we are" title={"About " + SITE.name} sub={SITE.tagline} />

      <div className="mx-auto max-w-4xl px-5 py-12">
        <p className="text-sm leading-relaxed text-ink/85">
          <b>{SITE.name}</b> (<i>raahi</i> — traveller) is your complete guide to higher education in
          Uttarakhand. We help students and parents discover, research, shortlist and compare
          recognised private colleges and universities — with information researched from official
          websites, official social media, NIRF and regulatory records, and labelled honestly where it
          isn&apos;t verified yet.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-xl2 border border-line bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-aqua/40 hover:shadow-card"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl2 bg-aqua-light" aria-hidden="true">
                <Icon className="h-5 w-5 text-aqua-dark" />
              </span>
              <p className="mt-3 font-heading text-sm font-bold text-navy">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <SubHead>Admission support</SubHead>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          If you want personal help, {SITE.consultant.name} offers free, text-only guidance on
          WhatsApp — shortlisting, eligibility, documents and applications. This is an optional
          service; the platform is fully usable without it, and students are never charged.
        </p>
        <div className="mt-4 max-w-sm">
          <SupportCard />
        </div>

        <div className="mt-14">
          <SubHead>Questions students ask us</SubHead>
        </div>
        <div className="mt-4">
          <Faq items={FAQS} />
        </div>
      </div>
    </>
  );
}
