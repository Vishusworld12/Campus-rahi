import type { Metadata } from "next";
import { Scale, Lock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CompareClient } from "./compare-client";

export const metadata: Metadata = {
  title: "Compare Colleges Side by Side",
  description:
    "Compare up to 4 Uttarakhand private colleges — courses, fees, accreditation, hostels and verified placement outcomes. No registration needed.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return (
    <>
      <PageHero
        eyebrow="Side-by-side"
        title="Compare Colleges"
        sub="Put verified private institutions next to each other — courses, fees, accreditation, hostels and attributed placement figures. Where a figure isn't verified we say so instead of filling the cell."
      >
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs text-white/60">
          <span className="flex items-center gap-1.5"><Scale className="h-4 w-4 text-lime" /> Up to 4 at a time</span>
          <span className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-lime" /> Saved only in your browser</span>
        </div>
      </PageHero>
      <CompareClient />
    </>
  );
}
