# Shrivasa Realty Website — Reference Build

A static website for **Shrivasa Realty & Developers**, adapted from the **RealDev** real estate template (built in Framer).

> **Not for production as-is.** The design, code and remaining template media belong to the template's creator (RealMehedi, Framer Marketplace). Before any of this goes live, either buy/remix the template on Framer or rebuild the site with Shrivasa Realty's own code and content. Keep this repository **private**.

## Run locally

The pages load JavaScript modules, so they must be served over HTTP. Opening `index.html` directly from disk will not work.

```bash
# from the repository root
python -m http.server 8000
```

Then open <http://localhost:8000>.

Any static server works, for example `npx serve .`.

## What's included

32 pages, each a folder with its own `index.html`:

| Section | Path | Pages |
|---|---|---|
| Home | `/` | Opening video, featured properties, stats, testimonials, blogs |
| Properties | `/properties/` | Listing page + 6 project pages |
| Locations | `/locations/` | Listing page + 4 area pages |
| Services | `/services/` | Overview + 6 service pages |
| Blog | `/blogs/` | Listing page + 5 articles |
| Other | `/about/`, `/landowners/`, `/reviews/`, `/contact-us/`, `/privacy-policy/`, `/terms/` | |

The home page opening video is `assets/framerusercontent.com/assets/hero-sunset.mp4`, a colour-graded copy of Mixkit clip 16024.

## Folder structure

```
.
├── index.html                  # Home page
├── <section>/index.html        # Section pages (about, properties, …)
├── <section>/<item>/index.html # Detail pages (properties/coconut-county, …)
└── assets/framerusercontent.com/
    ├── images/                 # Photos, renders, icons (~169 MB)
    ├── assets/                 # Videos (.mp4) and fonts (.woff2) (~78 MB)
    ├── sites/<id>/             # Compiled site JavaScript (React, Framer runtime, page bundles)
    ├── modules/                # Compiled custom code components
    └── third-party-assets/     # Third-party fonts
```

## Changes from the original template

- Removed the "Made in Framer" floating badge and the code that renders it.
- Removed the "Built in Framer" footer link.
- Removed the "Get Template" button in the navigation bar.
- Removed the "Real Estate Listing Template – Buy Now" popup on the home page.
- Removed the Framer analytics script, the on-page editor bar loader and the `generator` meta tag.
- Changed form placeholder emails from `jane@framer.com` to `jane@example.com`.
- Rewrote page links and asset URLs to point to the local copies.

The "©Template by RealMehedi" footer credit is kept intentionally.

## Known limitations

- **The code is compiled, not source.** The JavaScript in `assets/` is minified Framer build output. Editing text or layout means editing the HTML *and* the matching JS bundle, otherwise React re-renders the original content after the page loads.
- **Forms open WhatsApp.** Contact and newsletter forms open a pre-filled WhatsApp message to +91 90601 85719 (`assets/shrivasa/forms.js`). The visitor must press send; nothing is stored on a server.
- **Some assets load from the internet.** A few image URLs inside the JavaScript and the icon library still point to Framer's CDN, so the site is not fully offline.
- **Console warnings.** A few "server/client mismatch" warnings come from the template's rolling-text animation. They are harmless and also present on the original site.
- **Content needs sign-off.** Confirm company facts, project details, testimonials and contact details before going live.

## Next steps

- Decide between licensing the template on Framer or rebuilding the site with an editable stack.
- Confirm the content with Shrivasa Realty.
- Set up a real form backend for enquiries.
