import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, MessageCircle } from "lucide-react";
import { COLLEGES, getCollege } from "@/data/colleges";
import { getProgrammes, getProgramme } from "@/data/programmes";
import { SupportCard } from "@/components/SupportCard";
import { WaContext } from "@/components/WaContext";
import { SubHead } from "@/components/PageHero";
import { waLink } from "@/lib/wa";

type Params = Promise<{ slug: string; programmeSlug: string }>;

export function generateStaticParams() {
  return COLLEGES.flatMap((c) =>
    getProgrammes(c.slug).map((p) => ({ slug: c.slug, programmeSlug: p.slug }))
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, programmeSlug } = await params;
  const c = getCollege(slug);
  const p = getProgramme(slug, programmeSlug);
  if (!c || !p) return {};
  return {
    title: `${p.name} at ${c.shortName} — Fees, Eligibility, Branches`,
    description: `${p.name} (${p.level}, ${p.duration ?? "duration on official site"}) at ${c.shortName}: eligibility, fees, branches and career outcomes.`,
    alternates: { canonical: `/colleges/${slug}/courses/${programmeSlug}` },
  };
}

const Fact = ({ k, v }: { k: string; v: string }) => (
  <div className="rounded-xl2 border border-line bg-white p-4 shadow-soft transition hover:border-aqua/40">
    <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-aqua-dark">{k}</p>
    <p className="mt-1.5 text-sm font-semibold leading-snug text-ink">{v}</p>
  </div>
);

export default async function ProgrammePage({ params }: { params: Params }) {
  const { slug, programmeSlug } = await params;
  const c = getCollege(slug);
  const p = getProgramme(slug, programmeSlug);
  if (!c || !p) notFound();

  const waMsg = `Hello, I am exploring CampusRaahi.in and would like information about ${p.name} at ${c.shortName}, including fees, eligibility, placements and hostel facilities.`;

  return (
    <>
      <WaContext value={`${p.name} at ${c.shortName}`} />
      <section className="relative overflow-hidden bg-navy-dark text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(55% 55% at 80% 15%, rgba(31,195,224,0.18), transparent 70%), radial-gradient(45% 45% at 10% 90%, rgba(180,229,26,0.12), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 py-12">
          <nav className="text-xs text-white/45" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-lime">Home</Link> /{" "}
            <Link href={`/colleges/${c.slug}`} className="hover:text-lime">{c.shortName}</Link> /{" "}
            <Link href={`/colleges/${c.slug}/courses`} className="hover:text-lime">Courses</Link> / {p.name}
          </nav>
          <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-lime">
            {p.level === "UG" ? "Undergraduate programme" : p.level === "PG" ? "Postgraduate programme" : p.level + " programme"}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{p.name}</h1>
          <p className="mt-2 text-sm text-white/70">
            at <Link href={`/colleges/${c.slug}`} className="font-semibold text-lime hover:underline">{c.name}</Link>
            {c.featured && <span className="ml-2 rounded-full bg-lime px-2 py-0.5 text-[0.55rem] font-extrabold uppercase text-navy">Promoted</span>}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-10">
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Fact k="Degree level" v={p.level === "UG" ? "Undergraduate" : p.level === "PG" ? "Postgraduate" : p.level} />
            <Fact k="Duration" v={p.duration ?? "See official site"} />
            {p.semesters ? <Fact k="Semesters" v={String(p.semesters)} /> : null}
            <Fact k="Study mode" v={p.mode ?? "Full-time on campus"} />
            {p.school ? <Fact k="School / Department" v={p.school} /> : null}
            {p.intake ? <Fact k="Approved intake" v={p.intake} /> : null}
            {p.lateralEntry ? <Fact k="Lateral entry" v="Available" /> : null}
          </section>

          <section>
            <SubHead>Eligibility &amp; Admission</SubHead>
            <div className="mt-4 rounded-xl2 border border-line bg-white p-5 text-sm leading-relaxed text-ink/85 shadow-soft">
              <p><b>Eligibility:</b> {p.eligibility ?? "Eligibility criteria not yet verified — confirm with the official admission office."}</p>
              {p.entrance && <p className="mt-2"><b>Entrance:</b> {p.entrance}</p>}
              {c.admissionProcess?.length ? (
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-xs text-muted">
                  {c.admissionProcess.map((s) => <li key={s}>{s}</li>)}
                </ol>
              ) : null}
            </div>
          </section>

          <section>
            <SubHead>Fees</SubHead>
            {p.annualFee ? (
              <div className="mt-4 rounded-xl2 border border-line border-t-4 border-t-lime bg-white p-5 shadow-card">
                <p className="font-heading text-2xl font-extrabold text-navy">{p.annualFee} <span className="text-sm font-semibold text-muted">/ year</span></p>
                {p.totalFee && <p className="mt-1 text-sm text-ink/80">Total programme: {p.totalFee}</p>}
                <p className="mt-1 text-[0.65rem] uppercase tracking-wide text-muted">
                  {p.feeSource === "official" ? "Official published fee (2026-27 session)" : "Approximate — aggregator-reported, confirm officially"}
                </p>
                {(p.feeNote ?? c.feesNote) && <p className="mt-2 text-xs text-muted">{p.feeNote ?? c.feesNote}</p>}
              </div>
            ) : (
              <p className="mt-4 rounded-xl2 border border-dashed border-line bg-white p-4 text-sm leading-relaxed text-muted">
                Fee information not yet verified for this programme.
              </p>
            )}
          </section>

          {p.branches.length > 0 && (
            <section>
              <SubHead>Branches &amp; specialisations at {c.shortName}</SubHead>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {p.branches.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/colleges/${c.slug}/courses/${p.slug}/${b.slug}`}
                    className="rounded-xl2 border border-line bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-aqua/40 hover:shadow-card"
                  >
                    <p className="font-heading text-sm font-bold text-navy">{b.name}</p>
                    {b.note && <p className="mt-1 text-xs text-muted">{b.note}</p>}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {p.careers?.length ? (
            <section>
              <SubHead>Career opportunities</SubHead>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.careers.map((x) => (
                  <span key={x} className="rounded-full border border-aqua/20 bg-aqua-light px-3.5 py-1.5 text-xs font-semibold text-aqua-dark">{x}</span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                These are typical career paths for the qualification — see the college&apos;s{" "}
                <Link href={`/colleges/${c.slug}#placements`} className="font-semibold text-navy underline">placement section</Link>{" "}
                for this institution&apos;s actual verified outcomes.
              </p>
            </section>
          ) : null}

          {(p.note || c.scholarships?.length) && (
            <section className="rounded-xl2 border border-lime/40 bg-lime-light/60 p-5 text-sm leading-relaxed text-ink/80">
              {p.note && <p>{p.note}</p>}
              {c.scholarships?.length ? (
                <p className={p.note ? "mt-2" : ""}>
                  <b>Scholarships at {c.shortName}:</b> {c.scholarships.join(" · ")} — confirm current terms with the admission office.
                </p>
              ) : null}
            </section>
          )}

          <section className="rounded-xl2 border border-line bg-white p-5 text-xs leading-relaxed text-muted">
            Verified from {p.sourceUrl ? <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">the official page <ExternalLink className="inline h-3 w-3" /></a> : "the official website"} · Last verified {c.lastVerified} · CampusRaahi is independent — confirm final details with the official admission office.
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-wa px-4 py-3 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" /> Ask about this course on WhatsApp
          </a>
          <SupportCard context={`${p.name} at ${c.shortName}`} />
        </aside>
      </div>
    </>
  );
}
