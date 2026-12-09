import { Camera, ExternalLink } from "lucide-react";

/**
 * Honest media placeholder: CampusRaahi publishes only genuine, authorised
 * photographs of the correct institution. Until authorisation is confirmed,
 * each slot links to the institution's official media source.
 */
export function PhotoCard({
  title,
  sourceLabel,
  sourceUrl,
  tall = false,
  tone = "navy",
}: {
  title: string;
  sourceLabel: string;
  sourceUrl: string;
  tall?: boolean;
  tone?: "navy" | "deep" | "lime";
}) {
  const bg =
    tone === "deep"
      ? "from-navy-dark to-navy"
      : tone === "lime"
        ? "from-navy to-[#1d3a63]"
        : "from-navy to-[#16407a]";
  return (
    <figure
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-br ${bg} p-6 text-center text-white ${tall ? "min-h-64" : "min-h-44"}`}
    >
      <span className="absolute left-3 top-3 rounded-full bg-black/35 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wider text-lime">
        Awaiting authorised photo
      </span>
      <Camera className="h-7 w-7 text-lime" aria-hidden="true" />
      <figcaption className="text-sm font-bold">{title}</figcaption>
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs font-semibold text-lime underline-offset-2 hover:underline"
      >
        See real photos: {sourceLabel} <ExternalLink className="h-3 w-3" />
      </a>
    </figure>
  );
}
