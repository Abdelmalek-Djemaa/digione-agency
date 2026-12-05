# DigiOne Agency — website

**Un clic. Tous vos services.** · نقرة واحدة، كل خدماتك. · One click. All your services.

Multilingual (French · Arabic RTL · English) website for DigiOne, an online multiservice
digital agency in Algeria: 6 service domains, 59 detailed service pages, a service request
form with WhatsApp integration, and an optional Supabase backend with an admin dashboard.

Built with React 19, TypeScript, Tailwind CSS 4 and Vite. Every page is **prerendered to
static HTML** (per-page titles, descriptions, Open Graph, JSON-LD), so it can be hosted for
free on any static host.

> 🇫🇷 **Reprise et mise en ligne :** voir [DEPLOIEMENT.md](DEPLOIEMENT.md) (guide en français).

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173 — the site, no backend
npm run demo       # same, with an in-browser demo backend to try the request flow + /admin
npm run build      # typecheck, build and prerender every page into dist/
npm run preview    # serve dist/ locally (http://localhost:4173)
```

Requires Node.js 22.18+ (24 LTS recommended): the build scripts in `scripts/` are TypeScript
files that Node runs directly. They are `.ts` rather than `.js`/`.mjs` on purpose, so the
project can be sent as a Gmail attachment (Gmail blocks JavaScript files, even inside a zip).

## Before going live — checklist

All public details live in **one file: [`src/config/site.ts`](src/config/site.ts)**. Nothing
was invented: empty values are shown as "Bientôt disponible" (coming soon) or hidden.

- [ ] `whatsappNumber` — digits only, international format (0550 12 34 56 → `213550123456`).
      Until it is set, WhatsApp buttons explain that the number is coming soon and point to the form.
- [ ] `siteUrl` — e.g. `https://www.your-domain.dz`. Required for canonical URLs, hreflang,
      `sitemap.xml` and social previews (the build prints a warning while it is empty).
- [ ] `email`, `phone`, `social.*` (Instagram, Facebook, TikTok, LinkedIn), `location`, `hours`.
- [ ] `address.locality` — only if you want a physical location in search results (local SEO).
- [ ] Read every service text (`src/locales/*/services/`) and remove anything you don't offer
      (see "Points to confirm" below).
- [ ] Have the privacy policy and terms (`src/locales/*/legal.ts`) reviewed by a legal professional,
      and check your obligations under **Law 18-07** (personal data) with the ANPDP — including
      declaring the processing and the rules on storing data outside Algeria if you enable a
      hosted backend.
- [ ] Optional: enable the backend (below) to store requests and use the admin dashboard.

## How requests work

The request form (`/demande/`) and the contact form adapt to what is configured — the site
never pretends a request was received when it wasn't:

| Configuration | What the visitor gets |
| --- | --- |
| Supabase configured | The request (and optional attachment, ≤ 10 MB) is stored; the visitor sees a reference such as `DG-3F9A21C0` and can follow up on WhatsApp. |
| WhatsApp number only | The form validates, then opens WhatsApp with a prefilled, structured message the visitor sends themselves. |
| Neither | The visitor can copy their request; a note explains that online sending isn't active yet. |

Links like `/demande/?service=visa-application-preparation` or `/demande/?category=design`
preselect the service (every service page uses them).

## Optional backend & admin dashboard

The backend is **optional**. With Supabase (free tier is enough) you get request storage,
file attachments, an authenticated admin dashboard at `/admin/` (requests inbox with statuses
*New → Contacted → In progress → Waiting for customer → Completed / Cancelled*, internal notes,
testimonials, portfolio, FAQ, service prices/visibility, contact settings) and optional
Telegram/e-mail notifications.

Setup (schema, security rules, first admin account, notifications): **[`supabase/README.md`](supabase/README.md)**.
Then create `.env.local` (see `.env.example`) and set the same variables on your host:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

Without these variables `/admin/` only shows a "not configured" page: there is no public admin
panel. `npm run demo` runs a local-only demo backend (data in your browser) that is compiled
out of production builds.

## Editing content

| What | Where |
| --- | --- |
| Interface texts (menus, homepage, forms, FAQ, about…) | `src/locales/{fr,ar,en}/ui.ts` — French is the source; TypeScript flags any key missing in Arabic/English |
| Service & domain texts | `src/locales/{fr,ar,en}/services/<domain>.ts` |
| Privacy policy & terms | `src/locales/{fr,ar,en}/legal.ts` |
| Services list, URLs, icons, featured flag, prices | `src/data/catalog.ts` |
| Wilayas (69, incl. codes 59–69 from decree 26-206 of 25 May 2026) | `src/data/wilayas.ts` |
| Colours, fonts, animations | `src/styles/index.css` |
| Logo | `src/components/brand/Logo.tsx`, `public/favicon.svg` (then `npm run icons` to regenerate the PNG icons) |

**Prices** are "Sur devis" (price on request) everywhere. To show a price, set
`price: { type: 'from', amount: 2500 }` (or `'fixed'`) on a service in `catalog.ts`, or use the
admin dashboard's *Services* screen when the backend is enabled.

**Adding a service:** add an entry to `SERVICES` in `catalog.ts`, then its texts in the three
`services/<domain>.ts` files — the build fails until all three languages have it.

**Testimonials and portfolio** start empty with clearly marked placeholders. Publish real
items from the admin dashboard (with the customer's consent).

## Languages & URLs

French is served at the root, Arabic under `/ar/` (full right-to-left layout), English under
`/en/`: `/services/visa-voyage/`, `/ar/services/visa-voyage/`, `/en/services/visa-voyage/`.
Each language is a separate JavaScript chunk, so visitors only download the texts they read.

## SEO

- 223 prerendered pages with unique titles and descriptions, Open Graph tags and JSON-LD
  (`Organization`, `WebSite`, `Service`, `FAQPage`, `BreadcrumbList`).
- `sitemap.xml` with hreflang alternates, `robots.txt` (excludes `/admin/`), canonical and
  hreflang links — generated once `siteUrl` is set.
- Social sharing image: `public/og-image.jpg` (your dark logo, 1280×640).

## Deploying

Build command `npm run build`, output directory `dist`.

- **Netlify / Cloudflare Pages / Vercel:** connect the repository, use the settings above, add
  the two `VITE_SUPABASE_*` variables if you use the backend. `dist/404.html` is used for unknown
  URLs; `public/_headers` adds security and caching headers on Netlify/Cloudflare.
- **Shared hosting (Apache):** upload the contents of `dist/` (including `.htaccess`).
- Any other static host works the same way.

## Project structure

```
src/
  config/site.ts          ← agency contact details (single configuration file)
  data/                   ← service catalogue, wilayas, content types
  locales/{fr,ar,en}/     ← all texts
  pages/                  ← one component per page
  components/             ← layout, home sections, forms, UI primitives, icons, logo
  lib/                    ← SEO, structured data, search, WhatsApp, forms, backend adapters
  admin/                  ← admin dashboard (loaded only on /admin/)
  entry-client.tsx        ← browser entry (hydrates prerendered pages)
  entry-server.tsx        ← build-time renderer used by scripts/prerender.ts
supabase/                 ← database schema, security policies, notification function, setup guide
scripts/                  ← prerender + icon generation
brand/                    ← original logo files (not deployed)
```

## Points to confirm

A few statements in the service texts describe how the agency works and should match reality:
writing documents in French, Arabic or English (e.g. CVs in three languages); remote guidance by
message, call or screenshots; backups before website redesigns; deletion of working copies on
request. Search the service files and adjust or remove anything that doesn't apply.
