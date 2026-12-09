import type { Metadata } from "next";
import { FinderClient } from "./finder-client";

export const metadata: Metadata = {
  title: "Smart College Finder",
  description:
    "Answer a few quick questions — qualification, marks, course, budget, hostel — and get matching Uttarakhand colleges with reasons. No contact details needed.",
  alternates: { canonical: "/college-finder" },
};

export default function FinderPage() {
  return <FinderClient />;
}
