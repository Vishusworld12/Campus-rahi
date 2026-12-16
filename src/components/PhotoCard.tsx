import Image from "next/image";
import { Camera, ExternalLink } from "lucide-react";

/**
 * Campus media slot.
 *
 * CampusRaahi publishes a photograph only when it genuinely depicts the
 * institution it is captioned with. Three sources qualify: an authorisation
 * from the institution, a free licence such as CC BY / CC0, or the
 * institution's own official website (copyright stays with them; we credit and
 * link back, and remove on request). Pass `src` only in those cases, and always
 * pass `credit` so the source is visible on the image.
 *
 * With no `src` the slot renders a designed identity panel — a monogram on a
 * gradient derived from the institution's own name — plus a link to the
 * institution's official media. It is never dressed up to look like a photo.
 */

const GRADIENTS = ["grad-navy", "grad-aqua", "grad-dusk", "grad-teal", "grad-plum", "grad-lime"] as const;

/** Stable per-institution gradient, so a college always looks the same. */
function pickGradient(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return GRADIENTS[h % GRADIENTS.length];
}

const SKIP = new Set(["of", "the", "and", "for", "in", "at", "to", "de"]);

function monogram(name: string) {
  const words = name
    .replace(/[(),.]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !SKIP.has(w.toLowerCase()));
  return words.slice(0, 3).map((w) => w[0]!.toUpperCase()).join("");
}

export function PhotoCard({
  title,
  sourceLabel,
  sourceUrl,
  tall = false,
  src,
  alt,
  credit,
  creditUrl,
}: {
  title: string;
  sourceLabel: string;
  sourceUrl: string;
  tall?: boolean;
  /** Only set for authorised or freely licensed imagery of this institution. */
  src?: string;
  alt?: string;
  /** Attribution text required by the licence, e.g. "Photo: A. Sharma / CC BY-SA 4.0". */
  credit?: string;
  creditUrl?: string;
}) {
  const h = tall ? "min-h-64" : "min-h-44";

  if (src) {
    return (
      <figure className={`relative overflow-hidden rounded-xl3 ${h}`}>
        <Image
          src={src}
          alt={alt ?? `${title} campus`}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover"
        />
        {/* The slot's own label, so a photograph is never unexplained. */}
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-3 pb-2.5 pt-8 text-white">
          <span className="block text-xs font-bold leading-tight">{title}</span>
          {credit && (
            <span className="mt-0.5 block text-[0.6rem] text-white/80">
              {creditUrl ? (
                <a href={creditUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
                  {credit}
                </a>
              ) : (
                credit
              )}
            </span>
          )}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-xl3 ${pickGradient(title)} ${h} p-6 text-center text-white`}
    >
      {/* soft geometric wash so the panel reads as designed, not as a missing image */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 22%, rgba(255,255,255,.5) 0, transparent 42%), radial-gradient(circle at 82% 78%, rgba(255,255,255,.3) 0, transparent 38%)",
        }}
      />
      <span className="absolute left-3 top-3 rounded-full bg-black/35 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-wider text-white/90">
        Awaiting authorised photo
      </span>

      <span
        aria-hidden="true"
        className="relative font-heading text-4xl font-bold tracking-tight text-white/95 drop-shadow-sm"
      >
        {monogram(title)}
      </span>
      <figcaption className="relative text-sm font-bold">{title}</figcaption>
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25"
      >
        <Camera className="h-3 w-3" aria-hidden="true" />
        See real photos: {sourceLabel} <ExternalLink className="h-3 w-3" />
      </a>
    </figure>
  );
}
