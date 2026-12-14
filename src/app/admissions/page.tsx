import type { Metadata } from "next";
import { CalendarDays, FileCheck2, Lock } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SupportCard } from "@/components/SupportCard";
import { PageHero, SubHead } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Admission Process Guide — Uttarakhand Colleges",
  description:
    "Entrance exams, documents, timelines and an honest step-by-step admission guide for Uttarakhand colleges, with optional WhatsApp guidance.",
  alternates: { canonical: "/admissions" },
};

const EXAMS = [
  ["JEE Main", "Many private universities (UPES, Graphic Era, DIT and others) accept JEE Main scores alongside their own counselling — a good score can also unlock merit scholarships."],
  ["NEET-UG / NEET-PG", "MBBS, BDS and most medical programmes at private medical colleges — e.g. SRHU's MBBS (NEET-UG) and MD/MS (NEET-PG)."],
  ["University entrance tests", "Several private universities run their own tests — e.g. UPEAT/ULSAT (UPES), Q-CARE (Quantum), UURET for PhD at Uttaranchal University."],
  ["CLAT / LSAT / law tests", "Five-year integrated law programmes at UPES, Uttaranchal University (Law College Dehradun), IMS Unison and others."],
  ["Management tests (CAT/MAT/CMAT/XAT)", "MBA admissions at most private universities prefer a national test score, with interview rounds; some also admit on graduation merit."],
  ["Direct / institute counselling", "Many private universities (incl. Shivalik University) admit on 10+2 merit through their own application portals — no entrance exam required."],
] as const;

const DOCS = [
  "10th & 12th marksheets and certificates",
  "Transfer certificate (TC) and migration certificate",
  "Domicile certificate (for state quota / TFW)",
  "Category certificate (SC/ST/OBC/EWS) if applicable",
  "Income certificate (for scholarships / fee waiver)",
  "Aadhaar card and passport-size photographs",
  "Entrance scorecard (JEE/NEET/CLAT/university test) where applicable",
  "Gap-year affidavit (if applicable) and anti-ragging affidavits",
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Step-by-step guide"
        title="Admission Process Guide 2026-27"
        sub="Everything here is free to read — no forms, no sign-ups, nothing hidden. The enquiry form at the bottom is strictly optional, for students who want personalised help."
      >
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs text-white/60">
          <span className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-lime" /> No registration required</span>
          <span className="flex items-center gap-1.5"><FileCheck2 className="h-4 w-4 text-lime" /> Document checklist included</span>
          <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-lime" /> Month-by-month timeline</span>
        </div>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 py-12">
      <SubHead>Which entrance route applies to you?</SubHead>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {EXAMS.map(([name, desc]) => (
          <div key={name} className="rounded-xl2 border border-line bg-white p-5 shadow-soft transition hover:border-aqua/40 hover:shadow-card">
            <p className="font-heading text-sm font-bold text-navy">{name}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <SubHead>Documents checklist</SubHead>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {DOCS.map((d) => (
              <li key={d} className="flex items-start gap-2 rounded-xl2 border border-line bg-white p-3 text-sm text-ink/85 transition hover:border-aqua/40">
                <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-aqua-dark" aria-hidden="true" /> {d}
              </li>
            ))}
          </ul>

          <div className="mt-10"><SubHead>A realistic timeline</SubHead></div>
          <ol className="mt-4 space-y-3 text-sm">
            {[
              ["Dec – Feb", "Shortlist colleges, register for entrance exams, check last year's cutoffs."],
              ["Mar – May", "Board + entrance exams; gather documents; apply to direct-admission universities early for scholarship benefit."],
              ["Jun – Jul", "Results, counselling rounds, seat allotment, fee payment and document verification."],
              ["Aug – Sep", "Hostel allotment, induction programmes, classes begin. Late/spot rounds for vacant seats."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 rounded-xl2 border border-line bg-white p-4 shadow-soft">
                <span className="w-20 shrink-0 rounded-full bg-aqua-light px-2 py-1 text-center font-heading text-[0.68rem] font-extrabold text-aqua-dark">{t}</span>
                <span className="leading-relaxed text-ink/85">{d}</span>
              </li>
            ))}
          </ol>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start" id="support">
          <SupportCard context="admissions in Uttarakhand" />
        </aside>
      </div>

        <div className="mt-14" id="enquiry">
          <EnquiryForm />
        </div>
      </div>
    </>
  );
}
