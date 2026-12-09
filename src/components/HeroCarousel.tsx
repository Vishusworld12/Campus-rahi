"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Camera, ExternalLink, MapPin } from "lucide-react";
import { FEATURED } from "@/data/colleges";

/**
 * Featured-university hero media card.
 * Photo policy: only genuine, authorised Shivalik photographs may appear here.
 * Until reuse authorisation is confirmed, each slide is an honest labelled
 * placeholder linking to the exact official media source for that category.
 * To go live with real photos, drop files into /public/images/shivalik/ and
 * add an `img` field to the slides below.
 */
const SLIDES = [
  { title: "Main Campus — Shimla Road, Dehradun", source: "Official website", url: "https://sudoon.ac.in/" },
  { title: "Laboratories & Smart Classrooms", source: "Official school pages", url: "https://sudoon.ac.in/school-of-engineering" },
  { title: "Hostels & Student Living", source: "Official hostel page", url: "https://sudoon.ac.in/campus-life/hostel" },
  { title: "Campus Life & ShivaTech Fest", source: "Official Instagram", url: "https://www.instagram.com/shivalikuniversitydehradun/" },
  { title: "Agriculture Farms & Polyhouse", source: "Official agriculture page", url: "https://sudoon.ac.in/school-of-agricultural-studies" },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((p) => (p + d + SLIDES.length) % SLIDES.length);
  const s = SLIDES[i];

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl">
      <div className="relative flex min-h-72 flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-dark via-navy to-[#16407a] p-8 text-center text-white">
        <span className="absolute left-4 top-4 rounded-full bg-lime px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-wider text-navy">
          Featured University · Promoted
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-black/35 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-lime">
          Awaiting authorised photo
        </span>

        <Camera className="h-8 w-8 text-lime" aria-hidden="true" />
        <p className="font-heading text-lg font-bold">{s.title}</p>
        <a
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-lime underline-offset-2 hover:underline"
        >
          See real photos: {s.source} <ExternalLink className="h-3 w-3" />
        </a>

        <button
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 transition hover:bg-white/25"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 transition hover:bg-white/25"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <div className="absolute bottom-3 flex gap-1.5" role="tablist" aria-label="Slides">
          {SLIDES.map((_, d) => (
            <button
              key={d}
              role="tab"
              aria-selected={d === i}
              aria-label={`Slide ${d + 1}`}
              onClick={() => setI(d)}
              className={`h-1.5 rounded-full transition-all ${d === i ? "w-6 bg-lime" : "w-1.5 bg-white/40"}`}
            />
          ))}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-heading text-lg font-bold text-navy">{FEATURED.shortName}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
          <MapPin className="h-3 w-3" /> Shimla Road, Dehradun, Uttarakhand
        </p>
        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          {[
            { k: "Courses", v: "7+ UG/PG", href: "/colleges/shivalik-university#courses" },
            { k: "Campus Life", v: "5+ clubs", href: "/colleges/shivalik-university#campus-life" },
            { k: "Hostels", v: "AC & non-AC", href: "/colleges/shivalik-university#hostel" },
            { k: "Placements", v: "95%*", href: "/colleges/shivalik-university#placements" },
          ].map((x) => (
            <Link key={x.k} href={x.href} className="rounded-xl bg-bg p-2 transition hover:bg-lime-light">
              <span className="block font-heading text-xs font-extrabold text-navy">{x.v}</span>
              <span className="block text-[0.6rem] text-muted">{x.k}</span>
            </Link>
          ))}
        </div>
        <p className="mt-1.5 text-[0.6rem] text-muted">*University-stated placement record</p>
        <Link
          href="/colleges/shivalik-university"
          className="mt-3 block rounded-full bg-navy px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-navy-dark"
        >
          Explore University
        </Link>
      </div>
    </div>
  );
}
