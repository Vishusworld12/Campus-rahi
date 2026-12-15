import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import { COLLEGES, getCollege } from "@/data/colleges";
import { getProgrammes, getProgramme, getBranch } from "@/data/programmes";
import { PageHero } from "@/components/PageHero";
import { SupportCard } from "@/components/SupportCard";
import { WaContext } from "@/components/WaContext";
import { waLink } from "@/lib/wa";

type Params = Promise<{ slug: string; programmeSlug: string; branchSlug: string }>;

export function generateStaticParams() {
  return COLLEGES.flatMap((c) =>
    getProgrammes(c.slug).flatMap((p) =>
      p.branches.map((b) => ({ slug: c.slug, programmeSlug: p.slug, branchSlug: b.slug }))
    )
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, programmeSlug, branchSlug } = await params;
  const c = getCollege(slug);
  const p = getProgramme(slug, programmeSlug);
  const b = getBranch(slug, programmeSlug, branchSlug);
  if (!c || !p || !b) return {};
  return {
    title: `${p.name} ${b.name} at ${c.shortName}`,
    description: `${p.name} in ${b.name} at ${c.shortName} — eligibility, fees, duration and admission guidance.`,
    alternates: { canonical: `/colleges/${slug}/courses/${programmeSlug}/${branchSlug}` },
  };
}

export default async function BranchPage({ params }: { params: Params }) {
  const { slug, programmeSlug, branchSlug } = await params;
  const c = getCollege(slug);
  const p = getProgramme(slug, programmeSlug);
  const b = getBranch(slug, programmeSlug, branchSlug);
  if (!c || !p || !b) notFound();

  const siblings = p.branches.filter((x) => x.slug !== b.slug);
  const waMsg = `Hello, I am exploring CampusRaahi.in and would like information about ${p.name} ${b.name} at ${c.shortName}, including fees, eligibility, placements and hostel facilities.`;

  return (
    <>
      <WaContext value={`${p.name} ${b.name} at ${c.shortName}`} />
      <PageHero
        compact
        crumbs={[
          { label: c.shortName, href: `/colleges/${c.slug}` },
          { label: "Courses", href: `/colleges/${c.slug}/courses` },
          { label: p.name, href: `/colleges/${c.slug}/courses/${p.slug}` },
        ]}
        crumbLabel={b.name}
        eyebrow="Branch / specialisation"
        title={`${p.name} — ${b.name}`}
        sub={
          <>
            at{" "}
            <Link href={`/colleges/${c.slug}`} className="font-semibold text-lime hover:underline">
              {c.name}
            </Link>
            {c.featured && (
              <span className="ml-2 rounded-full bg-lime px-2 py-0.5 text-[0.55rem] font-extrabold uppercase text-navy">
                Promoted
              </span>
            )}
          </>
        }
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-8">
          <section className="rounded-xl2 border border-line bg-white p-6 text-sm leading-relaxed text-ink/85 shadow-soft">
            <p>
              <b>{b.name}</b> is an officially listed {p.level === "UG" ? "undergraduate" : p.level.toLowerCase()} branch of{" "}
              <b>{p.name}</b> at {c.shortName} ({p.duration ?? "duration on official site"}
              {p.school ? `, ${p.school}` : ""}).
            </p>
            {b.note && <p className="mt-2">{b.note}</p>}
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl2 bg-bg p-3.5">
                <dt className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-aqua-dark">Eligibility</dt>
                <dd className="mt-1.5 text-xs leading-relaxed">{p.eligibility ?? "Not yet verified — confirm officially"}</dd>
              </div>
              <div className="rounded-xl2 bg-bg p-3.5">
                <dt className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-aqua-dark">Fees</dt>
                <dd className="mt-1.5 text-xs leading-relaxed">
                  {p.annualFee
                    ? `${p.annualFee}/yr ${p.feeSource === "official" ? "(official)" : "(approx.)"}`
                    : "Fee information not yet verified"}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-muted">
              Branch listed on the official site; detailed branch-wise syllabus, seats and fees should be
              confirmed with the admission office. Last verified {c.lastVerified}.
            </p>
          </section>

          {p.careers?.length ? (
            <section>
              <h2 className="font-heading text-xl font-extrabold tracking-tight text-navy">Typical career paths</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.careers.map((x) => (
                  <span key={x} className="rounded-full border border-aqua/20 bg-aqua-light px-3.5 py-1.5 text-xs font-semibold text-aqua-dark">{x}</span>
                ))}
              </div>
            </section>
          ) : null}

          {siblings.length > 0 && (
            <section>
              <h2 className="font-heading text-xl font-extrabold tracking-tight text-navy">Other {p.name} branches here</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {siblings.map((x) => (
                  <Link key={x.slug} href={`/colleges/${c.slug}/courses/${p.slug}/${x.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-navy shadow-soft transition hover:border-aqua hover:text-aqua-dark">
                    {x.name}
                    <ArrowRight className="h-3 w-3 shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-wa px-4 py-3 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" /> Ask about this branch on WhatsApp
          </a>
          <SupportCard context={`${p.name} ${b.name} at ${c.shortName}`} />
        </aside>
      </div>
    </>
  );
}
