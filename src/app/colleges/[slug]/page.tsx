import type { Metadata } from "next";
import Image from "next/image";
import { HERO_WASH } from "@/components/PageHero";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, MapPin, BadgeCheck, Camera } from "lucide-react";
import { COLLEGES, getCollege } from "@/data/colleges";
import { getProgrammes, levelCounts } from "@/data/programmes";
import type { PhotoSlot } from "@/data/types";
import { PhotoCard } from "@/components/PhotoCard";
import { PhotoStrip } from "@/components/PhotoStrip";
import { SupportCard } from "@/components/SupportCard";
import { WaContext } from "@/components/WaContext";
import { CollegeActions } from "./actions";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return COLLEGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollege(slug);
  if (!c) return {};
  return {
    title: `${c.shortName} — Courses, Fees, Placements, Hostel`,
    description: `${c.overview.slice(0, 150)}… Verified from official sources, last checked ${c.lastVerified}.`,
    alternates: { canonical: `/colleges/${c.slug}` },
    openGraph: { title: `${c.shortName} | ${SITE.name}`, description: c.overview.slice(0, 180) },
  };
}

const SECTIONS = [
  ["overview", "Overview"],
  ["courses", "Courses"],
  ["fees", "Fees"],
  ["placements", "Placements"],
  ["facilities", "Facilities"],
  ["hostel", "Hostel"],
  ["campus-life", "Campus Life"],
  ["admissions", "Admissions"],
] as const;

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="scroll-mt-36 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
    {children}
  </h2>
);

