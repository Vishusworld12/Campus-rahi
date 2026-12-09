import type { Metadata } from "next";
import { Suspense } from "react";
import { CollegeDirectory } from "./directory";

export const metadata: Metadata = {
  title: "All Colleges & Universities in Uttarakhand",
  description:
    "Filterable directory of recognised Uttarakhand colleges and universities — by district, course, type and fees. Researched from official sources.",
  alternates: { canonical: "/colleges" },
};

export default function CollegesPage() {
  return (
    <Suspense>
      <CollegeDirectory />
    </Suspense>
  );
}
