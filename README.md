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

Current verified values (already marked `verified: true`, so they publish
site-wide and into JSON-LD):

- **Address:** 34, Strand Road, 2nd Floor, Room No. 3, Gupta Mansion,
  Kolkata 700001 (street/postal verified)
- **Phone / WhatsApp:** +91 70036 94023
- **Email:** info@mhtraders.in
- **Hours:** Monday – Saturday, 9:00 am – 9:00 pm (Sunday closed)

To change any value, edit only this file — every page reads from it. While any
value stays `verified: false` the site deliberately does NOT publish it in
JSON-LD and shows no fake link for it.

### 2. Product categories

**`lib/products.ts`** defines the categories as structured data (slug, name,
summary, description, examples). They drive the homepage, `/products`, the
footer and can later power real `/products/:slug` pages without UI changes.

### 3. Industries

**`lib/industries.ts`** lists the industries/applications served. Currently
set to the confirmed list: **crushers, brick plants, rice mills**. Add/
remove entries as the business expands.

### 4. Brands

**`lib/brands.ts`** holds the representative bearing and belting brands the
business supplies (with origin + a one-line note each). Rendered as a trusted
logo strip by **`components/Brands.tsx`** on the homepage and `/products`.
8 brands show free-licensed logo marks (see `public/images/CREDITS.md`); the
rest render as text badges. Logos are shown for identification only — text
badges are used where no freely-licensed logo is available.

### 5. SEO metadata

**`lib/seo.ts`** holds per-page titles, descriptions and the JSON-LD builders.
- Add/update a page here and the `<title>`, meta description, canonical, OG,
  Twitter tags AND the `/sitemap.xml` entry update automatically.

### 5. Images / assets

Genuine business photos (stock, products, premises) are served from `public/images/`:

```text
public/images/
  products/   # product & stock photos (see lib/products.ts galleries)
  about/      # premises / signboard / pamphlet photos
  brands/     # brand logo marks
```

The site ships with a tasteful inline wordmark and branded SVG placeholder
icons — use `next/image` for real photos and add descriptive `alt` text.
A generated `/opengraph-image` (1200×630) is served from `app/opengraph-image.tsx`,
and each page also declares an OG image using a real product/premises photo.

Product and premises photos are owned by the business. Brand logo marks are
free-licensed from Wikimedia Commons (see `public/images/CREDITS.md`) and shown
for identification only.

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
  WhyMH, IndustriesSection, Brands, ContactSection, ContactInfo, GoogleMap
  EnquiryForm, CTA, AnalyticsScript, icons
lib/
  business.ts         # ALL business data (verified NAP, contact, hours, map)
  products.ts         # product categories (structured data + images)
  brands.ts           # bearing & belting brands
  industries.ts       # crushers / brick plants / rice mills
  seo.ts              # per-page metadata + JSON-LD
  site.ts             # navigation + footer links
public/images/...
public/images/CREDITS.md  # credits for brand logos (business photos are © MH Traders)
```

## SEO

- Unique title + meta description + canonical + OG/Twitter for every page
  (`lib/seo.ts`), each with a real product/premises photo as the share image.
- `LocalBusiness` + `WebSite` JSON-LD on every page via the layout (only
  verified fields are published — telephone, email, geo, opening hours,
  `hasOfferCatalog` of all product categories).
- `ItemList`/`Product` JSON-LD on `/products` and `FAQPage` JSON-LD on
  `/contact` (rendered as a visible FAQ section).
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
