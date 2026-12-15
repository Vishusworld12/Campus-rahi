"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import { WaGlyph } from "./WaGlyph";
import { SITE } from "@/lib/site";
import { waLink } from "@/lib/wa";

const QUICK_OPTIONS = [
  { label: "College Information", msg: "Hi! I'd like information about colleges in Uttarakhand." },
  { label: "Courses & Eligibility", msg: "Hi! I'd like to understand courses and eligibility for admissions in Uttarakhand." },
  { label: "Fees & Scholarships", msg: "Hi! I'd like to know about fees and scholarships for colleges in Uttarakhand." },
  { label: "Hostel Facilities", msg: "Hi! I'd like to know about hostel facilities in Uttarakhand colleges." },
  { label: "Placement Information", msg: "Hi! I'd like to know about placements in Uttarakhand colleges." },
  { label: "Shivalik University Admission", msg: "Hi! I'd like guidance about admission to Shivalik University, Dehradun." },
];

/**
 * Global floating WhatsApp widget.
 * - Text chat only (strict no-calling policy)
 * - Never auto-opens; no fake online status or response-time claims
 * - `context` (e.g. a college or course name) is appended to every quick option
 */
export function WhatsAppWidget({ context }: { context?: string }) {
  const [open, setOpen] = useState(false);

  const withContext = (msg: string) =>
    context ? `${msg} (Regarding: ${context}) — via CampusRaahi.in` : `${msg} — via CampusRaahi.in`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 overflow-hidden rounded-2xl border border-line bg-white shadow-2xl" role="dialog" aria-label="WhatsApp help">
          <div className="flex items-center gap-3 bg-navy p-4 text-white">
            <Image
              src={SITE.consultant.photo}
              alt={`${SITE.consultant.name}, ${SITE.consultant.role}`}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border-2 border-lime object-cover object-top"
            />
            <div className="flex-1 leading-tight">
              <p className="text-sm font-bold">{SITE.consultant.name}</p>
              <p className="text-xs text-white/70">{SITE.consultant.role} · WhatsApp text chat</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat panel" className="rounded-full p-1 hover:bg-white/10">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-4">
            <p className="rounded-xl rounded-tl-none bg-bg p-3 text-sm text-ink">
              Hi! Need help choosing a college, understanding fees, or exploring courses? We&apos;re here to help.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {QUICK_OPTIONS.map((o) => (
                <a
                  key={o.label}
                  href={waLink(withContext(o.msg))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-wa/40 px-4 py-2 text-center text-sm font-semibold text-navy transition hover:bg-wa hover:text-white"
                >
                  {o.label}
                </a>
              ))}
            </div>
            <p className="mt-3 text-center text-[0.65rem] text-muted">
              Opens WhatsApp with a prefilled message you can edit before sending.
            </p>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close WhatsApp help" : "Open WhatsApp help"}
        className={`flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-card transition hover:scale-105 ${open ? "" : "wa-pulse"}`}
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <WaGlyph className="h-7 w-7" />
        )}
      </button>
    </div>
  );
}
