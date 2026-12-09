import type { Metadata } from "next";
import { ShortlistClient } from "./shortlist-client";

export const metadata: Metadata = {
  title: "My Shortlist",
  description: "Your saved Uttarakhand colleges — stored only on your device, no registration needed.",
  alternates: { canonical: "/shortlist" },
  robots: { index: false },
};

export default function ShortlistPage() {
  return <ShortlistClient />;
}
