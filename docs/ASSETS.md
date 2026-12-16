# Assets and data notes

Prepared Dec 16, 2026 (BRT). Local commits only; nothing pushed.

## Files
- `assets/icons/` (45 SVGs) + `assets/icons/CREDITS.md`: brand icons from Simple Icons (CC0) and Devicon (MIT), the official MCP mark (MIT), and custom monochrome glyphs for concepts (SQL, REST API, Webhooks, RAG, Agents, ITIL, CRM) plus a neutral "AI" monogram for OpenAI.
- `data/companies.json`: public HQ, approximate headcount and scale for Wati, Gupshup, Botmaker, Gi Group, HP, Vivo (Telefônica Brasil) and Sitel/Foundever, each fact with a source URL and as-of date.
- `data/layout.json`: split layout config. Left "Foundational" (Sitel, Vivo, HP, Gi Group; Dec 2010 - Nov 2019) and right "Modern" (Botmaker, Gupshup, Wati, Independent; Oct 2021 - present). Each role has title, dates, `company_ref` into companies.json, tech ids, and metrics with a `source` field.
- `data/metrics.json`: unchanged.
- Backgrounds (superseded, see Card banners below): the five existing device-frame JPEGs in `assets/` were reused (`layout.json` > `backgrounds`). No new background images were added; none with a clearly free license added value.

## Sources of truth
- `data/metrics.json`
- Google Doc "Thiago Gusmao - Career Master" (id 1BuNc-B9VgI2snTkYlS8oFWM4bYsAMTJ8rR883TfoNAA), section 5 Experience (approved Dec 14, 2026 text) and section 11 data notes
- Career Metrics Dossier (Drive backup, Dec 3, 2026) for a few role details (e.g. MongoDB at Botmaker)

## Gaps and caveats
- Headcounts for Wati, Gupshup and Botmaker are only LinkedIn company-size bands (201-500, 1,001-5,000, 51-200). No exact public figures were found.
- HQ conflicts: Wati (legal entity Hong Kong vs LinkedIn Kuala Lumpur), Botmaker (CB Insights Buenos Aires vs LinkedIn Miami), Gupshup (Wikipedia infobox San Francisco vs article text Cupertino), Foundever (legal HQ Luxembourg vs LinkedIn Miami).
- Vivo headcount differs by source: 35,010 (Dec 31, 2025, StockAnalysis) vs 32,551 (2021, Wikipedia) vs 32,195 (Dec 2025, metrics dossier).
- Foundever headcount: 170,000 (Wikipedia) vs "150,000 people" (LinkedIn).
- HP: Thiago worked Dec 2014 - Oct 2015, before the Nov 2015 split into HP Inc. and HPE. Which entity he supported is not stated, so both headcounts are listed.
- SFDC: the left-column brief lists Salesforce, but the sources tie Salesforce/SFDC only to Gupshup and Wati, so it sits on the right.
- Gi Group: no specific tools from the foundational tech list are named in the sources, so its role has an empty tech list.
- Independent consultant role is included because the layout brief asks for it, but Thiago's resume rule keeps only hired roles and he removed it from LinkedIn on Dec 15. `display_note` flags this.
- MTTR: metrics.json says "40% MTTR reduction"; the Master doc says to use "about 40%". Both are stored with sources. No baseline, period or employer is stated.
- Wati dates: the Master doc says Dec 2025 - Aug 2026. The older metrics dossier said "present". The Master doc is used.
- OpenAI, Salesforce, PowerShell, Windows, Azure and AWS are not on Simple Icons; the last five come from Devicon, and OpenAI uses a neutral monogram.
- Icons are brand-colored as published; recolor with CSS if a monochrome look is wanted.
- No end-client or customer names, compensation, or credentials are included.

## Dashboard (Dec 16, 2026)
- Live page: https://itsth1ag0.github.io/career-spec-dashboard/ (GitHub Pages, main / root).
- `data/site.json`: presentation config only (header links, featured metrics by reference, featured tech ids, card images, icons to invert on dark).
- `data/companies.json`: added `employees_display`, `hq_display` and `employees_display_note`, short labels condensed from the sourced fields (no new figures).
- Salesforce is shown in the left "Classic stack" row as requested; no metric is attached to it (sources tie SFDC to Gupshup/Wati).
- Card strips (updated Dec 16, 2026): company/topic banners in `assets/banners/` replace the Apple device collages. The five Apple collage JPEGs in `assets/` (airpod_layout, iphone_layout, iphone_layout-2, macbook-layout, vision-pro_style-dashboard_stats-specs_inner_template) are no longer used anywhere on the page; they are kept in the repo only.
- `assets/og-image.png`: social preview, a screenshot of the page.
- Not shown: compensation, the unverified "1000+ / 30+" About claims, customer names, pipeline stats.

## Card banners (Dec 16, 2026)
- `assets/banners/sitel-foundever.webp|jpg`, `hp.webp|jpg`, `mttr.webp|jpg`, `kcs.webp|jpg` (760x108). Dark mosaic tiles with rounded corners and subtle brand-color glows, same strip size and gradient fade as before.
- Referenced from `data/site.json` (`columns.*.highlights[].image`, with `image_alt`). `layout.json` > `backgrounds` lists them too.
- Sources and trademark notes: `assets/banners/CREDITS.md`.
- `assets/og-image.png` regenerated from the page with the new banners.
- Unused: the five Apple device collage JPEGs in `assets/` (kept, not referenced by the page, CSS or JSON).
