import Image from "next/image";
import { WaGlyph } from "./WaGlyph";
import { SITE } from "@/lib/site";
import { waLink } from "@/lib/wa";

/**
 * Compact, secondary admission-support card.
 * Appears in college-page sidebars, near the bottom of the homepage, and on About.
 * Deliberately small: no banners, no testimonials, no unsupported claims.
 */
export function SupportCard({ context }: { context?: string }) {
  const msg = context
    ? `Hi! I need guidance about ${context}. — via CampusRaahi.in`
    : "Hi! I'm confused about courses, eligibility or admissions and would like personalised guidance. — via CampusRaahi.in";

  return (
    <aside className="rounded-2xl border border-line bg-white p-5" aria-label="Admission support">
      <div className="flex items-center gap-3">
        <Image
          src={SITE.consultant.photo}
          alt={`${SITE.consultant.name}, ${SITE.consultant.role}`}
          width={52}
          height={52}
          className="h-13 w-13 rounded-full border-2 border-lime object-cover object-top"
        />
        <div>
          <p className="font-heading text-sm font-bold text-navy">{SITE.consultant.name}</p>
          <p className="text-xs text-muted">{SITE.consultant.role}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink">
        Confused about courses, eligibility or admissions? Get personalised guidance on WhatsApp.
      </p>
      <a
        href={waLink(msg)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-2 rounded-full bg-wa px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-110"
      >
        <WaGlyph /> Chat on WhatsApp
      </a>
      <p className="mt-2 text-center text-[0.65rem] text-muted">Free for students · text chat only</p>
    </aside>
  );
}
