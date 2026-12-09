import type { Metadata } from "next";
import { CompareClient } from "./compare-client";

export const metadata: Metadata = {
  title: "Compare Colleges Side by Side",
  description: "Compare up to 4 Uttarakhand colleges — courses, fees, accreditation, hostels and verified placement outcomes. No registration needed.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return <CompareClient />;
}
