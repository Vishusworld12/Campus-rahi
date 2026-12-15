"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { LayoutGrid, List, SlidersHorizontal, X, GitCompareArrows } from "lucide-react";
import { COLLEGES, DISTRICTS, coverage } from "@/data/colleges";
import { COURSES } from "@/data/courses";
import { CollegeCard } from "@/components/CollegeCard";
import { SearchBox } from "@/components/SearchBox";
import { useStore } from "@/lib/store";
import type { College } from "@/data/types";

const TYPES = ["Private University", "Deemed University", "Private College"] as const;
const SORTS = [
  { id: "featured", label: "Featured first" },
  { id: "name", label: "Name A–Z" },
  { id: "established", label: "Oldest first" },
] as const;

/**
 * The directory's filters arrive in the URL (?district=…, ?kind=university).
 *
 * They are read through useSyncExternalStore rather than useSearchParams
 * because useSearchParams reads during render, which makes Next skip
 * prerendering this subtree in a static export. That left /colleges shipping
 * nothing but its heading — no institutions, no photos, no links — until
 * JavaScript had downloaded and run. Search engines saw an empty directory,
 * and so did anyone on a slow connection.
 *
 * The server snapshot is an empty query, so the server and the first client
 * render both produce the full unfiltered list; any URL filter applies once
 * React takes over.
 */
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function useUrlFilters() {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  return useMemo(() => new URLSearchParams(search), [search]);
}

