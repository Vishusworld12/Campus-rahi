"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Search } from "lucide-react";
import { COLLEGES, DISTRICTS } from "@/data/colleges";
import { COURSES } from "@/data/courses";
import { getProgrammes } from "@/data/programmes";
import { CollegeCard } from "@/components/CollegeCard";
import type { College } from "@/data/types";

type Budget = "" | "low" | "mid" | "high";

/** Rough affordability tier from verified programme fee data. */
function feeTier(c: College): Budget {
  const fee = getProgrammes(c.slug).find((x) => x.annualFee)?.annualFee ?? "";
  const num = parseFloat(fee.replace(/[^\d.]/g, ""));
  if (!num) return "mid";
  // annualFee strings are in ₹ — values like 1,83,000 parse to 183000; "~₹2.4–3.4 L" parses to 2.4
  const yearly = num > 1000 ? num : num * 100000;
  if (yearly <= 120000) return "low";
  if (yearly <= 250000) return "mid";
  return "high";
}

export function FinderClient() {
  const [qual, setQual] = useState("");
  const [marks, setMarks] = useState("");
  const [course, setCourse] = useState("");
  const [district, setDistrict] = useState("");
  const [budget, setBudget] = useState<Budget>("");
  const [instType, setInstType] = useState("");
  const [needHostel, setNeedHostel] = useState(false);
  const [show, setShow] = useState(false);

  const matches = useMemo(() => {
    const stream = COURSES.find((c) => c.slug === course)?.stream;
    return COLLEGES.map((c) => {
      const reasons: string[] = [];
      let ok = true;

      if (stream) {
        if (c.streams.includes(stream)) reasons.push(`Offers ${COURSES.find((x) => x.slug === course)?.name.split(" (")[0]}`);
        else ok = false;
      }
      if (district) {
        if (c.district === district) reasons.push(`Located in ${district}`);
        else ok = false;
      }
      if (budget) {
        const t = feeTier(c);
        if (t === budget || (budget === "high" && t !== "low")) {
          reasons.push(
            t === "low" ? "Budget-friendly private fees" : t === "mid" ? "Mid-range private fees" : "Premium fee range"
          );
        } else ok = false;
      }
      if (instType) {
        if (c.type === instType) reasons.push(`${instType} as preferred`);
        else ok = false;
      }
      if (needHostel) {
        if (c.hostel.available) reasons.push("Hostel available");
        else ok = false;
      }
      if (c.nirf) reasons.push(c.nirf);
      else if (c.naac) reasons.push(`NAAC ${c.naac}`);

      return { c, ok, reasons };
    })
      .filter((m) => m.ok)
      .sort((a, b) => b.reasons.length - a.reasons.length);
  }, [course, district, budget, instType, needHostel]);

  const sel =
    "w-full rounded-xl2 border border-line bg-white px-3.5 py-2.5 text-sm transition focus:border-aqua focus:outline-none focus:ring-2 focus:ring-aqua/30";
  const lab = "mb-1 block text-xs font-bold text-navy";

  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <div className="grid gap-4 rounded-xl3 border border-line bg-white p-6 shadow-card sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className={lab} htmlFor="f-qual">Your qualification</label>
          <select id="f-qual" value={qual} onChange={(e) => setQual(e.target.value)} className={sel}>
            <option value="">Select…</option>
            <option>12th appearing / pass (PCM)</option>
            <option>12th appearing / pass (PCB)</option>
            <option>12th appearing / pass (Commerce/Arts)</option>
            <option>Diploma holder</option>
            <option>Graduate</option>
          </select>
        </div>
        <div>
          <label className={lab} htmlFor="f-marks">Marks / percentage</label>
          <input id="f-marks" value={marks} onChange={(e) => setMarks(e.target.value)} className={sel} placeholder="e.g. 78%" />
        </div>
        <div>
          <label className={lab} htmlFor="f-course">Preferred course</label>
          <select id="f-course" value={course} onChange={(e) => setCourse(e.target.value)} className={sel}>
            <option value="">Any course</option>
            {COURSES.map((c) => <option key={c.slug} value={c.slug}>{c.name.split(" (")[0]}</option>)}
          </select>
        </div>
        <div>
          <label className={lab} htmlFor="f-district">Preferred district</label>
          <select id="f-district" value={district} onChange={(e) => setDistrict(e.target.value)} className={sel}>
            <option value="">Anywhere in Uttarakhand</option>
            {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className={lab} htmlFor="f-budget">Budget (tuition/year)</label>
          <select id="f-budget" value={budget} onChange={(e) => setBudget(e.target.value as Budget)} className={sel}>
            <option value="">Any budget</option>
            <option value="low">Up to ~₹1.2 L / year</option>
            <option value="mid">~₹1.2 – 2.5 L / year</option>
            <option value="high">Above ₹2.5 L / year</option>
          </select>
        </div>
        <div>
          <label className={lab} htmlFor="f-type">Institution type</label>
          <select id="f-type" value={instType} onChange={(e) => setInstType(e.target.value)} className={sel}>
            <option value="">Any private institution</option>
            <option value="Private University">Private University</option>
            <option value="Deemed University">Deemed University</option>
            <option value="Private College">Private College</option>
          </select>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold text-ink sm:col-span-2 lg:col-span-2">
          <input type="checkbox" checked={needHostel} onChange={(e) => setNeedHostel(e.target.checked)} className="h-4 w-4 accent-aqua-dark" /> I need a hostel
        </label>
        <button
          onClick={() => setShow(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-navy-dark hover:shadow-lift"
        >
          <Search className="h-4 w-4" /> Find matching colleges
        </button>
      </div>

      {show && (
        <div className="mt-10">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-navy">
            {matches.length ? `${matches.length} matching college${matches.length === 1 ? "" : "s"}` : "No verified match yet"}
          </h2>
          {qual.includes("PCB") && course === "engineering" && (
            <p className="mt-3 rounded-xl2 border border-lime/40 bg-lime-light/70 p-3.5 text-xs leading-relaxed text-ink/80">
              Note: B.Tech generally requires Physics + Mathematics at 10+2 — with PCB, consider pharmacy, nursing, agriculture or B.Sc routes.
            </p>
          )}
          {matches.length ? (
            <div className="mt-5 space-y-5">
              {matches.map(({ c, reasons }) => (
                <div key={c.slug} className="grid gap-4 lg:grid-cols-[1fr_280px]">
                  <CollegeCard college={c} />
                  <div className="rounded-xl2 border border-aqua/25 bg-aqua-light/60 p-4 shadow-soft">
                    <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-aqua-dark">Why it matches</p>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-ink/80">
                      {reasons.slice(0, 5).map((r) => (
                        <li key={r} className="flex items-start gap-1.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-aqua-dark" aria-hidden="true" /> {r}
                        </li>
                      ))}
                      {marks && <li className="pt-1 text-muted">Check the exact cutoff for {marks} with the admission office — cutoffs change yearly.</li>}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-xl2 border border-dashed border-line bg-white p-5 text-sm leading-relaxed text-muted">
              No verified institution matches all these filters yet — try widening the district or budget.
              Districts still under research are listed on the <Link href="/colleges" className="font-semibold text-navy underline">colleges page</Link>.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
