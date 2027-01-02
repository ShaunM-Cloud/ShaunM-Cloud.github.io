# Shaun Majithia — Cloud Portfolio

Static HTML, shared CSS and vanilla JavaScript. No build step or framework is required.

V6 keeps the geometric navy masthead and compact footer, with softened off-white reading surfaces, graduated blue-grey sections with a softer certification background and soft-white cards with clearer borders. The existing content, assets, SEO and directory routes remain unchanged.

## Structure
- `index.html`: profile, roles, certifications, professional development and recent insights.
- `insights/index.html`: article directory.
- `insights/<article>/index.html`: individual technical articles; keep the directory routes.
- `styles.css`, `script.js`: shared design and behaviour.
- `assets/`: in-page brand mark. `badges/`: certification images.
- Original favicon files, portrait and social preview images retain their public locations.
- `_headers`, `_redirects`, `404.html`: Cloudflare Pages configuration.
- `CNAME`: retained for existing GitHub Pages deployment and rollback.
- `robots.txt`, `sitemap.xml`, Google verification HTML: retained.

## Local preview
From this directory run `python -m http.server 8080` and open http://localhost:8080/.
The four content pages use page-relative paths, so they work both at the domain root and within a preview folder (for example /TestSite/). The production 404 document deliberately uses root paths because it may be served for arbitrary unmatched URLs. Preview with an HTTP server.

## Deployment
Extract the ZIP contents directly into the existing repository root (not into a nested directory).
The existing GitHub Pages site remains compatible. Commit only after review. If testing on a public /TestSite/ path, keep it temporary and remove it after testing; the canonical URLs and sitemap still identify the production paths. Do not publish the test folder as an additional permanent site.

When the separate Cloudflare account is available, create a Pages project connected to the same GitHub repository, production branch main, framework None, build command blank, build output directory / (repository root). Test the temporary pages.dev deployment before DNS changes.

Add shaunmajithia.cloud as a Cloudflare zone and preserve all existing DNS records before switching nameservers at the registrar, if necessary. Attach the domain to the Pages project using Custom domains, follow the dashboard's DNS instructions and avoid conflicting old GitHub web records. Check DNSSEC at the registrar before any nameserver changes. Do not change MX or unrelated TXT records. Keep GitHub Pages available for rollback until the Cloudflare cutover is verified. Keep the existing domain; no Google Change of Address is necessary.

## Verify after deployment
Check the homepage, both article URLs and insights index; images; mobile menu; mail and LinkedIn links; sitemap and robots; Google verification file; favicon content types; HTTPS; 404 on missing paths; canonical URLs and headers. Confirm the .com contact address is the intended mailbox. Redirect the production pages.dev hostname to the canonical domain only after validating custom-domain deployment; do not redirect it during preview.

No live website, DNS or repository settings were changed by this archive. Cloudflare's native route matching handles directory URLs, so _redirects is intentionally comments only. Tight CSP/HSTS are not added here; the existing site uses Google Fonts and inline JSON-LD. Enable site-wide HTTPS/TLS controls in Cloudflare after the domain is active.
