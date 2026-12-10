# Elm House Tree Services — Website

A fast, static website for Elm House Tree Services, tree surgeons in Urmston, Manchester.
No build step, no framework, no server-side code — the files here can be uploaded as-is.

## Files

```
index.html    the whole site (single page)
styles.css    all styling (design tokens at the top)
main.js       menu, scroll entrances, enquiry form -> email
assets/       company photos, original logo, favicons
fonts/        Bespoke Sans (self-hosted, OFL licence via Fontshare)
robots.txt    allow all, sitemap placeholder
sitemap.xml   single-URL sitemap
README.md     this file
```

## Deploy

Any static host works. The site is a set of plain files.

**cPanel / traditional hosting**
1. Extract this ZIP.
2. Upload the contents (not the folder itself) into `public_html/`.
3. Visit your domain.

**Netlify** — drag the extracted folder into the Netlify deploy panel, or `netlify deploy --prod`.

**GitHub Pages** — push the files to a repository, enable Pages on the main branch.

**Cloudflare Pages** — create a project, point it at the repository or upload the folder.

## After connecting the domain

1. In `index.html`, the canonical URL, `og:url` and the JSON-LD block already point to `https://elmhousetreeservices.co.uk/`. If you host on a different domain, search for `elmhousetreeservices.co.uk` and replace it.
2. `sitemap.xml` lists `/` only; update the `<loc>` if the domain changes.

## Notes

- The enquiry form opens the visitor's email app with the message pre-filled
  (a `mailto:` link). It needs no backend and works on every phone and desktop.
  If you later want inbox-free submissions, wire the form to a service such as
  Netlify Forms or Formspree — the markup stays the same.
- All content (services, prices, reviews, hours, areas) comes from the company's
  published information. Prices are stated "from" and every job is quoted individually.
- Type is Bespoke Sans by Indian Type Foundry, served from `fonts/` under the
  SIL Open Font License.
