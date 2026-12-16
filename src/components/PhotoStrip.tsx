import Image from "next/image";
import type { CollegePhoto } from "@/data/types";

/**
 * A row of verified photographs belonging to one section of a college page.
 *
 * Same rules as PhotoCard: every frame genuinely depicts this institution, and
 * the source is named on the image. Most of these come from the institution's
 * own website, where copyright stays with them — so the credit links back to
 * the exact page the image was published on, and we take it down on request.
 *
 * Renders nothing when a section has no photographs, so a college without
 * imagery simply keeps its text rather than showing an empty frame.
 */
export function PhotoStrip({ photos }: { photos: CollegePhoto[] }) {
  if (!photos.length) return null;

  return (
    <div className={`mt-4 grid gap-3 ${photos.length === 1 ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}>
      {photos.map((p) => (
        <figure key={p.src} className="overflow-hidden rounded-xl2 border border-line bg-white shadow-soft">
          <div className="relative aspect-[16/10]">
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(max-width: 640px) 100vw, 400px"
              className="object-cover"
            />
          </div>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 px-3.5 py-2.5">
            {p.caption && <span className="text-xs font-bold text-navy">{p.caption}</span>}
            {p.credit && (
              <span className="text-[0.6rem] leading-snug text-muted">
                {p.creditUrl ? (
                  <a href={p.creditUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
                    {p.credit}
                  </a>
                ) : (
                  p.credit
                )}
              </span>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