export function CollegeDirectory() {
  const urlFilters = useUrlFilters();
  // null means "not touched yet", so the URL still decides.
  const [qEdit, setQ] = useState<string | null>(null);
  const [districtEdit, setDistrict] = useState<string | null>(null);
  const [typeEdit, setType] = useState<string | null>(null);
  const [streamEdit, setStream] = useState<string | null>(null);

  const q = qEdit ?? urlFilters.get("q") ?? "";
  const district = districtEdit ?? urlFilters.get("district") ?? "";
  const type = typeEdit ?? urlFilters.get("type") ?? "";
  const stream = streamEdit ?? urlFilters.get("stream") ?? "";
  const kind = urlFilters.get("kind");
  const [hostel, setHostel] = useState(false);
  const [sort, setSort] = useState<string>("featured");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [drawer, setDrawer] = useState(false);
  const { compare, clearCompare } = useStore();


  const results = useMemo(() => {
    let list = COLLEGES.filter((c) => {
      const hay = `${c.name} ${c.shortName} ${c.city} ${c.overview}`.toLowerCase();
      return (
        (!q || hay.includes(q.toLowerCase())) &&
        (!district || c.district === district) &&
        (!type || c.type === type) &&
        (!stream || c.streams.includes(stream as College["streams"][number])) &&
        (!hostel || c.hostel.available) &&
        (!kind || c.kind === kind)
      );
    });
    if (sort === "name") list = [...list].sort((a, b) => a.shortName.localeCompare(b.shortName));
    if (sort === "established")
      list = [...list].sort((a, b) => parseInt(a.established ?? "9999") - parseInt(b.established ?? "9999"));
    if (sort === "featured") list = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [q, district, type, stream, hostel, sort, kind]);

  const pending = coverage().filter((d) => !d.verified);

  const filters = (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <select value={district} onChange={(e) => setDistrict(e.target.value)} aria-label="Filter by district" className="rounded-xl2 border border-line bg-white px-3 py-2.5 text-sm shadow-soft transition focus:border-aqua focus:outline-none focus:ring-2 focus:ring-aqua/30">
        <option value="">All districts</option>
        {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
      </select>
      <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter by institution type" className="rounded-xl2 border border-line bg-white px-3 py-2.5 text-sm shadow-soft transition focus:border-aqua focus:outline-none focus:ring-2 focus:ring-aqua/30">
        <option value="">All types</option>
        {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
      </select>
      <select value={stream} onChange={(e) => setStream(e.target.value)} aria-label="Filter by course stream" className="rounded-xl2 border border-line bg-white px-3 py-2.5 text-sm shadow-soft transition focus:border-aqua focus:outline-none focus:ring-2 focus:ring-aqua/30">
        <option value="">All courses</option>
        {COURSES.map((c) => <option key={c.slug} value={c.stream}>{c.name.split(" (")[0]}</option>)}
      </select>
      <label className="flex items-center gap-2 rounded-xl2 border border-line bg-white px-3 py-2.5 text-sm shadow-soft">
        <input type="checkbox" checked={hostel} onChange={(e) => setHostel(e.target.checked)} className="h-4 w-4 accent-aqua-dark" /> Hostel available
      </label>
      <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort results" className="rounded-xl2 border border-line bg-white px-3 py-2.5 text-sm shadow-soft transition focus:border-aqua focus:outline-none focus:ring-2 focus:ring-aqua/30">
        {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <div className="max-w-xl"><SearchBox /></div>

      <div className="mt-5 hidden lg:block">{filters}</div>
      <button onClick={() => setDrawer(true)} className="mt-4 flex items-center gap-2 rounded-xl2 border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-soft lg:hidden">
        <SlidersHorizontal className="h-4 w-4" /> Filters &amp; sorting
      </button>

      {drawer && (
        <div className="fixed inset-0 z-[70] bg-navy-dark/50 lg:hidden" onClick={(e) => e.target === e.currentTarget && setDrawer(false)}>
          <div className="absolute bottom-0 left-0 right-0 rounded-t-xl4 bg-white p-5 shadow-lift">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-heading font-bold text-navy">Filters</p>
              <button onClick={() => setDrawer(false)} aria-label="Close filters"><X className="h-5 w-5" /></button>
            </div>
            {filters}
            <button onClick={() => setDrawer(false)} className="mt-4 w-full rounded-full bg-navy py-3 text-sm font-bold text-white transition hover:bg-navy-dark">
              Show {results.length} result{results.length === 1 ? "" : "s"}
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted">
          <b className="text-navy">{results.length}</b> institution{results.length === 1 ? "" : "s"} found
          {q ? <> for “{q}” <button onClick={() => setQ("")} className="ml-1 text-xs underline">clear</button></> : null}
        </p>
        <div className="flex gap-1 rounded-xl2 border border-line bg-white p-1 shadow-soft">
          <button onClick={() => setView("grid")} aria-label="Grid view" aria-pressed={view === "grid"} className={`rounded-xl p-1.5 transition ${view === "grid" ? "bg-navy text-white" : "text-muted hover:text-navy"}`}>
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button onClick={() => setView("list")} aria-label="List view" aria-pressed={view === "list"} className={`rounded-xl p-1.5 transition ${view === "list" ? "bg-navy text-white" : "text-muted hover:text-navy"}`}>
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {results.length ? (
        <div className={`mt-6 grid gap-5 ${view === "grid" ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 lg:max-w-3xl"}`}>
          {results.map((c) => <CollegeCard key={c.slug} college={c} />)}
        </div>
      ) : (
        <div className="mt-10 rounded-xl3 border border-dashed border-line bg-white p-10 text-center shadow-soft">
          <p className="font-heading text-lg font-bold text-navy">No colleges match these filters yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            {district && pending.some((p) => p.district === district)
              ? `Our research for ${district} district is still in progress — we list only verified institutions, never invented ones. Check back soon or ask us on WhatsApp.`
              : "Try removing a filter, or search with a different course or district."}
          </p>
          <button onClick={() => { setQ(""); setDistrict(""); setType(""); setStream(""); setHostel(false); }} className="mt-5 rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition hover:bg-navy-dark">
            Clear all filters
          </button>
        </div>
      )}

      {/* Honest coverage report */}
      <div className="mt-12 rounded-xl2 border border-lime/40 bg-lime-light/60 p-5 text-sm leading-relaxed text-ink/80">
        <p className="font-heading font-bold text-navy">Coverage report</p>
        <p className="mt-1">
          <b>{COLLEGES.length} private institutions verified</b> across {coverage().filter((d) => d.verified).length} districts
          (research base: official websites, official social media, NIRF, Dec 2026).{" "}
          <b>Pending research:</b> {pending.map((p) => p.district).join(", ")} — private institutions
          in these districts will be added as each is verified against UGC/AICTE/AISHE records.
          Ambiguous or government-owned institutions are not published. We don&apos;t list unverified colleges.
        </p>
      </div>

      {/* Compare bar */}
      {compare.length > 0 && (
        <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-line bg-white px-5 py-3 shadow-lift">
          <GitCompareArrows className="h-4 w-4 text-navy" />
          <span className="text-sm font-semibold text-navy">{compare.length} selected</span>
          <Link href="/compare" className="rounded-full bg-navy px-4 py-1.5 text-xs font-bold text-white transition hover:bg-navy-dark">Compare now</Link>
          <button onClick={clearCompare} className="text-xs text-muted underline">Clear</button>
        </div>
      )}
    </div>
  );
}
