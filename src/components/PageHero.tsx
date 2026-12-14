import Image from "next/image";
import Link from "next/link";

/**
 * Shared hero band for interior pages.
 *
 * By default the background is a deliberate gradient/colour wash — never a
 * photograph standing in for one. A real photograph appears only when `image`
 * is passed, which callers do only for imagery whose licence has been verified
 * and whose credit is rendered over it.
 */
/**
 * The aqua/lime wash used behind every hero band. Exported so the few heroes
 * that cannot use `PageHero` (the college detail page) stay in step with it
 * instead of carrying their own copy of the gradient.
 */
export const HERO_WASH =
  "radial-gradient(55% 55% at 80% 15%, rgba(31,195,224,0.18), transparent 70%), radial-gradient(45% 45% at 10% 90%, rgba(180,229,26,0.12), transparent 70%)";

export function PageHero({
  eyebrow,
  title,
  crumbLabel,
  sub,
  crumbs = [],
  children,
  compact = false,
  image,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  /** Last breadcrumb. Required when `title` is not a plain string. */
  crumbLabel?: string;
  sub?: React.ReactNode;
  /** Intermediate breadcrumbs — "Home" is always prepended, the title is the last crumb. */
  crumbs?: { label: string; href: string }[];
  children?: React.ReactNode;
  compact?: boolean;
  /** Verified, licensed photograph for the band background. */
  image?: { src: string; alt: string; credit: string; creditUrl: string };
}) {
  return (
    <section className="relative overflow-hidden bg-navy-dark text-white">
      {image && (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/85 to-navy-dark/40" />
        </>
      )}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${image ? "opacity-25" : "opacity-45"}`}
        style={{ background: HERO_WASH }}
      />
      <div className={`relative mx-auto max-w-7xl px-5 ${compact ? "py-10" : "py-14"}`}>
        <nav className="text-xs text-white/45" aria-label="Breadcrumb">
          <Link href="/" className="transition hover:text-lime">Home</Link>
          {crumbs.map((cr) => (
            <span key={cr.href}>
              {" / "}
              <Link href={cr.href} className="transition hover:text-lime">{cr.label}</Link>
            </span>
          ))}
          {(crumbLabel ?? (typeof title === "string" ? title : null)) && (
            <span className="text-white/70">{" / "}{crumbLabel ?? (title as string)}</span>
          )}
        </nav>

        {eyebrow && (
          <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-lime">{eyebrow}</p>
        )}
        <h1 className="mt-2 max-w-3xl font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          {title}
        </h1>
        {sub && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">{sub}</p>}
        {children && <div className="mt-6">{children}</div>}

        {image && (
          <p className="mt-6 text-[0.65rem] text-white/45">
            Photo:{" "}
            <a href={image.creditUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-white/70 hover:underline">
              {image.credit}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

/** Centred section heading used across the marketing-style sections. */
export function SectionHead({
  eyebrow,
  title,
  sub,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
}) {
  const centred = align === "center";
  return (
    <div className={`mb-8 max-w-2xl ${centred ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-navy/60">{eyebrow}</p>
      )}
      <h2 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-navy">{title}</h2>
      {sub && <p className="mt-2 text-sm leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}

/** Smaller sub-heading for inside a page section. */
export function SubHead({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="scroll-mt-32 font-heading text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
      {children}
    </h2>
  );
}
