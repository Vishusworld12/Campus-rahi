import type { Metadata } from "next";
import { Suspense } from "react";
import { Building2, MapPin, ShieldCheck } from "lucide-react";
import { COLLEGES, coverage } from "@/data/colleges";
import { PageHero } from "@/components/PageHero";
import { CollegeDirectory } from "./directory";

export const metadata: Metadata = {
  title: "All Private Colleges & Universities in Uttarakhand",
  description:
    "Filterable directory of verified private Uttarakhand colleges and universities — by district, course, type and fees. Researched from official sources.",
  alternates: { canonical: "/colleges" },
};

export default function CollegesPage() {
  const verifiedDistricts = coverage().filter((d) => d.verified).length;

  return (
    <>
      <PageHero
        eyebrow="Directory"
        title="Private Colleges & Universities in Uttarakhand"
        sub="CampusRaahi lists verified private institutions only — government and central institutions are out of scope. Researched from official websites and official social media: verified facts, attributed figures, honest gaps."
      >
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs text-white/60">
          <span className="flex items-center gap-1.5">
            <Building2 className="h-4 w-4 text-lime" /> {COLLEGES.length} verified institutions
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-lime" /> {verifiedDistricts} districts covered
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-lime" /> No login, no forms
          </span>
        </div>
      </PageHero>

      <Suspense>
        <CollegeDirectory />
      </Suspense>
    </>
  );
}
