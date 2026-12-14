import type { Metadata } from "next";
import { Compass, Lock, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FinderClient } from "./finder-client";

export const metadata: Metadata = {
  title: "Smart College Finder",
  description:
    "Answer a few quick questions — qualification, marks, course, budget, hostel — and get matching Uttarakhand colleges with reasons. No contact details needed.",
  alternates: { canonical: "/college-finder" },
};

export default function FinderPage() {
  return (
    <>
      <PageHero
        eyebrow="Smart College Finder"
        title="Find colleges that actually fit you"
        sub="Get matching institutions with the reasons they fit — based only on verified data. No name, phone number or registration needed, and results are never sponsored: featured institutions appear only when they genuinely match your filters."
      >
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs text-white/60">
          <span className="flex items-center gap-1.5"><Compass className="h-4 w-4 text-lime" /> 7 quick questions</span>
          <span className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-lime" /> Nothing stored, nothing sent</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-lime" /> Unsponsored matching</span>
        </div>
      </PageHero>
      <FinderClient />
    </>
  );
}
