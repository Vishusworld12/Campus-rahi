"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { COLLEGES } from "@/data/colleges";
import { COURSES } from "@/data/courses";
import { useStore } from "@/lib/store";
import { buildEnquiryMessage, type EnquiryData } from "@/lib/wa";
import { SITE } from "@/lib/site";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  mobile: z.string().regex(/^[0-9+\-\s]{10,15}$/, "Enter a valid 10-digit mobile number"),
  guardianName: z.string().optional(),
  state: z.string().optional(),
  city: z.string().optional(),
  address: z.string().optional(),
  qualification: z.string().optional(),
  percentage: z.string().optional(),
  college: z.string().optional(),
  course: z.string().optional(),
  branch: z.string().optional(),
  session: z.string().optional(),
  message: z.string().optional(),
  minorConsent: z.boolean().optional(),
  isMinor: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

const field = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-navy/50";
const label = "mb-1 block text-xs font-bold text-navy";

/**
 * Optional one-time enquiry form. Entered details persist only in in-memory
 * session state (StoreProvider) so students never retype them while browsing.
 * Submission = preview + consent + official WhatsApp Click-to-Chat. No backend.
 */
export function EnquiryForm({ defaultCollege, defaultCourse }: { defaultCollege?: string; defaultCourse?: string }) {
  const { enquiry, setEnquiry, clearEnquiry } = useStore();
  const [preview, setPreview] = useState<string | null>(null);
  const [opened, setOpened] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      ...enquiry,
      college: enquiry.college ?? defaultCollege ?? "",
      course: enquiry.course ?? defaultCourse ?? "",
      session: enquiry.session ?? "2026-27",
    },
  });

  const isMinor = watch("isMinor");

  const onSubmit = (d: FormData) => {
    const data: EnquiryData = d;
    setEnquiry(data); // session-only, so the student never retypes
    setPreview(buildEnquiryMessage(data));
    setOpened(false);
  };

  const sendToWhatsApp = () => {
    if (!preview) return;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(preview)}`, "_blank", "noopener");
    setOpened(true);
  };

  return (
    <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
      <h3 className="font-heading text-xl font-bold text-navy">Optional: Request Personalised Guidance</h3>
      <p className="mt-1 text-sm text-muted">
        Every college page, fee table and comparison on CampusRaahi is open without this form.
        Fill it only if you&apos;d like {SITE.consultant.name} to guide you personally on WhatsApp.
        Only name and mobile are required.
      </p>

      {preview === null ? (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="eq-name">Full name *</label>
            <input id="eq-name" {...register("name")} className={field} placeholder="Your full name" />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
          </div>
          <div>
            <label className={label} htmlFor="eq-mobile">Mobile number *</label>
            <input id="eq-mobile" {...register("mobile")} className={field} placeholder="10-digit mobile" inputMode="tel" />
            {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile.message}</p>}
          </div>
          <div>
            <label className={label} htmlFor="eq-guardian">Father&apos;s / Guardian&apos;s name (optional)</label>
            <input id="eq-guardian" {...register("guardianName")} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="eq-qual">Highest qualification</label>
            <select id="eq-qual" {...register("qualification")} className={field}>
              <option value="">Select…</option>
              <option>10th pass</option>
              <option>12th appearing</option>
              <option>12th pass</option>
              <option>Diploma</option>
              <option>Graduate</option>
            </select>
          </div>
          <div>
            <label className={label} htmlFor="eq-pct">Marks / percentage</label>
            <input id="eq-pct" {...register("percentage")} className={field} placeholder="e.g. 78%" />
          </div>
          <div>
            <label className={label} htmlFor="eq-state">State</label>
            <input id="eq-state" {...register("state")} className={field} placeholder="e.g. Uttarakhand" />
          </div>
          <div>
            <label className={label} htmlFor="eq-city">City</label>
            <input id="eq-city" {...register("city")} className={field} placeholder="e.g. Haldwani" />
          </div>
          <div className="sm:col-span-2">
            <label className={label} htmlFor="eq-addr">Address (optional)</label>
            <input id="eq-addr" {...register("address")} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="eq-college">Interested college</label>
            <select id="eq-college" {...register("college")} className={field}>
              <option value="">Not sure yet</option>
              {COLLEGES.map((c) => (
                <option key={c.slug} value={c.shortName}>{c.shortName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="eq-course">Interested course</label>
            <select id="eq-course" {...register("course")} className={field}>
              <option value="">Not sure yet</option>
              {COURSES.map((c) => (
                <option key={c.slug} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="eq-branch">Preferred branch</label>
            <input id="eq-branch" {...register("branch")} className={field} placeholder="e.g. CSE (AI & ML)" />
          </div>
          <div>
            <label className={label} htmlFor="eq-session">Admission session</label>
            <select id="eq-session" {...register("session")} className={field}>
              <option>2026-27</option>
              <option>2027-28</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={label} htmlFor="eq-msg">Additional questions</label>
            <textarea id="eq-msg" {...register("message")} className={field} rows={3} placeholder="Anything specific you want to ask?" />
          </div>

          <div className="sm:col-span-2 flex flex-col gap-2 rounded-xl bg-bg p-3 text-xs text-muted">
            <label className="flex items-start gap-2">
              <input type="checkbox" {...register("isMinor")} className="mt-0.5" />
              I am below 18 years of age
            </label>
            {isMinor && (
              <label className="flex items-start gap-2">
                <input type="checkbox" {...register("minorConsent")} className="mt-0.5" />
                My parent/guardian knows about and consents to this enquiry being sent on my behalf.
              </label>
            )}
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={Boolean(isMinor) && !watch("minorConsent")}
              className="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              Preview WhatsApp Message
            </button>
            <button
              type="button"
              onClick={() => { clearEnquiry(); reset({ name: "", mobile: "", session: "2026-27" }); }}
              className="text-sm font-semibold text-muted underline-offset-2 hover:underline"
            >
              Clear details
            </button>
            <span className="text-xs text-muted">Nothing is sent or stored until you review and press Send in WhatsApp.</span>
          </div>
        </form>
      ) : (
        <div className="mt-5">
          <p className="text-sm font-bold text-navy">Review your message before sharing</p>
          <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl bg-bg p-4 text-xs leading-relaxed text-ink">{preview}</pre>
          <p className="mt-2 text-xs text-muted">
            This will open WhatsApp with the message prefilled. You can still edit it there —
            nothing is shared until <b>you</b> press Send inside WhatsApp.
            {opened && " WhatsApp was opened — please check it and press Send to deliver your enquiry."}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={sendToWhatsApp} className="rounded-full bg-wa px-6 py-3 text-sm font-bold text-white transition hover:brightness-110">
              I consent — open WhatsApp
            </button>
            <button onClick={() => setPreview(null)} className="rounded-full border border-line px-6 py-3 text-sm font-bold text-navy transition hover:bg-bg">
              Edit details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
