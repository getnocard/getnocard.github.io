# NoCard

An English-first directory of 114 genuinely free offers (AI tools, student
offers, domains, hosting, design, learning, productivity and security) for
people without a payment card, PayPal, or a student email. Every visitor
can choose their own country (109 countries) and filter offers by likely
availability there; country status is a guide, not a guarantee.

Live at https://getnocard.github.io/ (GitHub Pages, organisation `getnocard`).
Per the owner's decision on 2026-12-30, no custom domain will be connected;
the site works only on the github.io address.

## What is in this folder

| File | Purpose |
| --- | --- |
| `index.html` | Homepage: hero, search, filters, sort, results grid |
| `tools.js` | All directory data (one object per offer) |
| `app.js` | Search / filter / sort / rendering logic |
| `styles.css` | All styling (no external fonts or CDN dependencies) |
| `about.html` | About page |
| `contact.html` | Contact page (via the GitHub organisation page) |
| `guides/` | Six guides plus a guides index |
| `privacy.html` | Privacy policy |
| `sitemap.xml`, `robots.txt` | SEO files for getnocard.github.io |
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

The site is published from the `getnocard/getnocard.github.io` repository
(branch `main`, root folder) at https://getnocard.github.io/. To update it,
push the changed files to that repository; GitHub Pages redeploys
automatically. No custom domain is connected, by the owner's decision.

## Notes

- No analytics, ads, affiliate links, or personal data are included.
- NoCard is an independent directory, not affiliated with listed brands.
- Offers were last checked in December 2026 and must be re-verified
  periodically; providers change terms without notice.
