"use client";

import { Bookmark, GitCompareArrows } from "lucide-react";
import { useStore } from "@/lib/store";

export function CollegeActions({ slug }: { slug: string }) {
  const { inShortlist, toggleShortlist, inCompare, toggleCompare } = useStore();
  const saved = inShortlist(slug);
  const comparing = inCompare(slug);
  return (
    <div className="flex gap-2">
      <button
        onClick={() => toggleShortlist(slug)}
        aria-pressed={saved}
        className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${saved ? "border-lime bg-lime-light text-navy" : "border-white/30 text-white hover:bg-white/10"}`}
      >
        <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-navy" : ""}`} /> {saved ? "Shortlisted" : "Shortlist"}
      </button>
      <button
        onClick={() => toggleCompare(slug)}
        aria-pressed={comparing}
        className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition ${comparing ? "border-lime bg-lime text-navy" : "border-white/30 text-white hover:bg-white/10"}`}
      >
        <GitCompareArrows className="h-3.5 w-3.5" /> {comparing ? "In comparison" : "Compare"}
      </button>
    </div>
  );
}