export default async function CollegePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCollege(slug);
  if (!c) notFound();

  const similar = COLLEGES.filter(
    (x) => x.slug !== c.slug && (x.district === c.district || x.streams.some((s) => c.streams.includes(s)))
  ).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": c.kind === "university" ? "CollegeOrUniversity" : "EducationalOrganization",
    name: c.name,
    url: c.website,
    address: { "@type": "PostalAddress", addressLocality: c.city, addressRegion: "Uttarakhand", addressCountry: "IN" },
    sameAs: Object.values(c.socials),
  };

  /** Verified photographs for one section; "campus" is the default bucket. */
  const inSlot = (slot: PhotoSlot) => (c.gallery ?? []).filter((p) => (p.slot ?? "campus") === slot);
  const campusShot = inSlot("campus")[0] ?? c.photo;
  const academicsShot = inSlot("academics")[0];
  const studentLifeShot = inSlot("student-life")[0];
  const photoCount = (c.gallery?.length ?? 0) + (c.photo ? 1 : 0);

  const socialEntries = Object.entries(c.socials) as [string, string][];
  const socialIcon: Record<string, React.ReactNode> = {
    instagram: <span className="text-[0.65rem] font-extrabold">IG</span>,
    facebook: <span className="text-[0.65rem] font-extrabold">fb</span>,
    linkedin: <span className="text-[0.65rem] font-extrabold">in</span>,
    youtube: <span className="text-[0.65rem] font-extrabold">YT</span>,
    x: <span className="text-[0.65rem] font-extrabold">𝕏</span>,
  };

  return (
    <>
      <WaContext value={c.shortName} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero band */}
      <section className="relative overflow-hidden bg-navy-dark text-white">
        <div className="relative overflow-hidden">
          {c.photo && (
            <>
              <Image
                src={c.photo.src}
                alt={c.photo.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover opacity-60"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/70 to-navy-dark/25"
              />
            </>
          )}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${c.photo ? "opacity-25" : "opacity-45"}`}
            style={{ background: HERO_WASH }}
          />
          <div className="relative mx-auto max-w-7xl px-5 py-14">
          <nav className="text-xs text-white/45" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-lime">Home</Link> / <Link href="/colleges" className="hover:text-lime">Colleges</Link> / {c.shortName}
          </nav>
          <div className="mt-5 flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-2xl">
              {c.featured && (
                <span className="mb-2 inline-block rounded-full bg-lime px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-wider text-navy">
                  Featured Partner · Promoted listing
                </span>
              )}
              <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{c.name}</h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/70">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-lime" /> {c.city}, {c.district} district</span>
                <span>{c.type}</span>
                {c.established && <span>Since {c.established}</span>}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.approvals.map((a) => (
                  <span key={a} className="flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs">
                    <BadgeCheck className="h-3.5 w-3.5 text-lime" /> {a}
                  </span>
                ))}
                {c.nirf && <span className="rounded-full border border-lime/50 bg-lime/10 px-3 py-1 text-xs font-semibold text-lime">{c.nirf}</span>}
              </div>
            </div>
            <div
              className={`flex flex-col items-end gap-3 ${c.photo ? "rounded-xl2 bg-navy-dark/55 p-4 backdrop-blur-sm" : ""}`}
            >
              <CollegeActions slug={c.slug} />
              <a href={c.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-semibold text-lime hover:underline">
                Official website <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {socialEntries.length > 0 && (
                <div className="flex gap-2">
                  {socialEntries.map(([k, url]) => (
                    <a key={k} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Official ${k}`} className="rounded-full bg-white/10 p-2 transition hover:bg-lime hover:text-navy">
                      {socialIcon[k]}
                    </a>
                  ))}
                </div>
              )}
            </div>
            </div>

            {c.photo && (
              <p className="mt-7 text-[0.65rem] text-white/45">
                <a
                  href={c.photo.creditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 transition hover:text-white/70 hover:underline"
                >
                  {c.photo.credit}
                </a>
              </p>
            )}
          </div>
        </div>

        {/* Sticky section nav */}
        <div className="sticky top-20 z-30 border-t border-white/10 bg-navy-dark/95 backdrop-blur-md">
          <div className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5">
            {SECTIONS.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="whitespace-nowrap border-b-2 border-transparent px-3 py-3 text-xs font-bold text-white/70 transition hover:border-lime hover:text-lime"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-14">
          {/* Overview */}
          <section>
            <H2 id="overview">Overview</H2>
            <p className="mt-3 text-sm leading-relaxed text-ink/85">{c.overview}</p>
            {c.establishedNote && (
              <p className="mt-4 rounded-xl2 border border-lime/40 bg-lime-light/60 p-3.5 text-xs leading-relaxed text-ink/70">
                {c.establishedNote}
              </p>
            )}
            {c.approvalsNote && <p className="mt-2 text-xs text-muted">{c.approvalsNote}</p>}

            {/* Gallery — authorised media only */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <PhotoCard
                title={campusShot ? c.shortName : "Campus & Buildings"}
                sourceLabel={c.galleryUrl ? "official gallery" : "official website"}
                sourceUrl={c.galleryUrl ?? c.website}
                src={campusShot?.src}
                alt={campusShot?.alt}
                credit={campusShot?.credit}
                creditUrl={campusShot?.creditUrl}
              />
              <PhotoCard
                title={academicsShot?.caption ?? "Labs & Classrooms"}
                sourceLabel="official website"
                sourceUrl={c.website}
                src={academicsShot?.src}
                alt={academicsShot?.alt}
                credit={academicsShot?.credit}
                creditUrl={academicsShot?.creditUrl}
              />
              <PhotoCard
                title={studentLifeShot?.caption ?? "Student Life"}
                sourceLabel={c.socials.instagram ? "official Instagram" : "official website"}
                sourceUrl={c.socials.instagram ?? c.website}
                src={studentLifeShot?.src}
                alt={studentLifeShot?.alt}
                credit={studentLifeShot?.credit}
                creditUrl={studentLifeShot?.creditUrl}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Photo policy: we publish a photograph only when it genuinely depicts this institution —
              never stock photos, never AI images, never a photograph of a different campus. The source
              is credited on every image: either a free licence (CC0 / CC BY / CC BY-SA), or the
              institution&apos;s own official website, in which case copyright remains theirs and we remove
              the image on request.{" "}
              {photoCount > 0
                ? `${photoCount} photograph${photoCount === 1 ? "" : "s"} of this institution ${photoCount === 1 ? "is" : "are"} published on this page, each archived with the page it came from.`
                : "No such photograph is available for this institution yet, so the panels above link to its official media instead."}
            </p>
          </section>

          {/* Courses */}
          <section>
            <H2 id="courses">Courses &amp; Branches</H2>
            {(() => {
              const ps = getProgrammes(c.slug);
              const lc = levelCounts(c.slug);
              return (
                <>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-xl2 bg-navy p-4 text-white shadow-card">
                      <p className="font-heading text-2xl font-extrabold text-lime">{ps.length}</p>
                      <p className="mt-0.5 text-xs text-white/70">Verified programmes</p>
                    </div>
                    {(["UG", "PG", "Integrated"] as const).filter((l) => lc[l]).map((l) => (
                      <div key={l} className="rounded-xl2 border border-line bg-white p-4 shadow-soft">
                        <p className="font-heading text-2xl font-extrabold text-navy">{lc[l]}</p>
                        <p className="mt-0.5 text-xs text-muted">{l === "UG" ? "Undergraduate" : l === "PG" ? "Postgraduate" : "Integrated"}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-3">
                    {ps.slice(0, 6).map((p) => (
                      <Link
                        key={p.slug}
                        href={`/colleges/${c.slug}/courses/${p.slug}`}
                        className="block rounded-xl2 border border-line bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-aqua/40 hover:shadow-card"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-heading text-sm font-bold text-navy">{p.name}</p>
                          <span className="rounded-full border border-aqua/20 bg-aqua-light px-2.5 py-0.5 text-[0.65rem] font-bold text-aqua-dark">{p.level} · {p.duration ?? "—"}</span>
                        </div>
                        {p.branches.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {p.branches.slice(0, 6).map((b) => (
                              <span key={b.slug} className="rounded-full bg-bg px-2.5 py-0.5 text-[0.68rem] font-semibold text-muted">{b.name}</span>
                            ))}
                            {p.branches.length > 6 && <span className="text-[0.68rem] text-muted">+{p.branches.length - 6} more</span>}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/colleges/${c.slug}/courses`}
                    className="group mt-5 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-navy-dark hover:shadow-lift"
                  >
                    Explore all {ps.length} programmes, branches &amp; specialisations
                    <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" />
                  </Link>
                  {c.verification && !c.verification.programmesComplete && (
                    <p className="mt-4 rounded-xl2 border border-lime/40 bg-lime-light/60 p-3.5 text-xs leading-relaxed text-ink/70">
                      Catalogue status: flagship programmes verified; the complete official programme list for
                      this institution is still being researched — more courses will appear as they&apos;re verified.
                    </p>
                  )}
                </>
              );
            })()}
          </section>

          {/* Fees */}
          <section>
            <H2 id="fees">Fee Structure</H2>
            {getProgrammes(c.slug).some((p) => p.annualFee) ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {getProgrammes(c.slug).filter((p) => p.annualFee).map((p) => (
                  <Link key={p.slug} href={`/colleges/${c.slug}/courses/${p.slug}`} className="rounded-xl2 border border-line bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-aqua/40 hover:shadow-card">
                    <p className="text-sm font-bold text-navy">{p.name}</p>
                    <p className="mt-1 font-heading text-lg font-extrabold text-ink">{p.annualFee}<span className="text-xs font-semibold text-muted"> /year</span></p>
                    <p className="text-[0.65rem] uppercase tracking-wide text-muted">
                      {p.feeSource === "official" ? "Official published fee" : "Approximate — aggregator-reported"}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-4 rounded-xl2 border border-dashed border-line bg-white p-4 text-sm leading-relaxed text-muted">
                Fee information not yet verified — confirm with the official admission office. We don&apos;t
                publish guessed figures.
              </p>
            )}
            {c.feesNote && <p className="mt-3 text-xs text-muted">{c.feesNote}</p>}
          </section>

          {/* Placements */}
          <section>
            <H2 id="placements">Placements</H2>
            {c.placements.stats.length ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {c.placements.stats.map((s) => (
                  <div key={s.label} className="rounded-xl2 border border-line border-t-4 border-t-lime bg-white p-4 shadow-soft transition hover:shadow-card">
                    <p className="font-heading text-xl font-extrabold text-navy">{s.value}</p>
                    <p className="text-xs font-semibold text-ink">{s.label}</p>
                    <p className="mt-1 text-[0.65rem] uppercase tracking-wide text-muted">
                      {s.source === "official" ? "University-published" : "NIRF / aggregator-reported"}
                    </p>
                    {s.note && <p className="mt-1 text-xs text-muted">{s.note}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 rounded-xl2 border border-dashed border-line bg-white p-4 text-sm leading-relaxed text-muted">
                This institution does not publish verified placement statistics — we show none rather than
                invent them. Ask the placement cell for the official branch-wise report.
              </p>
            )}
            {c.placements.recruiters.length > 0 && (
              <>
                <h3 className="mt-5 text-sm font-bold text-navy">Recruiters named on official pages</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {c.placements.recruiters.map((r) => (
                    <span key={r} className="rounded-xl2 border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-soft">{r}</span>
                  ))}
                </div>
              </>
            )}
            {c.placements.note && <p className="mt-3 text-xs text-muted">{c.placements.note}</p>}
            <p className="mt-2 text-xs text-muted">
              Individual student achievement cards (photo, name, company, package) will be added only from
              official announcements with republication permission.
            </p>
          </section>

          {/* Facilities */}
          <section>
            <H2 id="facilities">Infrastructure &amp; Facilities</H2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {c.facilities.map((f) => (
                <li key={f} className="flex items-start gap-2 rounded-xl2 border border-line bg-white p-3.5 text-sm leading-relaxed text-ink/85 shadow-soft transition hover:border-aqua/40">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-aqua-dark" /> {f}
                </li>
              ))}
            </ul>
            <PhotoStrip photos={inSlot("facilities")} />
          </section>

          {/* Hostel */}
          <section>
            <H2 id="hostel">Hostel</H2>
            {c.hostel.available ? (
              <div className="mt-4 rounded-xl2 border border-line bg-white p-5 shadow-soft">
                {c.hostel.fees && <p className="font-heading text-lg font-extrabold text-navy">{c.hostel.fees}</p>}
                <p className="mt-2 text-sm leading-relaxed text-ink/85">{c.hostel.detail}</p>
                <PhotoStrip photos={inSlot("hostel")} />
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">Hostel availability not verified for this institution.</p>
            )}
          </section>

          {/* Campus life */}
          <section>
            <H2 id="campus-life">Campus Life</H2>
            {c.campusLife?.length ? (
              <ul className="mt-4 space-y-2.5">
                {c.campusLife.map((x) => (
                  <li key={x} className="rounded-xl2 border border-lime/30 bg-lime-light/50 p-3.5 text-sm leading-relaxed text-ink/85">{x}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted">
                See the institution&apos;s official social channels (linked above) for fests, clubs and recent
                student activities — campus-life details will be added as they&apos;re verified.
              </p>
            )}
            <PhotoStrip photos={inSlot("campus-life")} />
            {c.socials.instagram && (
              <a href={c.socials.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-bold text-navy shadow-soft transition hover:border-aqua hover:text-aqua-dark">
                <Camera className="h-3.5 w-3.5" /> Recent highlights on official Instagram <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </section>

          {/* Admissions */}
          <section>
            <H2 id="admissions">Admission Process</H2>
            {c.admissionProcess?.length ? (
              <ol className="mt-4 space-y-3">
                {c.admissionProcess.map((s, i) => (
                  <li key={s} className="flex gap-3 rounded-xl2 border border-line bg-white p-4 text-sm leading-relaxed text-ink/85 shadow-soft">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime font-heading text-xs font-extrabold text-navy">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-3 text-sm text-muted">
                Admission routes vary by programme (JEE/NEET/CUET/state counselling or institute process) —
                check the official website or ask us on WhatsApp for the current cycle.
              </p>
            )}
            {c.scholarships?.length ? (
              <>
                <h3 className="mt-6 text-sm font-bold text-navy">Scholarships</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {c.scholarships.map((s) => (
                    <span key={s} className="rounded-full border border-lime/40 bg-lime-light px-3 py-1.5 text-xs font-semibold text-navy">{s}</span>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted">Confirm current scholarship terms with the admission office.</p>
              </>
            ) : null}
          </section>

          {/* Honesty block */}
          <section className="rounded-xl2 border border-line bg-white p-5 text-xs leading-relaxed text-muted shadow-soft">
            <p className="font-heading text-sm font-bold text-navy">Transparency</p>
            <p className="mt-1">
              Researched from {c.website} and official social channels · Last verified {c.lastVerified} ·
              CampusRaahi is an independent platform, not the official website of {c.shortName}.
              {c.featured && " This institution has a paid/partnered featured placement — the label is always shown and facts are unaffected."}
            </p>
            {c.dataGaps?.length ? (
              <p className="mt-2"><b>Not yet verified:</b> {c.dataGaps.join(" · ")}</p>
            ) : null}
            <p className="mt-2">
              Spotted an error?{" "}
              <a className="font-semibold text-navy underline" href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi! Correction for ${c.shortName} page on CampusRaahi.in: `)}`} target="_blank" rel="noopener noreferrer">
                Report a correction on WhatsApp
              </a>.
            </p>
          </section>

          {/* Similar */}
          {similar.length > 0 && (
            <section>
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Similar Institutions</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {similar.map((s) => (
                  <Link key={s.slug} href={`/colleges/${s.slug}`} className="rounded-xl2 border border-line bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-aqua/40 hover:shadow-card">
                    <p className="font-heading text-sm font-bold text-navy">{s.shortName}</p>
                    <p className="mt-1 text-xs text-muted">{s.city} · {s.type}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-36 lg:self-start">
          <div className="rounded-xl2 border border-line bg-white p-5 text-sm shadow-card">
            <p className="font-heading font-bold text-navy">At a glance</p>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between gap-3"><dt className="text-muted">Type</dt><dd className="font-semibold text-right">{c.type}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">District</dt><dd className="font-semibold text-right">{c.district}</dd></div>
              {c.established && <div className="flex justify-between gap-3"><dt className="text-muted">Since</dt><dd className="font-semibold text-right">{c.established}</dd></div>}
              {c.naac && <div className="flex justify-between gap-3"><dt className="text-muted">NAAC</dt><dd className="font-semibold text-right">{c.naac}</dd></div>}
              <div className="flex justify-between gap-3"><dt className="text-muted">Hostel</dt><dd className="font-semibold text-right">{c.hostel.available ? "Available" : "Not verified"}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Last verified</dt><dd className="font-semibold text-right">{c.lastVerified}</dd></div>
            </dl>
            <a href={c.website} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-1.5 rounded-full border border-navy px-4 py-2 text-xs font-bold text-navy transition hover:bg-navy hover:text-white">
              Official website <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <SupportCard context={`${c.shortName} admissions`} />
        </aside>
      </div>
    </>
  );
}
