import Link from "next/link";
import { Logo } from "./Logo";
import { WaGlyph } from "./WaGlyph";
import { SITE } from "@/lib/site";
import { waLink } from "@/lib/wa";

const col = "flex flex-col gap-2 text-sm text-white/70";
const link = "transition hover:text-lime";

export function Footer() {
  return (
    <footer className="mt-20 bg-navy-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo onDark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            {SITE.name} is an independent student-first discovery platform for private colleges
            and universities across Uttarakhand. We research every institution from official
            sources and label everything we can&apos;t verify yet.
          </p>
          <a
            href={waLink("Hi! I have a question about CampusRaahi.in.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2 text-sm font-bold text-white transition hover:brightness-110"
          >
            <WaGlyph /> WhatsApp Support
          </a>
        </div>

        <nav className={col} aria-label="Explore">
          <h4 className="mb-1 font-heading text-sm font-bold uppercase tracking-wider text-white">Explore</h4>
          <Link className={link} href="/colleges">All Private Colleges</Link>
          <Link className={link} href="/universities">Private Universities</Link>
          <Link className={link} href="/courses">All Courses</Link>
          <Link className={link} href="/compare">Compare Colleges</Link>
          <Link className={link} href="/college-finder">College Finder</Link>
          <Link className={link} href="/shortlist">My Shortlist</Link>
        </nav>

        <nav className={col} aria-label="Popular districts">
          <h4 className="mb-1 font-heading text-sm font-bold uppercase tracking-wider text-white">Districts</h4>
          <Link className={link} href="/districts/dehradun">Dehradun</Link>
          <Link className={link} href="/districts/haridwar">Haridwar (Roorkee)</Link>
          <Link className={link} href="/districts/nainital">Nainital</Link>
          <Link className={link} href="/districts/udham-singh-nagar">Udham Singh Nagar</Link>
          <Link className={link} href="/districts/almora">Almora</Link>
        </nav>

        <nav className={col} aria-label="Resources and legal">
          <h4 className="mb-1 font-heading text-sm font-bold uppercase tracking-wider text-white">Resources</h4>
          <Link className={link} href="/admissions">Admission Guide</Link>
          <Link className={link} href="/scholarships">Scholarships</Link>
          <Link className={link} href="/about">About CampusRaahi</Link>
          <a className={link} href={waLink("Hi! I'd like to report a correction on CampusRaahi.in. Page: … Correction: …")} target="_blank" rel="noopener noreferrer">
            Report a Correction
          </a>
          <Link className={link} href="/privacy-policy">Privacy Policy</Link>
          <Link className={link} href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <Link className={link} href="/disclaimer">Disclaimer</Link>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-5 text-xs text-white/50">
          <span>© 2026 {SITE.name} ({SITE.domain.replace("https://", "")}). All rights reserved.</span>
          <span>
            Independent platform listing private institutions only — not the official website of
            any university. Details last verified {SITE.lastVerified}; always confirm with
            official admission offices.
          </span>
        </div>
      </div>
    </footer>
  );
}
