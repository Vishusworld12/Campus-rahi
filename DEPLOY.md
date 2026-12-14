# Putting CampusRaahi live

Two things are needed: a **domain name** (the address people type) and
**hosting** (the machine that serves the pages). They are bought and set up
separately. Budget around ₹600–900 a year for the domain; hosting is free.

---

## 1. Buy the domain

`campusraahi.in` was free as of 14 December 2026. The site's code already
assumes this exact address, so buying it means nothing needs changing.

Registration is cheap everywhere. **Compare the renewal price, not the first
year** — ₹1 offers are normal and the real cost arrives twelve months later.

| Registrar | Roughly |
|---|---|
| BigRock (India, INR) | ~₹579 first year, ~₹899/yr renewal |
| Hostinger (India, INR) | promo first year, ~₹899/yr renewal |
| Namecheap (USD) | ~$7 first year, ~$9.58/yr renewal, WHOIS privacy free |
| OVHcloud India (INR) | ~₹616/yr flat, before GST |

Cloudflare Registrar sells domains at cost with no markup, but it does **not**
sell `.in` — so buy elsewhere and point it at Cloudflare afterwards (step 3).

Whichever you pick, turn on **WHOIS privacy** if it is offered free. Without
it, the registration record publishes a name, address and phone number, and
that address gets scraped and spammed.

`campusraahi.com` and `campusraahi.co.in` were also free. Buying `.com` as
well is optional — it costs another ~₹1,000/yr and only matters if you want to
stop someone else using the name later.

---

## 2. Set up hosting — Cloudflare Pages

Free, allows commercial use (this site carries a paid promoted listing, so
that matters), and unlimited bandwidth.

1. Sign in at **dash.cloudflare.com** → **Workers & Pages** → **Create** →
   **Pages** → **Connect to Git**.
2. Authorise GitHub and pick the repository `Vishusworld12/Campus-rahi`.
3. Set the build settings exactly:

   | Field | Value |
   |---|---|
   | Framework preset | None |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Root directory | *(leave blank)* |

   The Node version is read from `.nvmrc` in the repository, so nothing needs
   setting for it.
4. **Save and Deploy.** The first build takes a few minutes — it generates
   around 2,300 pages.

Every push to `main` from then on rebuilds and republishes automatically.

---

## 3. Point the domain at the site

1. In Cloudflare: **Add a site**, type `campusraahi.in`, choose the **Free**
   plan. Cloudflare shows you two nameservers.
2. At the registrar where you bought the domain, find **Nameservers** (often
   under "DNS" or "Manage domain") and replace what is there with
   Cloudflare's two. Save.
3. Wait. This usually takes 15 minutes to a few hours, occasionally up to 24.
   Cloudflare emails you when the domain is active.
4. Back in **Workers & Pages** → your project → **Custom domains** → **Set up
   a custom domain** → enter `campusraahi.in`. Repeat for `www.campusraahi.in`
   so both work.

HTTPS is issued automatically and free. Do not buy an SSL certificate.

---

## Things worth knowing before you change the site

**Images ship exactly as they are.** The site is exported as plain static
files, so there is no server resizing photographs on the fly. Every file in
`public/images/` is already compressed to the size it is displayed at. If you
add a photograph, compress it first — a 3 MB camera file will be sent to every
visitor as a 3 MB file, which is slow and expensive on mobile data. Aim for
under 300 KB.

**The old URLs are redirected in `public/_redirects`**, not in
`next.config.ts`. Static exports cannot run the Next.js redirect config, so
`/finder`, `/privacy` and `/terms` are handled by Cloudflare instead. Add any
future redirect to that file.

**Cloudflare Pages allows 20,000 files per deployment.** The site currently
builds about 11,400 — roughly five files per page. That leaves room for
perhaps another 1,700 pages before the limit matters. Worth remembering if the
college count grows a lot.

**`campusraahi.in` is written into `src/lib/site.ts`.** It is used for the
sitemap, `robots.txt` and social share previews. If the domain ever changes,
change it there and everything else follows.

---

## If something looks wrong after deploying

- **Pages load but look unstyled** — the build output directory is probably
  not set to `out`.
- **Images are broken** — check they were committed to `public/images/`;
  Cloudflare only serves what is in the repository.
- **A page 404s that works locally** — it may not have been built. Check the
  deployment log in Cloudflare for errors in that route.
- **The domain shows a Cloudflare error page** — the custom domain in step 3.4
  has not been added to the Pages project yet, or DNS is still propagating.
