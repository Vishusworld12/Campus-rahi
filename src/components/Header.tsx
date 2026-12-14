"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Search, Bookmark, Compass, Scale, LayoutGrid, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { COURSE_MENU, DISTRICT_MENU } from "@/lib/site";
import { waLink } from "@/lib/wa";
import { useStore } from "@/lib/store";
import { SearchBox } from "./SearchBox";

function WaGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.06a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.07.89.9-2.99-.2-.31a8.14 8.14 0 1 1 6.8 3.72Zm4.46-6.07c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02 0 1.19.87 2.34.99 2.5.12.16 1.71 2.6 4.14 3.65.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.05.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

/** Icon-led quick links, in the style of a modern discovery portal. */
const QUICK = [
  { label: "College Finder", href: "/college-finder", Icon: Compass },
  { label: "Compare", href: "/compare", Icon: Scale },
  { label: "Admissions", href: "/admissions", Icon: LayoutGrid },
] as const;

export function Header({ districtCounts = {} }: { districtCounts?: Record<string, number> }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const { shortlist, ready } = useStore();
  const headRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (headRef.current && !headRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu(null);
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const toggle = (k: string) => setOpenMenu(openMenu === k ? null : k);

  return (
    <header ref={headRef} className="sticky top-0 z-50 px-3 pt-3">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-xl3 border border-line bg-white/95 px-4 py-2.5 shadow-card backdrop-blur"
        aria-label="Main navigation"
      >
        <Link href="/" className="shrink-0" aria-label="CampusRaahi home">
          <Logo />
        </Link>

        <span className="hidden h-8 w-px bg-line lg:block" aria-hidden="true" />

        {/* Primary nav */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          <li>
            <button
              onClick={() => toggle("courses")}
              aria-expanded={openMenu === "courses"}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${
                openMenu === "courses" ? "bg-navy text-white" : "text-ink hover:bg-aqua-light hover:text-navy"
              }`}
            >
              All Courses
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === "courses" ? "rotate-180" : ""}`} />
            </button>
          </li>
          <li>
            <Link href="/colleges" className="rounded-full px-3.5 py-2 text-sm font-bold text-ink transition hover:bg-aqua-light hover:text-navy">
              Colleges
            </Link>
          </li>
          <li>
            <Link href="/universities" className="rounded-full px-3.5 py-2 text-sm font-bold text-ink transition hover:bg-aqua-light hover:text-navy">
              Universities
            </Link>
          </li>
          <li>
            <button
              onClick={() => toggle("districts")}
              aria-expanded={openMenu === "districts"}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${
                openMenu === "districts" ? "bg-navy text-white" : "text-ink hover:bg-aqua-light hover:text-navy"
              }`}
            >
              Districts
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === "districts" ? "rotate-180" : ""}`} />
            </button>
          </li>
          <li>
            <Link href="/scholarships" className="rounded-full px-3.5 py-2 text-sm font-bold text-ink transition hover:bg-aqua-light hover:text-navy">
              Scholarships
            </Link>
          </li>
        </ul>

        {/* Right rail */}
        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-0.5 xl:flex">
            {QUICK.map(({ label, href, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 transition hover:bg-aqua-light"
              >
                <Icon className="h-4 w-4 text-aqua-dark" />
                <span className="text-[0.62rem] font-bold text-muted group-hover:text-navy">{label}</span>
              </Link>
            ))}
            <span className="mx-1 h-8 w-px bg-line" aria-hidden="true" />
          </div>

          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search colleges and courses"
            className="rounded-full bg-aqua-light p-2.5 text-aqua-dark transition hover:bg-aqua/25"
          >
            <Search className="h-4.5 w-4.5" />
          </button>
          <Link href="/shortlist" aria-label="Your shortlist" className="relative rounded-full p-2.5 text-navy transition hover:bg-bg">
            <Bookmark className="h-4.5 w-4.5" />
            {ready && shortlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-lime text-[0.6rem] font-bold text-navy">
                {shortlist.length}
              </span>
            )}
          </Link>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-lime px-4 py-2.5 text-sm font-bold text-navy transition hover:brightness-95 sm:flex"
          >
            <WaGlyph /> Chat on WhatsApp
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="rounded-full bg-lime p-2.5 text-navy sm:hidden"
          >
            <WaGlyph />
          </a>
          <button
            className="rounded-lg p-2 text-navy lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* ---- All Courses mega-menu ---- */}
      {openMenu === "courses" && (
        <div className="fade-down mx-auto mt-2 hidden max-w-7xl overflow-hidden rounded-xl3 border border-line bg-white shadow-lift lg:block">
          <div className="grid grid-cols-[1fr_280px]">
            <div className="p-5">
              <p className="mb-3 font-heading text-xs font-bold uppercase tracking-wide text-muted">Browse by discipline</p>
              <div className="grid grid-cols-4 gap-1.5">
                {COURSE_MENU.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/courses/${c.slug}`}
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition hover:bg-aqua-light"
                  >
                    <span className="text-base" aria-hidden="true">{c.emoji}</span>
                    <span className="text-sm font-semibold text-ink">{c.label}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="border-l border-line bg-bg p-5">
              <p className="mb-3 font-heading text-xs font-bold uppercase tracking-wide text-muted">Popular right now</p>
              <div className="flex flex-col gap-1.5">
                {[
                  { label: "B.Tech CSE", href: "/courses/engineering/cse" },
                  { label: "MBA", href: "/courses/management" },
                  { label: "B.Pharm", href: "/courses/pharmacy" },
                  { label: "BCA", href: "/courses/computer-applications" },
                  { label: "B.Sc Nursing", href: "/courses/nursing" },
                ].map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    onClick={() => setOpenMenu(null)}
                    className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-navy shadow-soft transition hover:text-aqua-dark"
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/courses"
                onClick={() => setOpenMenu(null)}
                className="mt-4 block rounded-full bg-navy px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-navy-dark"
              >
                View all courses →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ---- Districts menu ---- */}
      {openMenu === "districts" && (
        <div className="fade-down mx-auto mt-2 hidden max-w-7xl overflow-hidden rounded-xl3 border border-line bg-white p-5 shadow-lift lg:block">
          <p className="mb-3 font-heading text-xs font-bold uppercase tracking-wide text-muted">
            Districts with verified private institutions
          </p>
          <div className="grid grid-cols-4 gap-2">
            {DISTRICT_MENU.map((d) => (
              <Link
                key={d.slug}
                href={`/districts/${d.slug}`}
                onClick={() => setOpenMenu(null)}
                className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-3 transition hover:border-aqua hover:bg-aqua-light"
              >
                <MapPin className="h-4 w-4 shrink-0 text-aqua-dark" />
                <span>
                  <span className="block text-sm font-bold text-navy">{d.label}</span>
                  {districtCounts[d.slug] ? (
                    <span className="block text-xs text-muted">
                      {districtCounts[d.slug]} institution{districtCounts[d.slug] > 1 ? "s" : ""}
                    </span>
                  ) : null}
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">
            The remaining nine districts are still under research — we list a college only once its private status is verified.
          </p>
        </div>
      )}

      {/* ---- Mobile drawer ---- */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-xl3 border border-line bg-white p-4 shadow-lift lg:hidden">
          <div className="mb-3 grid grid-cols-3 gap-2">
            {QUICK.map(({ label, href, Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="flex flex-col items-center gap-1 rounded-xl bg-bg p-3 text-center"
              >
                <Icon className="h-4.5 w-4.5 text-aqua-dark" />
                <span className="text-[0.68rem] font-bold text-navy">{label}</span>
              </Link>
            ))}
          </div>
          {[
            { label: "All Colleges", href: "/colleges" },
            { label: "Universities", href: "/universities" },
            { label: "All Courses", href: "/courses" },
            { label: "Scholarships", href: "/scholarships" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block border-b border-line py-2.5 font-heading text-base font-bold text-navy last:border-0"
            >
              {l.label}
            </Link>
          ))}
          <p className="mb-1.5 mt-3 font-heading text-xs font-bold uppercase tracking-wide text-muted">Districts</p>
          <div className="flex flex-wrap gap-1.5">
            {DISTRICT_MENU.map((d) => (
              <Link
                key={d.slug}
                href={`/districts/${d.slug}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-aqua-light px-3 py-1.5 text-xs font-bold text-aqua-dark"
              >
                {d.label}
              </Link>
            ))}
          </div>
          <p className="mb-1.5 mt-3 font-heading text-xs font-bold uppercase tracking-wide text-muted">Courses</p>
          <div className="flex flex-wrap gap-1.5">
            {COURSE_MENU.map((c) => (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-bg px-3 py-1.5 text-xs font-semibold text-ink"
              >
                {c.emoji} {c.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ---- Search overlay ---- */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-navy-dark/60 px-4 pt-24 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="w-full max-w-xl">
            <SearchBox autoFocus large onNavigate={() => setSearchOpen(false)} />
            <p className="mt-3 text-center text-xs text-white/70">Press Esc or click outside to close</p>
          </div>
        </div>
      )}
      {searchOpen && <EscClose onEsc={() => setSearchOpen(false)} />}
    </header>
  );
}

function EscClose({ onEsc }: { onEsc: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onEsc();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onEsc]);
  return null;
}
