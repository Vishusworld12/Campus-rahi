"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { Programme, ProgrammeLevel } from "@/data/types";

const LEVELS: { id: ProgrammeLevel | "all"; label: string }[] = [
  { id: "all", label: "All Courses" },
  { id: "UG", label: "UG" },
  { id: "PG", label: "PG" },
  { id: "Diploma", label: "Diploma" },
  { id: "Integrated", label: "Integrated" },
  { id: "PhD", label: "PhD" },
  { id: "Certificate", label: "Other Programmes" },
];

export function CourseExplorer({
  college,
  programmes,
}: {
  college: { slug: string; shortName: string };
  programmes: Programme[];
}) {
  const [level, setLevel] = useState<ProgrammeLevel | "all">("all");
  const [q, setQ] = useState("");
  const [school, setSchool] = useState("");
  const [open, setOpen] = useState<string | null>(programmes[0]?.slug ?? null);

  const schools = useMemo(
    () => [...new Set(programmes.map((p) => p.school).filter((s): s is string => Boolean(s)))],
    [programmes]
  );
  const presentLevels = useMemo(() => new Set(programmes.map((p) => p.level)), [programmes]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return programmes.filter((p) => {
      const hay = `${p.name} ${p.school ?? ""} ${p.branches.map((b) => b.name).join(" ")}`.toLowerCase();
      return (
        (level === "all" || p.level === level) &&
        (!school || p.school === school) &&
        (!needle || hay.includes(needle))
      );
    });
  }, [programmes, level, school, q]);

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      {/* Search within this college */}
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-sm focus-within:border-navy/40">
        <Search className="h-4 w-4 shrink-0 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search courses and specialisations at ${college.shortName}…`}
          aria-label={`Search courses at ${college.shortName}`}
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </div>

      {/* Level tabs — only levels this institution offers */}
      <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto" role="tablist" aria-label="Programme level">
        {LEVELS.filter((l) => l.id === "all" || presentLevels.has(l.id as ProgrammeLevel)).map((l) => (
          <button
            key={l.id}
            role="tab"
            aria-selected={level === l.id}
            onClick={() => setLevel(l.id)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${level === l.id ? "bg-navy text-white" : "border border-line bg-white text-muted hover:text-navy"}`}
          >
            {l.label}
          </button>
        ))}
        {schools.length > 1 && (
          <select
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            aria-label="Filter by school"
            className="ml-auto rounded-full border border-line bg-white px-3 py-2 text-xs font-semibold"
          >
            <option value="">All schools</option>
            {schools.map((s) => <option key={s}>{s}</option>)}
          </select>
        )}
      </div>

      <p className="mt-4 text-sm text-muted">
        <b className="text-navy">{results.length}</b> programme{results.length === 1 ? "" : "s"}
        {q ? ` matching “${q}”` : ""}
      </p>

      {/* Expandable programme cards */}
      <div className="mt-4 space-y-3">
        {results.map((p) => {
          const expanded = open === p.slug;
          return (
            <div key={p.slug} className="overflow-hidden rounded-2xl border border-line bg-white">
              <button
                onClick={() => setOpen(expanded ? null : p.slug)}
                aria-expanded={expanded}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              >
                <span>
                  <span className="font-heading text-base font-bold text-navy">{p.name}</span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {p.level} · {p.duration ?? "duration not published"}{p.school ? ` · ${p.school}` : ""}
                    {p.annualFee ? ` · ${p.annualFee}/yr ${p.feeSource === "official" ? "(official)" : "(approx.)"}` : ""}
                  </span>
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-muted transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
              {expanded && (
                <div className="border-t border-line px-5 py-4">
                  {p.branches.length > 0 ? (
                    <>
                      <p className="text-xs font-bold uppercase tracking-wide text-muted">
                        Branches &amp; specialisations offered here
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {p.branches.map((b) => (
                          <Link
                            key={b.slug}
                            href={`/colleges/${college.slug}/courses/${p.slug}/${b.slug}`}
                            className="rounded-full bg-lime-light px-3.5 py-1.5 text-xs font-semibold text-navy transition hover:bg-lime/50"
                          >
                            {b.name} →
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-muted">
                      No separate branches listed on the official site for this programme.
                    </p>
                  )}
                  {p.eligibility && <p className="mt-3 text-xs text-ink/75"><b>Eligibility:</b> {p.eligibility}</p>}
                  <Link
                    href={`/colleges/${college.slug}/courses/${p.slug}`}
                    className="mt-4 inline-block rounded-full bg-navy px-5 py-2 text-xs font-bold text-white transition hover:bg-navy-dark"
                  >
                    Full programme details — fees, eligibility, careers →
                  </Link>
                </div>
              )}
            </div>
          );
        })}
        {results.length === 0 && (
          <div className="rounded-2xl border border-dashed border-line bg-white p-8 text-center text-sm text-muted">
            No programme matches — try a different term or switch tabs.{" "}
            <button onClick={() => { setQ(""); setLevel("all"); setSchool(""); }} className="font-semibold text-navy underline">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
