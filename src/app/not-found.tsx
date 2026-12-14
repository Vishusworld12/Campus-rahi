import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-xl3 bg-lime-light" aria-hidden="true">
        <Compass className="h-8 w-8 text-navy" />
      </span>
      <p className="mt-6 font-heading text-6xl font-extrabold tracking-tight text-lime">404</p>
      <h1 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy">
        This page took a wrong turn on the journey
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white shadow-card transition hover:bg-navy-dark">
          Go Home
        </Link>
        <Link href="/colleges" className="rounded-full border border-line bg-white px-6 py-3 text-sm font-bold text-navy shadow-soft transition hover:border-aqua hover:text-aqua-dark">
          Explore Colleges
        </Link>
      </div>
    </div>
  );
}
