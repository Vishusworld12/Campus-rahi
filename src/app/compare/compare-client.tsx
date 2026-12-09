"use client";

import Link from "next/link";
import { useState } from "react";
import { X, Plus, Bookmark } from "lucide-react";
import { COLLEGES, getCollege } from "@/data/colleges";
import { getProgrammes } from "@/data/programmes";
import { useStore, COMPARE_LIMIT } from "@/lib/store";

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <tr className="border-t border-line align-top">
    <th scope="row" className="sticky left-0 w-36 bg-bg px-4 py-3 text-left text-xs font-bold text-navy">{label}</th>
    {children}
  </tr>
);

export function CompareClient() {
  const { compare, toggleCompare, clearCompare, toggleShortlist, inShortlist, ready } = useStore();
  const [adding, setAdding] = useState(false);
  const selected = compare.map(getCollege).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const available = COLLEGES.filter((c) => !compare.includes(c.slug));

  if (!ready) return <div className="mx-auto max-w-7xl px-5 py-16 text-sm text-muted">Loading your selections…</div>;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <nav className="text-xs text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link> / Compare
      </nav>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-3xl font-extrabold text-navy">Compare Colleges</h1>
        {selected.length > 0 && (
          <button onClick={clearCompare} className="text-sm font-semibold text-muted underline-offset-2 hover:underline">
            Clear all
          </button>
        )}
      </div>
      <p className="mt-2 text-sm text-muted">Up to {COMPARE_LIMIT} colleges side by side — no registration needed.</p>

      {selected.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-line bg-white p-12 text-center">
          <p className="font-heading text-lg font-bold text-navy">Nothing to compare yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Add colleges with the compare button on any college card, or pick from the list below.
          </p>
          <button onClick={() => setAdding(true)} className="mt-5 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white">
            + Add colleges
          </button>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 w-36 bg-bg px-4 py-4" aria-label="Attribute" />
                {selected.map((c) => (
                  <th key={c.slug} className="min-w-52 px-4 py-4 text-left align-top">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/colleges/${c.slug}`} className="font-heading text-sm font-extrabold text-navy hover:underline">
                        {c.shortName}
                        {c.featured && <span className="ml-1.5 rounded-full bg-lime px-1.5 py-0.5 text-[0.55rem] uppercase">Promoted</span>}
                      </Link>
                      <button onClick={() => toggleCompare(c.slug)} aria-label={`Remove ${c.shortName}`} className="rounded-full p-1 text-muted hover:bg-bg hover:text-navy">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs font-normal text-muted">{c.city} · {c.type}</p>
                  </th>
                ))}
                {selected.length < COMPARE_LIMIT && (
                  <th className="min-w-40 px-4 py-4">
                    <button onClick={() => setAdding(true)} className="flex items-center gap-1.5 rounded-full border border-dashed border-line px-4 py-2 text-xs font-bold text-muted hover:border-navy hover:text-navy">
                      <Plus className="h-3.5 w-3.5" /> Add college
                    </button>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              <Row label="Established">{selected.map((c) => <td key={c.slug} className="px-4 py-3">{c.established ?? "—"}</td>)}{selected.length < COMPARE_LIMIT && <td />}</Row>
              <Row label="Recognition">{selected.map((c) => <td key={c.slug} className="px-4 py-3 text-xs">{c.approvals.join(" · ")}{c.nirf ? ` · ${c.nirf}` : ""}</td>)}{selected.length < COMPARE_LIMIT && <td />}</Row>
              <Row label="Programmes">
                {selected.map((c) => {
                  const ps = getProgrammes(c.slug);
                  return (
                    <td key={c.slug} className="px-4 py-3 text-xs">
                      {ps.length} verified — {ps.slice(0, 5).map((x) => x.name).join(" · ")}
                      {ps.length > 5 ? " …" : ""}
                    </td>
                  );
                })}
                {selected.length < COMPARE_LIMIT && <td />}
              </Row>
              <Row label="Fees (sample)">
                {selected.map((c) => {
                  const f = getProgrammes(c.slug).find((x) => x.annualFee);
                  return (
                    <td key={c.slug} className="px-4 py-3 text-xs">
                      {f ? <>{f.annualFee}/yr — {f.name.split(" (")[0]} <span className="text-muted">({f.feeSource === "official" ? "official" : "approx."})</span></> : "Not verified"}
                    </td>
                  );
                })}
                {selected.length < COMPARE_LIMIT && <td />}
              </Row>
              <Row label="Placements">
                {selected.map((c) => (
                  <td key={c.slug} className="px-4 py-3 text-xs">
                    {c.placements.stats.length
                      ? c.placements.stats.map((s) => `${s.label}: ${s.value} (${s.source === "official" ? "U" : "A"})`).join(" · ")
                      : "No verified figures published"}
                  </td>
                ))}
                {selected.length < COMPARE_LIMIT && <td />}
              </Row>
              <Row label="Hostel">{selected.map((c) => <td key={c.slug} className="px-4 py-3 text-xs">{c.hostel.available ? (c.hostel.fees ?? "Available") : "Not verified"}</td>)}{selected.length < COMPARE_LIMIT && <td />}</Row>
              <Row label="Scholarships">{selected.map((c) => <td key={c.slug} className="px-4 py-3 text-xs">{c.scholarships?.length ? c.scholarships.slice(0, 3).join(" · ") : "See official site"}</td>)}{selected.length < COMPARE_LIMIT && <td />}</Row>
              <Row label="Location">{selected.map((c) => <td key={c.slug} className="px-4 py-3 text-xs">{c.city}, {c.district}</td>)}{selected.length < COMPARE_LIMIT && <td />}</Row>
              <Row label="Actions">
                {selected.map((c) => (
                  <td key={c.slug} className="px-4 py-3">
                    <div className="flex flex-col gap-2">
                      <Link href={`/colleges/${c.slug}`} className="rounded-full bg-navy px-4 py-2 text-center text-xs font-bold text-white hover:bg-navy-dark">
                        Explore College
                      </Link>
                      <button
                        onClick={() => toggleShortlist(c.slug)}
                        className={`flex items-center justify-center gap-1 rounded-full border px-4 py-2 text-xs font-bold ${inShortlist(c.slug) ? "border-lime bg-lime-light text-navy" : "border-line text-muted hover:border-navy hover:text-navy"}`}
                      >
                        <Bookmark className="h-3 w-3" /> {inShortlist(c.slug) ? "Shortlisted" : "Shortlist"}
                      </button>
                    </div>
                  </td>
                ))}
                {selected.length < COMPARE_LIMIT && <td />}
              </Row>
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-3 text-xs text-muted">(U) = university-published · (A) = NIRF/aggregator-reported. Verify final details with official admission offices.</p>

      {adding && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-dark/50 p-4" onClick={(e) => e.target === e.currentTarget && setAdding(false)} role="dialog" aria-modal="true" aria-label="Add a college to compare">
          <div className="max-h-[70vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-heading font-bold text-navy">Add a college ({compare.length}/{COMPARE_LIMIT})</p>
              <button onClick={() => setAdding(false)} aria-label="Close"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex flex-col gap-2">
              {available.map((c) => (
                <button
                  key={c.slug}
                  disabled={compare.length >= COMPARE_LIMIT}
                  onClick={() => { toggleCompare(c.slug); if (compare.length + 1 >= COMPARE_LIMIT) setAdding(false); }}
                  className="rounded-xl border border-line px-4 py-3 text-left text-sm font-semibold text-ink transition hover:border-navy disabled:opacity-40"
                >
                  {c.shortName} <span className="block text-xs font-normal text-muted">{c.city} · {c.type}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
