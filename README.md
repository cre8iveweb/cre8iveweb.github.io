# Cre8iveWeb — Agency Website

Premium, customer-friendly agency website for **Cre8iveWeb** (Dhaka, Bangladesh).
Official email: **info.cre8iveweb@gmail.com** · Phone/WhatsApp: **+880 1601-788848** (from Facebook Page; WhatsApp use to confirm) · Facebook: https://www.facebook.com/cre8iveweb/

## Tech (100% free)
Plain HTML + CSS + JavaScript — no build step, no backend, no database.
- **GitHub** — source code (free)
- **Vercel** — hosting + HTTPS (free tier)
- Contact form opens the visitor's email app addressed to info.cre8iveweb@gmail.com,
  with a "Copy for Messenger" option — no paid form service needed.

## Files
- `index.html` — page content + SEO meta + schema
- `styles.css` — all styling; **brand colors are the CSS variables at the top (`:root`)**
- `script.js` — menu, animations, work filter, FAQ, contact form
- `favicon.svg` — site icon (CW monogram)
- `vercel.json` — clean URLs + security/cache headers

## Deploy free (Vercel)
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** that repository.
3. Framework preset: **Other**. No build command, no output directory needed.
4. Deploy — Vercel gives a free `*.vercel.app` address with HTTPS.

## Later: move to own domain / hosting
- **Custom domain on Vercel:** Project → Settings → Domains → add domain, then add the
  DNS records Vercel shows at your domain provider. HTTPS is automatic.
- **Any other hosting (cPanel etc.):** upload these same files to `public_html` — done.
  Nothing to rebuild.
- After the final domain is live, add the canonical + `og:url` tags in `index.html`
  (marked with a TODO comment) using the final domain.

## Editing
- Add/show a project: add one object to the `PROJECTS` list at the top of `script.js` (title, category, description, role, services, tags, live link). It appears in Selected Projects with filter + case-study modal automatically.
- Change brand colors: edit `--brand` (royal blue #1D4ED8), `--brand-2` (violet #6D28D9), `--brand-3` (magenta-purple #A855F7) and `--ink` (deep navy #0B1F4B) in `styles.css` — sampled from the Facebook logo/cover.
- Change services/text: edit `index.html` (sections are commented).
- Add real portfolio images: replace the `.work-art` gradient blocks with `<img>` tags.
