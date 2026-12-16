import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Building2, Sparkles } from "lucide-react";
import { SearchBox } from "@/components/SearchBox";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CollegeCard } from "@/components/CollegeCard";
import { SupportCard } from "@/components/SupportCard";
import { Faq } from "@/components/Faq";
import { PhotoCard } from "@/components/PhotoCard";
import { StreamIcon } from "@/components/StreamIcon";
import { COLLEGES, FEATURED, coverage } from "@/data/colleges";
import { getProgrammes } from "@/data/programmes";
import { COURSES } from "@/data/courses";
import { FAQS } from "@/data/faqs";
import { SITE } from "@/lib/site";

const SectionHead = ({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) => (
  <div className="mx-auto mb-8 max-w-2xl text-center">
    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-navy/60">{eyebrow}</p>
    <h2 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-navy">{title}</h2>
    {sub && <p className="mt-2 text-sm text-muted">{sub}</p>}
  </div>
);

export default function Home() {
  const popular = COLLEGES.filter((c) =>
    ["shivalik-university", "graphic-era-university", "upes-dehradun", "dit-university", "quantum-university", "swami-rama-himalayan-university"].includes(c.slug)
  );
  const dist = coverage();
  // Derived from the dataset at build time so these can never become stale claims.
  const totalProgrammes = COLLEGES.reduce((t, c) => t + getProgrammes(c.slug).length, 0);
  const totalBranches = COLLEGES.reduce(
    (t, c) => t + getProgrammes(c.slug).reduce((m, pr) => m + pr.branches.length, 0), 0);
  const districtsCovered = dist.filter((d) => d.colleges.length > 0).length;

  // Verified photographs of the promoted university, pulled from its own entry
  // so the homepage can never show a picture the college page does not.
  const featuredHostel = FEATURED.gallery?.find((p) => p.slot === "hostel");
  const featuredFest = FEATURED.gallery?.find((p) => p.slot === "campus-life");

  return (
    <>
      {/* 2. Hero */}
      <section className="relative overflow-hidden bg-navy-dark">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{ background: "radial-gradient(60% 50% at 75% 20%, rgba(180,229,26,0.14), transparent 70%), radial-gradient(50% 40% at 15% 85%, rgba(22,64,122,0.6), transparent)" }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-lime">
              <Sparkles className="h-3.5 w-3.5" /> Explore Higher Education in Uttarakhand
            </p>
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Find the Right College. <span className="text-lime">Build Your Future.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75">
              Explore Uttarakhand&apos;s private colleges and universities, compare courses and
              fees, discover campus life, and make informed decisions about your higher education.
            </p>
            <div className="mt-7 max-w-lg">
              <SearchBox />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/colleges" className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-extrabold text-navy transition hover:brightness-95">
                Explore Colleges <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/courses" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                Explore Courses
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-xs text-white/60">
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-lime" /> Official-source research</span>
              <span className="flex items-center gap-1.5"><Building2 className="h-4 w-4 text-lime" /> {COLLEGES.length}+ verified private institutions</span>
              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-lime" /> All 13 districts in progress</span>
            </div>
          </div>
          <HeroCarousel />
        </div>
      </section>

      {/* 3. Verified-coverage strip — every figure derived from our own dataset */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-line px-5 lg:grid-cols-4">
          {[
            { v: COLLEGES.length, k: "Verified private institutions" },
            { v: totalProgrammes, k: "Programmes catalogued" },
            { v: totalBranches, k: "Branches & specialisations" },
            { v: `${districtsCovered} of 13`, k: "Districts covered so far" },
          ].map((s2) => (
            <div key={s2.k} className="bg-white px-4 py-7 text-center">
              <p className="font-heading text-3xl font-bold text-navy">{s2.v}</p>
              <p className="mt-1 text-xs font-semibold text-muted">{s2.k}</p>
            </div>
          ))}
        </div>
        <p className="pb-5 text-center text-[0.68rem] text-muted">
          Counted directly from our published dataset — not a marketing figure. Last verified {SITE.lastVerified}.
        </p>
      </section>

      {/* 4. Explore by course */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionHead eyebrow="Explore by course" title="What do you want to study?" sub="Every category opens eligibility, duration, branches, careers and verified colleges offering it." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {COURSES.map((c) => (
            <Link
              key={c.slug}
              href={`/courses/${c.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-card"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-aqua-light text-navy transition group-hover:bg-lime-light">
                <StreamIcon stream={c.stream} className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-heading text-sm font-bold text-navy group-hover:underline">{c.name.split(" (")[0]}</span>
                <span className="block text-[0.68rem] text-muted">{c.duration.split(",")[0]}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Featured university */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead
            eyebrow="Featured university · promoted"
            title={FEATURED.shortName}
            sub="Promotional placement is clearly labelled and never alters the facts — figures below are from official sources with attribution."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-line bg-bg p-6 lg:col-span-2">
              <p className="text-sm leading-relaxed text-ink/85">{FEATURED.overview}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {getProgrammes(FEATURED.slug).slice(0, 6).map((c) => (
                  <div key={c.slug} className="rounded-xl bg-white p-3.5">
                    <p className="text-sm font-bold text-navy">{c.name}</p>
                    <p className="text-xs text-muted">{c.duration}{c.annualFee ? ` · ${c.annualFee}/yr (official)` : ""}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {[
                  { label: "Explore University", href: "/colleges/shivalik-university" },
                  { label: "View Courses", href: "/colleges/shivalik-university#courses" },
                  { label: "Explore Campus", href: "/colleges/shivalik-university#campus-life" },
                  { label: "View Fees", href: "/colleges/shivalik-university#fees" },
                  { label: "View Placements", href: "/colleges/shivalik-university#placements" },
                ].map((b, i) => (
                  <Link
                    key={b.href}
                    href={b.href}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${i === 0 ? "bg-navy text-white hover:bg-navy-dark" : "border border-line bg-white text-navy hover:border-navy"}`}
                  >
                    {b.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <PhotoCard
                title={featuredHostel?.caption ?? "Hostels & Mess"}
                sourceLabel="official hostel page"
                sourceUrl="https://sudoon.ac.in/campus-life/hostel"
                src={featuredHostel?.src}
                alt={featuredHostel?.alt}
                credit={featuredHostel?.credit}
                creditUrl={featuredHostel?.creditUrl}
              />
              <PhotoCard
                title={featuredFest?.caption ?? "Fests & Clubs"}
                sourceLabel={featuredFest ? "official website" : "official Instagram"}
                sourceUrl={featuredFest?.creditUrl ?? FEATURED.socials.instagram!}
                src={featuredFest?.src}
                alt={featuredFest?.alt}
                credit={featuredFest?.credit}
                creditUrl={featuredFest?.creditUrl}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Discover colleges */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionHead eyebrow="Discover" title="Popular Private Universities" sub="Dehradun and Roorkee's leading private campuses — researched from official websites and official social media." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((c, i) => (
            <div key={c.slug} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-1 -top-3 z-10 font-heading text-4xl font-bold text-aqua/30"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <CollegeCard college={c} />
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/colleges" className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-bold text-white transition hover:bg-navy-dark">
            Browse the Full Directory <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 7. College finder */}
      <section className="bg-navy py-16 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-lime">Smart College Finder</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold">Not sure where to start?</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
              Answer a few quick questions — qualification, marks, course, budget, hostel
              needs — and get matching colleges with the reasons they fit. No personal
              contact details needed.
            </p>
            <Link href="/college-finder" className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-extrabold text-navy transition hover:brightness-95">
              Try the College Finder <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {["Your qualification", "Marks / percentage", "Preferred course", "Budget range", "Preferred district", "Hostel needed?"].map((s, i) => (
              <div key={s} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="font-heading text-lg font-extrabold text-lime">{i + 1}</span>
                <p className="mt-1 font-semibold">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Placement highlights */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionHead
          eyebrow="Outcomes"
          title="Placement & Career Highlights"
          sub="Every figure is attributed — (U) university-published, (A) NIRF/aggregator-reported. We never invent numbers."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { v: "₹84.88 LPA", k: "Highest (U)", c: "Graphic Era Hill University" },
            { v: "₹61.99 LPA", k: "Highest, Batch 2025 (U)", c: "Graphic Era (Deemed)" },
            { v: "₹58 LPA", k: "Highest 2024-25 (A)", c: "DIT University" },
            { v: "95%*", k: "Placement record (U)", c: "Shivalik University · Promoted" },
          ].map((x) => (
            <div key={x.c} className="rounded-2xl border-t-4 border-lime bg-white p-5 shadow-soft">
              <p className="font-heading text-2xl font-extrabold text-navy">{x.v}</p>
              <p className="text-xs text-muted">{x.k}</p>
              <p className="mt-2 text-sm font-bold text-ink">{x.c}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-muted">
          *University-stated. Compare median figures, not single highest offers —{" "}
          <Link href="/colleges" className="font-semibold text-navy underline">see per-college placement sections</Link>.
        </p>
      </section>

      {/* 9. Explore by district */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHead eyebrow="Explore by district" title="All 13 Districts of Uttarakhand" sub="Honest coverage: districts still under research are marked — we'd rather say 'coming soon' than invent colleges." />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {dist.map((d, i) => (
              <Link
                key={d.district}
                href={`/districts/${d.slug}`}
                className={`group relative overflow-hidden rounded-xl3 border transition hover:-translate-y-0.5 hover:shadow-card ${d.verified ? "border-transparent" : "border-dashed border-line bg-white"}`}
              >
                {d.verified && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 ${["grad-navy", "grad-aqua", "grad-dusk", "grad-teal", "grad-lime", "grad-plum"][i % 6]}`}
                  />
                )}
                <span className="relative block p-4">
                  <span className={`block font-heading text-sm font-bold ${d.verified ? "text-white" : "text-navy"}`}>
                    {d.district}
                  </span>
                  <span className={`mt-0.5 block text-xs ${d.verified ? "text-white/80" : "text-muted"}`}>
                    {d.verified ? `${d.colleges.length} verified private institution${d.colleges.length > 1 ? "s" : ""}` : "Research in progress"}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10-12. Campus life / hostels / scholarships strip */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-3xl bg-navy p-7 text-white">
            <h3 className="font-heading text-xl font-extrabold">Campus Life, For Real</h3>
            <p className="mt-2 text-sm text-white/75">
              Fests, clubs, hackathons and freshers — we link each college&apos;s official
              Instagram and YouTube so you see genuine, recent campus media at the source.
            </p>
            <Link href="/colleges" className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-lime">
              <span className="group-hover:underline">Browse colleges</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="rounded-3xl border border-line bg-white p-7">
            <h3 className="font-heading text-xl font-extrabold text-navy">Hostels & Facilities</h3>
            <p className="mt-2 text-sm text-muted">
              Room types, mess, security and verified hostel fees where published — e.g.
              Shivalik University hostels from ₹1,00,000/yr (official 2026-27 rate).
            </p>
            <Link href="/colleges/shivalik-university#hostel" className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy">
              <span className="group-hover:underline">See a hostel section</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="rounded-3xl bg-lime-light p-7">
            <h3 className="font-heading text-xl font-extrabold text-navy">Scholarships & Affordability</h3>
            <p className="mt-2 text-sm text-ink/75">
              Merit scholarships, Uttarakhand-domicile fee slabs, government scholarship
              portals and institutional awards — compare what education really costs.
            </p>
            <Link href="/scholarships" className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy">
              <span className="group-hover:underline">Explore scholarships</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. Comparison teaser */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy-dark p-8 text-white sm:flex-row sm:p-10">
            <div>
              <h3 className="font-heading text-2xl font-extrabold">Compare up to 4 colleges side by side</h3>
              <p className="mt-2 max-w-xl text-sm text-white/70">
                Courses, fees, accreditation, hostels and verified placement outcomes in one
                table. Add colleges from any card — no registration needed.
              </p>
            </div>
            <Link href="/compare" className="shrink-0 rounded-full bg-lime px-7 py-3 text-sm font-extrabold text-navy transition hover:brightness-95">
              Open Comparison
            </Link>
          </div>
        </div>
      </section>

      {/* 14-16. Admission guide + FAQ */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-navy">How Admissions Work</h2>
            <ol className="mt-5 space-y-4">
              {[
                ["Shortlist with real data", "Filter by course, district, budget and accreditation; save colleges to your shortlist."],
                ["Verify with official sources", "Every profile links the official website, brochure-level fees and social channels."],
                ["Check eligibility & exams", "JEE/NEET/CUET/CLAT or institute counselling — each course page explains the route."],
                ["Apply & prepare documents", "Marksheets, domicile, category certificates; our admission guide lists them all."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime font-heading text-sm font-extrabold text-navy">{i + 1}</span>
                  <span>
                    <span className="block font-heading text-sm font-bold text-navy">{t}</span>
                    <span className="block text-sm text-muted">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href="/admissions" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy hover:underline">
              Read the full admission guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-navy">Frequently Asked Questions</h2>
            <div className="mt-5">
              <Faq items={FAQS.slice(0, 5)} />
            </div>
          </div>
        </div>
      </section>

      {/* 17. Small support card — deliberately compact */}
      <section className="mx-auto max-w-7xl px-5 pb-4">
        <div className="mx-auto max-w-sm">
          <SupportCard />
        </div>
      </section>
    </>
  );
}
