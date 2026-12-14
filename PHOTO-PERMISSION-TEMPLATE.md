# Campus photo permission — message templates

Send one message per institution to the admission office, PR/media cell or
registrar. Replace the bracketed parts. Keep the WhatsApp version short; use the
email version when a formal record is wanted.

Why this matters: campus photographs currently published on CampusRaahi that
came from an institution's own website remain that institution's copyright. A
written reply to either message below turns that into explicit permission, which
is what we want on file. A refusal is equally fine — the photo comes down and
the page falls back to a labelled identity panel linking to the official gallery.

---

## WhatsApp / short message

> Namaste. I'm Vishwajeet Singh from CampusRaahi (campusraahi.in), an
> independent guide to private colleges and universities in Uttarakhand.
>
> [INSTITUTION] has a profile page on our site with its approvals, programmes
> and fee information, all sourced from your official website and public
> regulator listings. We'd like to show one or two real campus photographs on
> that page instead of a placeholder.
>
> May we have permission to publish a campus photograph, credited to
> [INSTITUTION] with a link back to your website? If you'd prefer to send us
> specific images you'd like used, that's even better — please share them here
> and we'll use only those.
>
> The page is here: [PAGE URL]
>
> If at any point you'd like an image removed, one message is enough and it
> comes down the same day.
>
> Thank you.

---

## Email

**Subject:** Permission to publish a campus photograph of [INSTITUTION] — CampusRaahi

> Dear [NAME / Admissions Office],
>
> I'm Vishwajeet Singh, writing on behalf of CampusRaahi (https://campusraahi.in),
> an independent directory of private colleges and universities in Uttarakhand.
> We maintain a free profile page for [INSTITUTION] covering its approvals,
> programmes, fee information and location, compiled from your official website
> and public regulator listings. The page is here: [PAGE URL]
>
> I'm writing to request permission to publish one or two photographs of your
> campus on that page.
>
> Specifically, we would like either:
>
> 1. permission to use a photograph already published on your website — we would
>    credit it to [INSTITUTION] and link back to the page it came from; or
> 2. photographs of your choosing, sent to us directly, which we would use in
>    place of anything taken from the site.
>
> Option 2 is our preference: you choose how the campus is represented.
>
> A few commitments, so there's no ambiguity:
>
> - The photograph will be credited to [INSTITUTION] with a link to your website.
> - It will be used only on the [INSTITUTION] profile page and in listings that
>   link to it — not in advertising, not on any other institution's page, and
>   never edited in a way that misrepresents the campus.
> - Copyright stays with you. We claim none.
> - If you ask us to remove it, we will, the same day, without asking why.
> - We do not require anything in return. This is not a paid listing and
>   permission does not change how or where [INSTITUTION] appears on the site.
>
> A simple "yes, you may use the photos from our website" in reply is enough for
> our records. If you'd rather not, please say so and we'll keep the placeholder.
>
> Please avoid including photographs in which individual students are clearly
> identifiable unless they have consented — we won't publish those.
>
> Thank you for your time.
>
> Vishwajeet Singh
> CampusRaahi — campusraahi.in
> WhatsApp: +91 9905753056

---

## When a reply arrives

1. Record the reply (screenshot or saved email) against the institution.
2. If photographs were sent, use those in place of the website-sourced file.
3. Update the entry's `photo.licence` in `src/data/colleges.ts` from
   `"Institution website"` to `"Institution-authorised"`, and move its row in
   `IMAGE-CREDITS.md` out of the website-sourced table.
4. On a refusal: delete the file from `public/images/colleges/`, remove the
   `photo` block from the college's entry, and add it back to the
   "still without a photograph" list in `IMAGE-CREDITS.md`.

## Still worth asking (no photograph at all today)

- Surajmal University, Kichha
- Sparsh Himalaya University, Dehradun
