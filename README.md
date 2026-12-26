# Premiere Remodeling Group — website

Plain HTML/CSS/JS. No build step. Hosted free on Cloudflare Pages (build command: none, output directory: `/`).

- Content, projects, review links, estimator rates, form keys: `assets/js/data.js`
- Styles: `assets/css/site.css`
- Pages: `index.html`, `projects.html`, `about.html`, `contact.html`
- Legal pages: `privacy.html`, `terms.html`, `cookies.html`, `refunds.html`, `accessibility.html`. Update the privacy and cookie pages before adding analytics, pixels or embeds.
- Photo descriptions (alt text): `alts` in `assets/js/data.js`
- Project photos: put files in `assets/img/` and reference them as `assets/img/<file>` in `data.js`

Every push to `main` publishes automatically.

Live: https://premiereremodeling.com (GitHub Pages, branch main, root; DNS at Squarespace).
