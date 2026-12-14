import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Disclaimer",
  description: "Terms of use and disclaimer for CampusRaahi — an independent education discovery platform for Uttarakhand.",
  alternates: { canonical: "/terms-and-conditions" },
};

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-9 font-heading text-lg font-extrabold tracking-tight text-navy">{children}</h2>
);

export default function TermsPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Legal"
        title="Terms & Disclaimer"
        sub="CampusRaahi is an independent education discovery platform for Uttarakhand — not the official website of any university, college or government body."
      />
      <div className="mx-auto max-w-3xl px-5 py-12 text-sm leading-relaxed text-ink/85">
        <p className="text-xs text-muted">Last updated: {SITE.lastVerified}</p>

      <H>Who we are</H>
      <p>
        {SITE.name} ({SITE.domain.replace("https://", "")}) is an independent education discovery
        platform for Uttarakhand, with admission support provided by {SITE.consultant.name}. We are
        <b> not</b> the official website of any university or college and are not affiliated with any
        government body.
      </p>

      <H>Information accuracy</H>
      <p>
        College information is researched from official institutional websites, official social
        media, NIRF and regulatory sources, and carries a last-verified date. Details change every
        academic cycle — always confirm final fees, eligibility, seats, recognition and deadlines
        with the official admission office. {SITE.name} is not liable for decisions made solely on
        the basis of information on this site. Figures that institutions self-report (placement
        percentages, packages, accreditation claims) are labelled as such.
      </p>

      <H>Featured / promoted listings</H>
      <p>
        Listings marked &quot;Featured&quot; or &quot;Promoted&quot; (currently Shivalik University, Dehradun) are paid
        or partnered placements. The label is always displayed, promotion never alters factual
        content, and we make no academic ranking claims on behalf of any promoted institution.
      </p>

      <H>Intellectual property & photography</H>
      <p>
        All college names, logos, photographs and trademarks belong to their respective
        institutions. We publish campus photographs only with authorisation; until then we link to
        official galleries and social channels. The CampusRaahi name, logo and original content
        belong to CampusRaahi.
      </p>

      <H>Acceptable use & our promises</H>
      <p>
        Don&apos;t submit false enquiry details or scrape content for misleading republication. In
        return: counselling is free for students, we never ask students to pay CampusRaahi for
        admission, we run no calling campaigns (text-only WhatsApp, started by you), and we never
        use fake statistics, fabricated reviews, guaranteed-admission claims or false urgency.
      </p>

      <H>Contact</H>
      <p>
        Questions or corrections: WhatsApp +91 99057 53056 (text only), or see the{" "}
        <Link href="/about" className="font-semibold text-navy underline">About page</Link>.
      </p>
      </div>
    </>
  );
}
