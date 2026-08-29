# MH Traders — Website

Production-ready marketing website for **MH Traders**, an established
Kolkata-based industrial trading firm (33+ years) supplying bearings,
conveyor belts and related power transmission products to business customers.

Built with Next.js (App Router), TypeScript and Tailwind CSS. B2B lead-gen
site — the primary goal is turning visitors into phone / WhatsApp / email
enquiries, not ecommerce.

## Stack

- **Next.js 16** (App Router, RSC-first)
- **TypeScript**
- **Tailwind CSS v4** (CSS-first config in `app/globals.css`)
- **`next/font`** for self-hosted Inter
- No UI/component libraries, no CMS, no analytics dependency

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build / lint:

```bash
npm run build
npm run start
npm run lint
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in your own values.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production domain. Drives canonical URLs, sitemap and structured data. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics 4 id. When set, the GA script is injected; when empty, nothing loads. |

Never commit real keys/secrets. `.env.local` is git-ignored.

## Where to change things

### 1. Business information (single source of truth)

All NAP (name / address / phone), contact channels, hours, map URL and
coordinates live in **`lib/business.ts`**.

- Phone, WhatsApp and email are wrapped in `verified` flags.
- **Until a value is verified, the site deliberately does NOT publish it** in
  the JSON-LD structured data, and shows a clearly-marked placeholder in the
  UI instead of invented details.
- Fill in real values and flip `verified: true` (and set
  `address.streetVerified: true` once the street/postal code are confirmed)
  to publish them site-wide, including schema.

Never duplicate these values anywhere else — every page reads from this file.

### 2. Product categories

**`lib/products.ts`** defines the categories as structured data (slug, name,
summary, description, examples). They drive the homepage, `/products`, the
footer and can later power real `/products/:slug` pages without UI changes.

### 3. Industries

**`lib/industries.ts`** lists example applications served. All entries are
flagged `example: true` by default — replace with confirmed industries.

### 4. SEO metadata

**`lib/seo.ts`** holds per-page titles, descriptions and the JSON-LD builders.
- Add/update a page here and the `<title>`, meta description, canonical, OG,
  Twitter tags AND the `/sitemap.xml` entry update automatically.

### 5. Images / assets

Put new real photos under:

```text
public/images/
  logo/
  company/
  products/
  factory/
  location/
```

The site ships with a tasteful inline wordmark and branded SVG placeholder
icons — use `next/image` for real photos and add descriptive `alt` text.
A generated `/opengraph-image` (1200×630) is served from `app/opengraph-image.tsx`.

### 6. Contact links / CTAs

Update text and destinations in the relevant components in `components/`
(`Hero`, `CTA`, `ContactSection`, `Footer`, `MobileActionBar`), or better —
change the underlying data in `lib/business.ts` so the links update everywhere.

## Structure

```text
app/
  layout.tsx          # fonts, header/footer, base JSON-LD, analytics
  page.tsx            # home
  about/page.tsx
  products/page.tsx
  contact/page.tsx
  sitemap.ts          # auto-generated from lib/seo.ts
  robots.ts
  icon.svg / opengraph-image.tsx
components/
  Header, Footer, Logo, MobileActionBar
  Hero, TrustSection, AboutSection, ProductCategories
  WhyMH, IndustriesSection, ContactSection, ContactInfo, GoogleMap
  EnquiryForm, CTA, AnalyticsScript, icons
lib/
  business.ts         # ALL business data
  products.ts         # product categories (structured data)
  industries.ts       # example applications
  seo.ts              # per-page metadata + JSON-LD
  site.ts             # navigation + footer links
public/images/...
```

## SEO

- Unique title + meta description + canonical + OG/Twitter for every page
  (`lib/seo.ts`).
- `LocalBusiness` + `WebSite` JSON-LD (only verified fields are published).
- `/sitemap.xml` — auto-updates from `lib/seo.ts`.
- `/robots.txt` — allows crawling, references the sitemap.
- Local SEO: city + category + location keywords used naturally in H1s,
  body copy, contact sections, schema and footer.

## Contact / enquiry model (no backend yet)

Phase 1 has no server. The enquiry form (`components/EnquiryForm.tsx`)
composes a message and opens WhatsApp or the visitor's email app — nothing is
stored. Point the form at a server route / form backend when you add one.

## Deployment (Vercel)

1. Push the repo to GitHub/GitLab.
2. Import the project in Vercel (it auto-detects Next.js).
3. Add `NEXT_PUBLIC_SITE_URL=https://your-domain.com` in Project → Settings → Environment Variables.
4. Deploy. `sitemap.xml`, `robots.txt`, canonical URLs, OG image and the
   analytics placeholder all pick up the configured domain automatically.
5. Submit the sitemap in Google Search Console after confirming ownership.

## Security

Basic headers are set in `next.config.ts` (`CSP`, `X-Content-Type-Options`,
`Referrer-Policy`, `X-Frame-Options`). Extend the CSP `script-src`/`frame-src`
if you connect new third-party services (maps, forms, chat).
