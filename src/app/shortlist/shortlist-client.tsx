"use client";

import Link from "next/link";
import { getCollege } from "@/data/colleges";
import { CollegeCard } from "@/components/CollegeCard";
import { useStore } from "@/lib/store";

export function ShortlistClient() {
  const { shortlist, ready } = useStore();
  const colleges = shortlist.map(getCollege).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link> / Shortlist
      </nav>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy">My Shortlist</h1>
      <p className="mt-2 text-sm text-muted">
        Saved on this device only — no account, no tracking. Use the bookmark button on any college to add or remove.
      </p>

      {!ready ? (
        <p className="mt-10 text-sm text-muted">Loading…</p>
      ) : colleges.length ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {colleges.map((c) => <CollegeCard key={c.slug} college={c} />)}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-line bg-white p-12 text-center">
          <p className="font-heading text-lg font-bold text-navy">Your shortlist is empty</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Tap the bookmark icon on any college card to save it here for later.
          </p>
          <Link href="/colleges" className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white">
            Explore Colleges
          </Link>
        </div>
      )}
    </div>
  );
}
