"use client";

import Link from "next/link";
import { Bookmark, GitCompareArrows, MapPin, BadgeCheck } from "lucide-react";
import type { College } from "@/data/types";
import { useStore, COMPARE_LIMIT } from "@/lib/store";
import { PhotoCard } from "./PhotoCard";

export function CollegeCard({ college }: { college: College }) {
  const { inShortlist, toggleShortlist, inCompare, toggleCompare, compare } = useStore();
  const saved = inShortlist(college.slug);
  const comparing = inCompare(college.slug);
  const compareFull = !comparing && compare.length >= COMPARE_LIMIT;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl2 border border-line bg-white shadow-soft transition hover:-translate-y-1 hover:border-aqua/40 hover:shadow-lift">
      <div className="relative">
        <PhotoCard
          title={college.shortName}
          sourceLabel={college.galleryUrl ? "official gallery" : "official website"}
          sourceUrl={college.galleryUrl ?? college.website}
          src={college.photo?.src}
          alt={college.photo?.alt}
          credit={college.photo?.credit}
          creditUrl={college.photo?.creditUrl}
        />
        {college.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-lime px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider text-navy shadow-soft">
            Featured · Promoted
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-base font-bold text-navy">
          <Link href={`/colleges/${college.slug}`} className="transition hover:text-aqua-dark">
            {college.shortName}
          </Link>
        </h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted">
          <MapPin className="h-3 w-3" /> {college.city}, {college.district} · {college.type}
        </p>
        {(college.naac || college.nirf) && (
          <p className="mt-1.5 flex items-start gap-1 text-xs font-semibold text-navy">
            <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-aqua-dark" />
            {college.nirf ?? `NAAC ${college.naac}`}
          </p>
        )}
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink/80">{college.overview}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {college.streams.slice(0, 4).map((s) => (
            <span key={s} className="rounded-full bg-bg px-2 py-0.5 text-[0.65rem] font-semibold capitalize text-muted">
              {s.replace("-", " ")}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-line pt-3">
          <Link
            href={`/colleges/${college.slug}`}
            className="flex-1 rounded-full bg-navy px-4 py-2 text-center text-xs font-bold text-white transition group-hover:shadow-soft hover:bg-navy-dark"
          >
            Explore College
          </Link>
          <button
            onClick={() => toggleShortlist(college.slug)}
            aria-pressed={saved}
            aria-label={saved ? "Remove from shortlist" : "Add to shortlist"}
            title={saved ? "Remove from shortlist" : "Add to shortlist"}
            className={`rounded-full border p-2 transition ${saved ? "border-lime bg-lime-light text-navy" : "border-line text-muted hover:border-aqua hover:text-aqua-dark"}`}
          >
            <Bookmark className={`h-4 w-4 ${saved ? "fill-navy" : ""}`} />
          </button>
          <button
            onClick={() => toggleCompare(college.slug)}
            disabled={compareFull}
            aria-pressed={comparing}
            aria-label={comparing ? "Remove from comparison" : "Add to comparison"}
            title={compareFull ? `Compare is full (max ${COMPARE_LIMIT})` : comparing ? "Remove from comparison" : "Add to comparison"}
            className={`rounded-full border p-2 transition disabled:cursor-not-allowed disabled:opacity-40 ${comparing ? "border-navy bg-navy text-white" : "border-line text-muted hover:border-aqua hover:text-aqua-dark"}`}
          >
            <GitCompareArrows className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
