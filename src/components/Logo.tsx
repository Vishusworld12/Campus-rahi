import { SITE } from "@/lib/site";

/**
 * SVG recreation of the approved CampusRaahi logo:
 * graduation cap + mountain peaks + curved green journey path,
 * lowercase wordmark with "raahi." in brand lime, tagline beneath.
 * Raster reference lives at /design/brand-reference.png (not served).
 */
export function LogoIcon({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 60" className={className} aria-hidden="true">
      {/* Mountain peaks */}
      <path d="M14 40 L28 20 L37 32 L45 22 L58 40 Z" fill="currentColor" opacity="0.9" />
      <path d="M28 20 L33 27 L30 31 Z" fill="#fff" opacity="0.35" />
      {/* Graduation cap */}
      <polygon points="36,2 66,12 36,22 6,12" fill="currentColor" />
      <path d="M20 16 L20 25 Q36 33 52 25 L52 16 L36 22 Z" fill="currentColor" opacity="0.92" />
      <line x1="10" y1="14" x2="10" y2="27" stroke="#B4E51A" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8 27 h4 l-0.6 7 h-2.8 Z" fill="#B4E51A" />
      {/* Curved green journey path */}
      <path
        d="M4 58 C 20 56, 18 46, 30 44 C 44 41, 50 38, 60 40"
        fill="none"
        stroke="#B4E51A"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  onDark = false,
  withTagline = true,
  className = "",
}: {
  onDark?: boolean;
  withTagline?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoIcon className={`h-9 w-auto shrink-0 ${onDark ? "text-white" : "text-navy"}`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[1.35rem] font-extrabold tracking-tight ${onDark ? "text-white" : "text-navy"}`}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          campus<span className="text-lime brightness-90">raahi</span>
          <span className="text-lime brightness-90">.</span>
        </span>
        {withTagline && (
          <span className={`mt-1 text-[0.6rem] font-semibold tracking-wide ${onDark ? "text-white/70" : "text-muted"}`}>
            — {SITE.tagline} —
          </span>
        )}
      </span>
    </span>
  );
}
