"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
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
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
            <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.06a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.07.89.9-2.99-.2-.31a8.14 8.14 0 1 1 6.8 3.72Zm4.46-6.07c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02 0 1.19.87 2.34.99 2.5.12.16 1.71 2.6 4.14 3.65.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.05.14-1.16-.06-.1-.22-.16-.46-.28Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
