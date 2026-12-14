# Clientoza Digital website

Clientoza Digital's static website. Built with Next.js App Router, TypeScript, Tailwind CSS, Lucide icons and static export for Vercel.

## Run locally

```bash
npm ci
npm run dev
```

`npm run build` generates the static site in `out/`. For a local export preview, run `python -m http.server 3000 --directory out` after building. On Vercel, import the source as a Next.js project; no server or database is required. See [LAUNCH_HANDOVER.md](LAUNCH_HANDOVER.md) for the current QA status and later deployment steps.

## Business details

The verified email and WhatsApp number provided for this project are defaults in `lib/site.ts`. Clientoza is based in Visakhapatnam, serves businesses across India and also provides offline service, but has no public customer-facing office address. `NEXT_PUBLIC_BASE_LOCATION` and `NEXT_PUBLIC_SERVICE_AREA` configure these separate facts. Copy `.env.example` to `.env.local` to override the details or add real social URLs. Social links are hidden until configured.

The enquiry form uses [FormSubmit AJAX](https://formsubmit.co/ajax-documentation) by default, using the public recipient identifier supplied by FormSubmit for the business inbox. Configure it with `NEXT_PUBLIC_FORMSUBMIT_ID`; the private activation link must never be added to site code. The mailbox owner must **activate the form** from FormSubmit's confirmation email after the first submission. If you prefer Web3Forms, create an access key for the verified inbox and set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`; then enable hCaptcha in its dashboard. The access key is a public browser form key. The form includes required-field and phone validation, a honeypot, rapid duplicate prevention, a 20-second request timeout, inline status, and preserves entered data on errors. Activation failures and uncertain delivery remain errors; only explicit provider acceptance clears the form. **Delivery remains unverified until activation and a live inbox test.**

For analytics, create a GA4 web stream and set `NEXT_PUBLIC_GA_MEASUREMENT_ID`. The site will then show an analytics choice; GA4 loads only after acceptance. The form tracks `generate_lead` after the provider accepts a submission, plus WhatsApp, email, and consultation clicks. Add Search Console and Bing verification tokens from the relevant accounts if using HTML meta verification. Rebuild and redeploy after changing public environment values. See [SEO_GROWTH_PLAN.md](SEO_GROWTH_PLAN.md) for keyword mapping, the local search approach, account setup, testing, and growth work.

The portfolio contains 25 entries: seven public website captures, twelve UI previews based on supplied project scope, and six original product concepts using sample content. Each visual type is labelled on the site. `lib/portfolio.ts` is the source for descriptions, categories, relationships and links. See `PORTFOLIO_ASSETS.md` for image provenance.

StakleMeet and Manortha are shown without outbound live-site links, as requested. Testimonials remain omitted until real feedback is supplied.

The site now includes 100 dedicated subservice pages under the ten requested categories, plus 11 broader service pages. The catalogue follows the supplied Phase 2 brief; the business should confirm it can deliver every listed offering before launch. Each subservice page has its own introduction, problem, approach, deliverables and audience. The service directory and XML sitemap link to every page.

The standalone `/startups/` page presents scoped starting packages for a business website from ₹3,999 and a basic mobile app from ₹7,999. It includes guidance, process, project examples, FAQs and a dedicated version of the hosted enquiry form. The starting prices exclude separately quoted costs unless included in the written proposal.

The Insights section contains ten original articles with unique vector covers, Clientoza Digital as the organisational author, and publication and modification dates. `lib/insights.ts` stores the editorial dates. They currently use 7 December 2026, when this content was prepared; update those dates if publication occurs later. The vector covers can be regenerated with `node scripts/generate-insight-art.mjs`.

Legal pages are starter content. The business should review legal copy, project publication permissions and enquiry delivery before launch. A Google Business Profile may be appropriate as a service-area business if Clientoza visits customers in person during stated hours; the business address should remain hidden from customers. See [SEO_GROWTH_PLAN.md](SEO_GROWTH_PLAN.md).

## Site structure

- `lib/site.ts`: contact configuration, services and industries.
- `lib/service-catalogue.ts`: 100 focused service descriptions and nested routes.
- `lib/service-guides.ts`: scope, quotation guidance and FAQs for the five priority services.
- `lib/page-metadata.ts`: complete page-specific social metadata with shared image defaults.
- `lib/portfolio.ts`: 19 portfolio entries and category relationships.
- `lib/insights.ts`: original article content, categories and editorial dates.
- `app/portfolio/`, `app/industries/`, `app/services/`, `app/insights/`: static page routes.
- `app/locations/visakhapatnam/`: confirmed local service area page.
- `app/startups/`: standalone startup landing page and styles.
- `components/enquiry-form.tsx` and `components/analytics.tsx`: hosted form and consent-based measurement.
- `public/portfolio/`: web optimized project visuals.
- `public/insights/`: ten original vector article covers.
- `public/og-clientoza.png`: social sharing image, regenerated with `node scripts/generate-social-image.mjs`.

Run `node scripts/verify-export.mjs` after `npm run build` to check generated pages, titles, descriptions, canonicals, sitemap coverage, schema, social previews, referenced assets and internal links. Run `node scripts/generate-route-catalogue.mjs` to refresh [ROUTE_CATALOGUE.md](ROUTE_CATALOGUE.md). Local browser QA helpers are `scripts/qa-browser.mjs` and `scripts/qa-interactions.mjs`; the interaction suite mocks form provider responses and does not prove email delivery.

## Brand files

`public/logo-dark.svg`, `public/logo-light.svg`, `public/social-logo.svg` and `app/icon.svg` contain the Clientoza C mark. The shared header and footer use the same mark through `components/brand.tsx`. `scripts/generate-brand-raster.mjs` regenerates the PNG favicon fallback, Apple touch icon and social share image.

Run `node --test --test-isolation=none scripts/form-submission.test.mjs` to check provider acceptance, activation errors, rate limits, HTML outages, network failures and timeouts without sending email. The primary deployed host is `https://www.clientoza.in`; use this value for `NEXT_PUBLIC_SITE_URL` in Vercel.
