import {
  BookOpen,
  Briefcase,
  Cog,
  Drama,
  DraftingCompass,
  HeartPulse,
  Laptop,
  Microscope,
  Palette,
  Pill,
  Receipt,
  Scale,
  Stethoscope,
  UtensilsCrossed,
  Wheat,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Stream } from "@/data/types";

/**
 * One line-icon per stream, used everywhere a discipline is shown.
 *
 * These replaced the emoji that used to sit in the stream data. Emoji render
 * from the reader's own font, so the same character arrives as a flat glyph on
 * Windows, a 3D one on Android and a missing box on older machines — nothing
 * matched the brand and nothing was predictable. Icons are SVG, so they inherit
 * `currentColor` and scale with the surrounding type.
 *
 * Keyed by `Stream`, so the compiler flags a new stream that has no icon.
 */
export const STREAM_ICONS: Record<Stream, LucideIcon> = {
  engineering: Cog,
  management: Briefcase,
  medical: Stethoscope,
  nursing: HeartPulse,
  pharmacy: Pill,
  law: Scale,
  agriculture: Wheat,
  science: Microscope,
  arts: Drama,
  commerce: Receipt,
  "computer-applications": Laptop,
  design: Palette,
  education: BookOpen,
  architecture: DraftingCompass,
  "hotel-management": UtensilsCrossed,
  diploma: Wrench,
};

/**
 * Decorative by default: the stream name is always written next to the icon,
 * so announcing it again would only make screen readers repeat themselves.
 */
export function StreamIcon({ stream, className = "h-5 w-5" }: { stream: Stream; className?: string }) {
  const Icon = STREAM_ICONS[stream];
  if (!Icon) return null;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
