"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Search, Bookmark } from "lucide-react";
import { Logo } from "./Logo";
import { NAV } from "@/lib/site";
import { waLink } from "@/lib/wa";
import { useStore } from "@/lib/store";
import { SearchBox } from "./SearchBox";

function WaGlyph({ className = "h-4 w-4" }: { className?: string }) {
  // Official-style WhatsApp glyph (outline speech bubble + handset)
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.06a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.07.89.9-2.99-.2-.31a8.14 8.14 0 1 1 6.8 3.72Zm4.46-6.07c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02 0 1.19.87 2.34.99 2.5.12.16 1.71 2.6 4.14 3.65.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.05.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const { shortlist, ready } = useStore();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <nav
        ref={navRef}
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-line bg-white/95 px-4 py-2.5 shadow-[0_6px_24px_rgba(12,35,64,0.08)] backdrop-blur"
        aria-label="Main navigation"
      >
        {/* Left: logo + tagline */}
        <Link href="/" className="shrink-0" aria-label="CampusRaahi home">
          <Logo />
        </Link>
        <span className="hidden h-8 w-px bg-line lg:block" aria-hidden="true" />

        {/* Centre: nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.label} className="relative">
              {"children" in item && item.children ? (
                <>
                  <button
                    className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-ink transition hover:bg-bg hover:text-navy ${openMenu === item.label ? "bg-bg text-navy" : ""}`}
                    aria-expanded={openMenu === item.label}
                    onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === item.label ? "rotate-180" : ""}`} />
                  </button>
                  {openMenu === item.label && (
                    <div className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-line bg-white p-2 shadow-xl">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => setOpenMenu(null)}
                          className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-lime-light hover:text-navy"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link href={item.href} className="rounded-lg px-3 py-2 text-sm font-semibold text-ink transition hover:bg-bg hover:text-navy">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Right: search, shortlist, WhatsApp — text chat only, no calling */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search colleges and courses"
            className="rounded-full bg-lime-light p-2.5 text-navy transition hover:bg-lime/40"
          >
            <Search className="h-4.5 w-4.5" />
          </button>
          <Link
            href="/shortlist"
            aria-label="Your shortlist"
            className="relative rounded-full p-2.5 text-navy transition hover:bg-bg"
          >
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

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-line bg-white p-4 shadow-xl lg:hidden">
          {NAV.map((item) => (
            <div key={item.label} className="border-b border-line py-2 last:border-0">
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1 font-heading text-base font-bold text-navy"
              >
                {item.label}
              </Link>
              {"children" in item && item.children && (
                <div className="mt-1 flex flex-col gap-1 pl-3">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} onClick={() => setMobileOpen(false)} className="py-1 text-sm text-muted">
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Search overlay */}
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
