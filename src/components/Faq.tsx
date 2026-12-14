"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function Faq({ items }: { items: ReadonlyArray<{ q: string; a: string }> }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line overflow-hidden rounded-xl2 border border-line bg-white shadow-soft">
      {items.map((f, i) => (
        <div key={f.q}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-bg/60"
          >
            <span className="font-heading text-sm font-bold text-navy">{f.q}</span>
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open === i ? "rotate-180 text-aqua-dark" : "text-muted"}`} />
          </button>
          {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-ink/80">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
