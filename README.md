# Victor Guy Photography: website

A rebuild of [victorguyphotography.com](https://www.victorguyphotography.com) as a fast, SEO-friendly marketing site with online booking.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · zod 4 · Resend

## What changed from the Squarespace site

| Before | After |
|---|---|
| No way to book online. The only booking option was "call or text" at the bottom of the page | Quote builder with a live total, plus portrait and contact forms that email Victor |
| Pricing was seven tall cards with words breaking mid-word, and duplicate "Plus" cards | A square-footage toggle, three tiers, stand-alone services and an add-on table |
| ~25 full-width photos stacked at the bottom of the page | Filterable masonry gallery with a keyboard and swipe lightbox, placed before pricing |
| The fixed transparent header covered the content | Header is transparent over the hero and turns solid when you scroll; sticky booking bar on mobile |
| 28 of 32 images had no alt text, and there were 3 H1s | Every photo has alt text and a caption, one H1 per page, semantic landmarks |
| Typos in the URL slug and meta description | Clean URLs with 308 redirects from every old Squarespace URL |
| No structured data and no footer | LocalBusiness, Service/OfferCatalog and FAQPage JSON-LD; sitemap, robots; full business details in the footer |
| Portrait pricing was on a page called "Pricing" | A dedicated `/portraits` page with gallery, sessions and booking |

## Getting started

```bash
npm install
cp .env.example .env.local   # optional in development
npm run dev                  # http://localhost:3000
```

Without `RESEND_API_KEY`, development prints each inquiry to the terminal instead of emailing it.

```bash
npm run lint
npm run build && npm start   # production build
```

## Project structure

```
src/
  app/
    page.tsx                  Home: two audiences, recent work, about teaser
    real-estate/page.tsx      Gallery, sky replacement, packages, booking, FAQ
    real-estate/terms/        Licensing terms
    portraits/page.tsx        Gallery, sessions, process, inquiry form
    about/  contact/          About story, contact channels and form
    api/inquiry/route.ts      POST endpoint for every form
    sitemap.ts  robots.ts  not-found.tsx  layout.tsx (business JSON-LD)
  components/
    real-estate/              quote-context (shared state), package-pricing, size-toggle,
                              quote-builder, before-after
    forms/                    fields, inquiry-form, use-inquiry (submit + error mapping)
    photo-gallery.tsx         filters + masonry + <dialog> lightbox
    page-hero.tsx  site-header.tsx  site-footer.tsx  mobile-cta-bar.tsx  content-blocks.tsx
  content/                    ← edit these to change the site's content
    site.ts                   phone, email, service areas, nav
    real-estate.ts            packages, prices, add-ons, FAQ, steps
    portraits.ts              sessions, FAQ, steps
    gallery.ts                every photo: URL, alt text, caption, category
  lib/
    quote.ts                  pure price calculator (shared by browser and server)
    schemas.ts                zod validation derived from content
    email.ts  rate-limit.ts  image-loader.ts  utils.ts
```

**Content lives in `src/content/`.** Changing a price, adding an add-on or adding a photo is a one-line edit. Validation, the quote builder, the pricing table and the structured data all update from the same data.

## Booking flow and security

1. The visitor builds a quote. `lib/quote.ts` calculates the total in the browser.
2. On submit, `POST /api/inquiry` checks the following:
   - **Origin:** same-origin requests only (CSRF protection)
   - **Content type:** `application/json` only, with a 16 KB body limit
   - **Rate limit:** 5 requests per 10 minutes per IP (`lib/rate-limit.ts`)
   - **Validation:** zod discriminated union (`real-estate`, `portrait`, `general`)
   - **Bots:** a honeypot field plus a 3-second minimum fill time. Bots get a fake success so they don't adapt.
   - **Pricing:** the price is recalculated on the server from the selected IDs, so client-sent prices are never trusted
3. Resend emails Victor, with `Reply-To` set to the client. All user input is HTML-escaped.

Security headers are set in `next.config.ts`: CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy. The CSP uses `'unsafe-inline'` for scripts because pages are statically prerendered and can't carry nonces. If you need a strict CSP, see `node_modules/next/dist/docs/app/guides/content-security-policy.md` (SRI option).

> **Serverless note:** the rate limiter is in memory, which means one bucket per instance. For strict limits on Vercel, swap `lib/rate-limit.ts` for `@upstash/ratelimit` and keep the same function signature.

## Images: do this before cancelling Squarespace

Photos are currently loaded from the **Squarespace CDN** through a custom `next/image` loader (`src/lib/image-loader.ts`), which asks Squarespace for the right width (`?format=1000w`). This works today, but **those URLs stop working once the Squarespace site is closed.**

1. Download the original photos from Squarespace (Assets library) or from your own archive.
2. Upload them to an image CDN (Cloudinary, imgix, Vercel Blob plus the Next image optimizer) or into `public/photos/`.
3. Update the `CDN` constant in `src/content/gallery.ts`, the logo URL in `src/content/site.ts`, and `src/lib/image-loader.ts`. If you serve from `/public`, delete the custom loader in `next.config.ts` to use Next's built-in optimizer.
4. Update `img-src` in the CSP in `next.config.ts`.

Also export the logo as **SVG**. It will be sharper and smaller than the PNG.

## TODOs for Victor

Search the code for `TODO(victor)`:

- [ ] **Prices** (`src/content/real-estate.ts`): Standard for 1,500–2,000 sq ft and every 2,000+ price. These show "Custom quote" until filled in.
- [ ] **Before/after pairs** (`comparisons` in `src/content/gallery.ts`): add matching before and after files, and a drag slider replaces the static sky-replacement image.
- [ ] **Business address** for LocalBusiness structured data (`src/app/layout.tsx`).
- [ ] **Testimonials:** the site has none yet. Collect 3–5 real quotes from agents (name, brokerage, headshot) before adding a testimonials section. Don't use placeholder reviews.
- [ ] **Captions and alt text** for portrait photos were written from file names. Check that they're accurate.
- [ ] **Resend:** verify the sending domain, then set the environment variables.
- [ ] **Google Business Profile:** link it and add the review count once there are reviews.

## Deployment

**Vercel (recommended):** import the repo, add the environment variables from `.env.example`, deploy, then point the domain's DNS at Vercel. Every page is static, so they're served from the edge, and only `/api/inquiry` runs as a function.

**Any Node host or Docker:** `npm run build && npm start` (port 3000) behind Nginx or Caddy with TLS. Forward the `Host`/`X-Forwarded-Host` and `X-Forwarded-For` headers, because the API uses them for the origin check and rate limiting.

**Moving the domain from Squarespace:**
1. Deploy and test on the preview URL.
2. Lower the DNS TTL.
3. Point the DNS records at the new host.
4. Submit `sitemap.xml` in Google Search Console.
5. Keep Squarespace until the images have been moved (see above).

## Design system

The Tailwind theme tokens are defined in `src/app/globals.css`:

- **Colour:** Gulf teal (`gulf-*`) is the dominant colour, tide mist (`tide-*`) is the support colour, and twilight rose (`rose-600`) is used only for actions.
- **Type:** Tenor Sans (the existing brand face) for display text, Figtree for body text. Both are self-hosted through `@fontsource`, with no third-party font requests.
- **Print labels:** every photo carries a small caption (`.print-label`), like a photographer's proof print. This is the site's one signature detail.
