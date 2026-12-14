import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "CampusRaahi disclaimer — independent platform, information accuracy, promoted listings and photo policy.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Legal"
        title="Disclaimer"
        sub="What we verify, what we label, and where our information stops — including promoted listings and our campus-photo policy."
      />
      <div className="mx-auto max-w-3xl px-5 py-12 text-sm leading-relaxed text-ink/85">
        <p className="text-xs text-muted">Last updated: {SITE.lastVerified}</p>

      <ul className="mt-6 space-y-4">
        <li><b>Independent platform.</b> {SITE.name} is not the official website of any college or university and is not affiliated with any government body. All college names, logos and trademarks belong to their respective institutions.</li>
        <li><b>Private institutions only.</b> This platform covers privately owned/managed institutions by editorial scope. The absence of a government institution is a scope decision, not a quality judgement.</li>
        <li><b>Information accuracy.</b> Details are researched from official sources and carry last-verified dates, but fees, seats, recognition and deadlines change every cycle. Always confirm with the official admission office before acting. Self-reported institutional claims (placement rates, packages, accreditations) are labelled as such.</li>
        <li><b>Promoted listings.</b> Institutions marked &quot;Featured&quot;/&quot;Promoted&quot; (currently Shivalik University, Dehradun) have paid or partnered placement. Labels are always shown; facts are never altered; no ranking claims are made.</li>
        <li>
          <b>Photography.</b> Every campus photograph on this site genuinely depicts the institution
          it is captioned with — we never use stock images, AI-generated images, or a photograph of a
          different campus. Images come from one of two places, and the source is credited on each
          image: a free licence such as CC BY-SA, or the institution&apos;s own official website.
          Copyright in the latter remains with the institution; we publish it to describe that
          institution, we credit and link back to them, and we will remove any image at the request
          of its owner — write to us and it goes the same day. Where we have no qualifying image, the
          slot shows a labelled placeholder linking to the institution&apos;s own gallery rather than a
          stand-in picture.
        </li>
        <li><b>No guarantees.</b> {SITE.name} does not guarantee admission, scholarships or placement outcomes, and never charges students for guidance.</li>
      </ul>

      <p className="mt-8 text-xs text-muted">
        See also the <Link href="/terms-and-conditions" className="font-semibold text-navy underline">Terms &amp; Conditions</Link> and{" "}
        <Link href="/privacy-policy" className="font-semibold text-navy underline">Privacy Policy</Link>.
      </p>
      </div>
    </>
  );
}
