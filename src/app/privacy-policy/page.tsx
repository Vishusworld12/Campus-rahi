import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CampusRaahi handles your information — minimal, local-only, no tracking, no lead database.",
  alternates: { canonical: "/privacy-policy" },
};

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-9 font-heading text-lg font-extrabold tracking-tight text-navy">{children}</h2>
);

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Privacy"
        title="Privacy Policy"
        sub="No accounts, no registration, no analytics profiling and no lead database — you can browse every page of CampusRaahi anonymously."
      />
      <div className="mx-auto max-w-3xl px-5 py-12 text-sm leading-relaxed text-ink/85">
        <p className="text-xs text-muted">Last updated: {SITE.lastVerified}</p>

      <H>What we collect — almost nothing</H>
      <p>
        {SITE.name} has no accounts, no registration, no analytics-based profiling and no lead
        database. You can browse every page anonymously.
      </p>

      <H>On-device preferences</H>
      <p>
        Your shortlist, comparison selections and recent searches are stored only in your own
        browser (localStorage) so they survive page reloads. They never leave your device, and you
        can clear them anytime via your browser&apos;s site-data settings. Enquiry-form details are kept
        only in memory for your current visit so you don&apos;t retype them — they are never written to
        persistent storage.
      </p>

      <H>WhatsApp enquiries</H>
      <p>
        If you choose to contact us, the site opens WhatsApp with a prefilled message that you
        review and send yourself. Only what you send reaches our admission support
        ({SITE.consultant.name}), and it is used solely to guide you. We don&apos;t sell your details,
        send bulk messages, or share your information with any college without telling you.
        WhatsApp itself is governed by WhatsApp&apos;s terms and privacy policy.
      </p>

      <H>Students under 18</H>
      <p>
        The enquiry form asks under-18 students to confirm a parent/guardian knows about and
        consents to the enquiry. Parents can message us anytime to have a minor&apos;s conversation
        deleted.
      </p>

      <H>Third-party links</H>
      <p>
        College profiles link to official university websites, galleries and social channels —
        each has its own privacy policy.
      </p>

      <H>Corrections & deletion</H>
      <p>
        To correct or delete anything you&apos;ve shared with us, message +91 99057 53056 on WhatsApp
        and we&apos;ll do it promptly.
      </p>
      </div>
    </>
  );
}
