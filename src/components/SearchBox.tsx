"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Clock, TrendingUp, GraduationCap, Building2 } from "lucide-react";
import { COLLEGES } from "@/data/colleges";
import { COURSES } from "@/data/courses";

interface Item {
  type: "college" | "course" | "district";
  label: string;
  sub: string;
  href: string;
}

const INDEX: Item[] = [
  ...COLLEGES.map((c) => ({
    type: "college" as const,
    label: c.shortName,
    sub: `${c.city} • ${c.type}`,
    href: `/colleges/${c.slug}`,
  })),
  ...COURSES.map((c) => ({
    type: "course" as const,
    label: c.name,
    sub: c.branches.slice(0, 3).join(", "),
    href: `/courses/${c.slug}`,
  })),
  ...["Dehradun", "Haridwar", "Nainital", "Udham Singh Nagar", "Almora"].map((d) => ({
    type: "district" as const,
    label: `Private colleges in ${d}`,
    sub: "District",
    href: `/districts/${d.toLowerCase().replace(/\s+/g, "-")}`,
  })),
];

// Curated popular topics — not fabricated usage statistics.
const POPULAR = ["B.Tech CSE", "Shivalik University", "MBA", "B.Pharm", "Nursing", "BCA"];

const LS_RECENT = "cr_recent_searches_v1";

export function SearchBox({
  large = false,
  autoFocus = false,
  onNavigate,
}: {
  large?: boolean;
  autoFocus?: boolean;
  onNavigate?: () => void;
}) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  const router = useRouter();
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // One-time hydration from localStorage (not available during SSR).
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecent(JSON.parse(localStorage.getItem(LS_RECENT) ?? "[]"));
    } catch {}
  }, []);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    return INDEX.filter(
      (i) => i.label.toLowerCase().includes(needle) || i.sub.toLowerCase().includes(needle)
    ).slice(0, 8);
  }, [q]);

  const go = (item: Item) => {
    const next = [item.label, ...recent.filter((r) => r !== item.label)].slice(0, 5);
    setRecent(next);
    try {
      localStorage.setItem(LS_RECENT, JSON.stringify(next));
    } catch {}
    setOpen(false);
    setQ("");
    onNavigate?.();
    router.push(item.href);
  };

  const submitFree = () => {
    if (!q.trim()) return;
    if (results[active]) return go(results[active]);
    onNavigate?.();
    router.push(`/colleges?q=${encodeURIComponent(q.trim())}`);
  };

  const icon = (t: Item["type"]) =>
    t === "college" ? <Building2 className="h-4 w-4 text-navy" /> : t === "course" ? <GraduationCap className="h-4 w-4 text-navy" /> : <Search className="h-4 w-4 text-navy" />;

  return (
    <div ref={boxRef} className="relative w-full">
      <div
        className={`flex items-center gap-3 rounded-2xl border border-line bg-white shadow-soft transition focus-within:border-navy/40 focus-within:shadow-card ${large ? "px-5 py-4" : "px-4 py-3"}`}
      >
        <Search className={`shrink-0 text-muted ${large ? "h-5 w-5" : "h-4 w-4"}`} />
        <input
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            if (e.key === "Enter") submitFree();
          }}
          placeholder="Search colleges, courses, districts…"
          aria-label="Search colleges, courses and districts"
          className={`w-full bg-transparent outline-none placeholder:text-muted ${large ? "text-base" : "text-sm"}`}
        />
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
          {q.trim() ? (
            results.length ? (
              <ul role="listbox">
                {results.map((r, i) => (
                  <li key={r.href + r.label}>
                    <button
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(r)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm ${i === active ? "bg-lime-light" : ""}`}
                    >
                      {icon(r.type)}
                      <span className="flex-1">
                        <span className="block font-semibold text-ink">{r.label}</span>
                        <span className="block text-xs text-muted">{r.sub}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-4 py-6 text-center text-sm text-muted">
                No matches for “{q}”. Try a college name, course or district — or{" "}
                <button onClick={submitFree} className="font-semibold text-navy underline">
                  browse all colleges
                </button>
                .
              </div>
            )
          ) : (
            <div className="p-4">
              {recent.length > 0 && (
                <>
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted">
                    <Clock className="h-3.5 w-3.5" /> Recent searches
                  </p>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {recent.map((r) => (
                      <button key={r} onClick={() => { setQ(r); setOpen(true); }} className="rounded-full border border-line px-3 py-1 text-xs text-ink hover:bg-bg">
                        {r}
                      </button>
                    ))}
                  </div>
                </>
              )}
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted">
                <TrendingUp className="h-3.5 w-3.5" /> Popular topics
              </p>
              <div className="flex flex-wrap gap-2">
                {POPULAR.map((p) => (
                  <button key={p} onClick={() => { setQ(p); setOpen(true); }} className="rounded-full bg-lime-light px-3 py-1 text-xs font-semibold text-navy hover:bg-lime/40">
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
