import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SupportCard } from "@/components/SupportCard";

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
    <div className="mx-auto max-w-7xl px-5 py-10">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link> / Admissions
      </nav>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy">Admission Process Guide 2026-27</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Everything here is free to read — no forms, no sign-ups. The enquiry form at the bottom is
        strictly optional, for students who want personalised help.
      </p>

      <h2 className="mt-10 font-heading text-xl font-extrabold text-navy">Which entrance route applies to you?</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {EXAMS.map(([name, desc]) => (
          <div key={name} className="rounded-2xl border border-line bg-white p-5">
            <p className="font-heading text-sm font-bold text-navy">{name}</p>
            <p className="mt-1.5 text-sm text-muted">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <h2 className="font-heading text-xl font-extrabold text-navy">Documents checklist</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {DOCS.map((d) => (
              <li key={d} className="rounded-xl border border-line bg-white p-3 text-sm text-ink/85">📄 {d}</li>
            ))}
          </ul>

          <h2 className="mt-10 font-heading text-xl font-extrabold text-navy">A realistic timeline</h2>
          <ol className="mt-4 space-y-3 text-sm">
            {[
              ["Dec – Feb", "Shortlist colleges, register for entrance exams, check last year's cutoffs."],
              ["Mar – May", "Board + entrance exams; gather documents; apply to direct-admission universities early for scholarship benefit."],
              ["Jun – Jul", "Results, counselling rounds, seat allotment, fee payment and document verification."],
              ["Aug – Sep", "Hostel allotment, induction programmes, classes begin. Late/spot rounds for vacant seats."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
                <span className="w-20 shrink-0 font-heading text-xs font-extrabold text-navy">{t}</span>
                <span className="text-ink/85">{d}</span>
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
  );
}
