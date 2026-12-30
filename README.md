# NoCard

An English-first directory of genuinely free tools, student offers, domains,
hosting and courses for people without a payment card, PayPal, or a student
email — including what is likely to work from Algeria.

Future home: https://getnocard.com/ (domain chosen, not yet registered).

## What is in this folder

| File | Purpose |
| --- | --- |
| `index.html` | Homepage: hero, search, filters, sort, results grid |
| `tools.js` | All directory data (one object per offer) |
| `app.js` | Search / filter / sort / rendering logic |
| `styles.css` | All styling (no external fonts or CDN dependencies) |
| `about.html` | About page |
| `contact.html` | Contact page (public email to be added at launch) |
| `privacy.html` | Privacy policy |
| `sitemap.xml`, `robots.txt` | SEO files for getnocard.com |
| `favicon.svg` | Site icon |

Pure static site: no build step. Works as-is on GitHub Pages and
Cloudflare Pages.

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
cd ~/workspace/github-student/nocard
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Add or edit an offer

Edit `tools.js` and add one object to `window.NOCARD_TOOLS`:

```js
{ name: "Example", category: "Learning",
  free: "What you get for free, in one or two sentences.",
  card: "no",            // "no" | "maybe" | "check"
  studentEmail: "no",    // "no" | "verification" | "school"
  algeria: "likely",     // "likely" | "check"
  url: "https://official-site.example/",
  tags: "search keywords here" }
```

Rules: link only to official sites, label eligibility conservatively
("check" when unsure), and update the "last checked" date in `index.html`
and `app.js` when offers are re-verified.

## Publish on GitHub Pages

1. On GitHub, create a new **public** repository named `nocard`
   (the Muse GitHub App cannot create repositories, so this step is manual).
2. Add the `nocard` repository to the Muse GitHub App installation
   (GitHub Settings → Applications → Muse → Repository access), so the
   site files can be pushed for you. Alternatively, upload these files
   yourself through the repository's "Add file" button.
3. In the repository, go to **Settings → Pages** and set the source to
   branch `main`, folder `/ (root)`. Save.
4. The site appears at `https://<your-username>.github.io/nocard/` after a
   minute or two.

## Connect getnocard.com later

1. Register `getnocard.com` through the GoDaddy for Students offer once
   student verification is approved (do not submit verification before
   2027-01-01, to keep the full 60-day redemption window).
2. Point DNS at the host:
   - **GitHub Pages:** add the four GitHub Pages A records for the apex
     domain plus a `www` CNAME to `<your-username>.github.io`, then set the
     custom domain in Settings → Pages and enable Enforce HTTPS.
   - **Cloudflare Pages:** connect the repository in Cloudflare Pages
     (no build command, output directory `/`) and add the custom domain;
     Cloudflare can manage DNS if the domain's nameservers are moved.
3. Canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt` already
   point at `https://getnocard.com/`, so no code changes are needed.
4. Add a public contact email to `contact.html`, then submit the sitemap
   in Google Search Console.

## Notes

- No analytics, ads, affiliate links, or personal data are included.
- NoCard is an independent directory, not affiliated with listed brands.
- Offers were last checked in December 2026 and must be re-verified
  periodically; providers change terms without notice.
