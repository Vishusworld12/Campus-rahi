import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="font-heading text-6xl font-extrabold text-lime">404</p>
      <h1 className="mt-3 font-heading text-2xl font-extrabold text-navy">This page took a wrong turn on the journey</h1>
      <p className="mt-2 text-sm text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white">Go Home</Link>
        <Link href="/colleges" className="rounded-full border border-line bg-white px-6 py-3 text-sm font-bold text-navy">Explore Colleges</Link>
      </div>
    </div>
  );
}
