## Web3Forms switch ? 14 December 2026

The business owner supplied a public Web3Forms access key, now configured as the shared site default. All enquiry forms use Web3Forms, with hidden fields for native POST and the existing client-side CAPTCHA, timeout and recovery handling. The privacy page selects Web3Forms automatically.

A browser request from https://www.clientoza.in/contact/ returned HTTP 200 and `success: true` with "Form submitted successfully!". Test subject: "Clientoza - Web3Forms browser delivery test". Inbox receipt still requires the mailbox owner to confirm. Command-line requests encountered Cloudflare verification; the browser request was accepted. This tested provider acceptance, not completion of the visible hCaptcha by a visitor.

Deploy the updated code to apply this change to the public forms. If Vercel already sets NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY, ensure it matches the supplied key; a rebuild is required. Enable hCaptcha in the Web3Forms dashboard to enforce the existing CAPTCHA server-side. Earlier FormSubmit activation instructions below are historical.

# Clientoza Digital launch handover

## Update: 14 December 2026

The live domain now resolves and redirects to https://www.clientoza.in/. All 178 sitemap pages return HTTP 200. The deployed canonical/sitemap host still points to the apex; local configuration now uses www and needs redeployment. Set NEXT_PUBLIC_SITE_URL=https://www.clientoza.in in Vercel if the variable is configured. See SEO_AUDIT.md for the complete live recheck.

FormSubmit requests timed out in direct and browser tests; successful inbox delivery remains unverified. The owner reports that the activation link does not open. Local changes add a 20-second timeout and recovery messages without clearing entered details. Complete provider activation or supply a Web3Forms key, then verify an actual received email. Earlier dated delivery notes below are historical.

Prepared 7 December 2026. The website is locally built and QA checked. The owner has chosen to deploy later, so the public domain, live email delivery, analytics and search accounts remain unverified.

## Current status

| Item | Status |
| --- | --- |
| Next.js static production build | Passed: 180 generated routes, including assets and metadata routes |
| Indexable sitemap URLs | 173; see [route catalogue](ROUTE_CATALOGUE.md) |
| Exported HTML and internal links | Passed: 177 HTML pages, 15,310 internal links, 100 nested service pages |
| Responsive QA | Checked at 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels |
| Core interactions | Passed local browser checks for navigation, dropdowns, portfolio filter, FAQs and mocked contact/startup form flows |
| Vercel deployment and `clientoza.in` | Pending owner deployment and domain access |
| Actual enquiry email delivery | Pending provider recovery, FormSubmit activation and a live inbox test; live endpoint returned HTTP 521 on 7 December 2026 |
| Google Search Console, Bing and GA4 | Pending account IDs/ownership and live domain |
| Live Lighthouse / PageSpeed scores | Pending deployment; no score is claimed |

## Source and configuration

The source is this workspace. No Git remote or Vercel project is connected yet, so there is no repository or deployment URL to hand over. Install with `npm ci`, run `npm run typecheck`, then `npm run build`. `next.config.ts` exports a static `out/` directory with trailing slash URLs and unoptimized, locally served image files. There is no backend, database or authentication.

The `postbuild` step copies segment data files to the paths requested by Next.js when the export is built on Windows. It copied 174 files during local QA; a Linux build with correct output needs no copies. Representative nested service, project and contact segment URLs returned HTTP 200 after the fix. This avoids 404 requests during page prefetching on the Windows export. See the upstream [Next.js Windows export issue](https://github.com/vercel/next.js/issues/92339).

The OneDrive workspace intermittently locked an `out/` folder during repeated local builds (`EBUSY`); a retry completed successfully. If that recurs, build from a normal local checkout outside a synchronised folder. Vercel builds from its own checkout.

The brand assets are `public/logo-dark.svg`, `public/logo-light.svg`, `public/social-logo.svg`, `app/icon.svg` and `public/og-clientoza.png`. The original palette and layout live in `app/globals.css`; `components/brand.tsx` renders the shared mark. Project image provenance is in [PORTFOLIO_ASSETS.md](PORTFOLIO_ASSETS.md).

The route catalogue lists every indexable URL. It is generated from `out/sitemap.xml` and exported HTML with `node scripts/generate-route-catalogue.mjs`. The services section lists 11 parent pages and 100 focused subservice pages. Source descriptions are in `lib/site.ts` and `lib/service-catalogue.ts`. There are eight industry pages, twenty project pages, ten insights articles and a standalone `/startups/` page with ₹3,999 website and ₹7,999 basic app starting packages.

## Contact system

- Verified email: `clientozadigital@gmail.com`.
- Verified WhatsApp: `+91 7095090938`; the shared message is configured in `lib/site.ts`.
- FormSubmit AJAX is the active provider because no Web3Forms key was supplied. The browser posts to `https://formsubmit.co/ajax/clientozadigital@gmail.com`. FormSubmit requires the mailbox owner to activate the form from its first confirmation email. **A successful mock response is not proof of inbox delivery.** A clearly labelled live test request on 7 December 2026 received HTTP 521 from FormSubmit twice, including after its suggested retry interval. No acceptance or delivery was observed. Retry when its service recovers, or configure the documented Web3Forms option.
- After deployment, submit one genuine enquiry, activate FormSubmit if prompted, submit again and confirm arrival in the Gmail inbox, including spam. Check the response and error state in the browser. Do not use a sensitive real customer message for this test.
- The form has required fields, email/phone/URL validation, consent, a honeypot, duplicate suppression and inline status. Optional Web3Forms and hCaptcha settings are documented in `.env.example` and `README.md`.
- WhatsApp and `mailto:` actions are wired in the header, footer and floating/mobile contact controls. They still need a device-level post-deployment click check.

## Vercel and domain setup when ready

1. Put the source in the owner's Git repository, then import it into a new Vercel project using the Next.js preset. Use `npm ci` for install and `npm run build` for build. The static export is `out/`; verify the project serves that output and inspect a preview deployment before adding the domain.
2. Set production environment values from `.env.example` in Vercel before the production build. Keep the verified email, WhatsApp, `NEXT_PUBLIC_BASE_LOCATION=Visakhapatnam, Andhra Pradesh`, `NEXT_PUBLIC_SERVICE_AREA=India`, and `NEXT_PUBLIC_SITE_URL=https://clientoza.in`. Leave LinkedIn and Instagram unset until real profile URLs exist; they are hidden while unset. All `NEXT_PUBLIC_*` values are public browser/build values, so never put a private credential there.
3. Add `clientoza.in` and `www.clientoza.in` in Vercel's Domains settings. Use the **exact DNS records shown for that Vercel project** at the owner's DNS provider. Configure `www` to redirect to the apex `https://clientoza.in` in Vercel. The canonical metadata and sitemap already use the apex domain.
4. Wait for DNS verification and HTTPS provisioning. Open `/`, `/startups/`, `/contact/`, a parent service, a nested service, an industry, a project, an insight and `/locations/visakhapatnam/` over HTTPS. Check an unknown URL returns the exported 404 page. Confirm `https://clientoza.in/robots.txt` and `/sitemap.xml` load.
5. Rebuild/redeploy after changing any public environment setting, including the form provider, social URLs, GA4 ID or verification tokens.

Vercel's [custom-domain guide](https://vercel.com/docs/domains/set-up-custom-domain) explains project-specific DNS records; its [domain redirect guide](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting) covers the alternate hostname. The static export follows [Next.js static export](https://nextjs.org/docs/app/guides/static-exports); redirects are configured at the hosting layer because this architecture does not use a Next.js server.

## SEO and measurement

The production export has unique titles and descriptions, one H1 per indexable page, canonical URLs, crawlable HTML, image alt text, internal links, `robots.txt`, an XML sitemap, and valid JSON-LD for Organization, WebSite and relevant Service/Breadcrumb pages. `/thank-you/` is `noindex`; the generated 404 is outside the sitemap. No unsupported office address, LocalBusiness schema, fabricated rating, statistics or testimonials are published. Clientoza is based in Visakhapatnam and serves businesses throughout India. The main service pages describe national coverage; the Vizag page addresses the genuine local base. The owner has clarified that Clientoza also provides offline service and has no public customer-facing office. Google Business Profile eligibility depends on whether the business visits customers in person during stated hours. If it does, use one service-area profile and hide the address; do not list a virtual office. See [Google's eligibility rules](https://support.google.com/business/answer/13763036) and [service-area guidance](https://support.google.com/business/answer/3038177).

After deployment, verify a Google Search Console Domain property with the DNS TXT value supplied by Google, submit `/sitemap.xml`, inspect important service and Visakhapatnam URLs, and monitor coverage. Connect Bing Webmaster Tools if desired. Search Console and Bing verification tokens can also be supplied through the optional public environment variables in `.env.example` when using URL-prefix verification. No tokens or accounts are available now.

GA4 is off until `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set. When configured, the site asks for consent and loads GA4 only after acceptance. Test page views and `generate_lead`, WhatsApp, email and consultation events in GA4 DebugView after a live deployment. No measurement ID or event data is available now.

## Performance and content review

The portfolio has twenty 1200 px WebP originals (1.22 MB total, 104 KB largest) and twenty generated 640 px WebP variants (482 KB total) selected through `<picture>`; card images load lazily. The hero has no large bitmap, Google Fonts are preconnected, and GA4 is absent until enabled. Record actual mobile and desktop PageSpeed Insights and Lighthouse results on the public URL, then address measured issues. No live score has been measured.

Before publication, review that every listed service can genuinely be delivered, obtain permission for all named project claims and images, verify the Bhurv Group destination manually before restoring its outbound link, and review the Privacy, Cookie and Terms pages as business/legal copy. The Instagram example remains a comment in `.env.example`, never a public link. Insight dates currently read 7 December 2026; change them if publication occurs on a later date. Add only genuine testimonials when available.

## Local verification commands

### 11 December 2026 trust and enquiry review

The homepage now leads with direct captures of DevPawn, LoveVerse and StakleMeet, followed by concise information about live work, written scope and contact options. The selected project grid keeps Five63 and the clearly labelled representative e-commerce example, while favouring live website captures for the other slots. About and service pages now prioritise genuine captures in their selected work. Portfolio cards visibly distinguish live sites from illustrative studies. The contact page places its form near the top on mobile and explains the proposal process. When the hosted form returns an error, it offers WhatsApp and email links prefilled with the visitor's entered details.

The static build and TypeScript check passed. Export verification checked 177 HTML pages and 15,308 internal links. Browser checks at 360 and 390 px mobile widths and 1440 px desktop width found no horizontal overflow in the sampled templates. FormSubmit delivery remains unverified as described above; the fallback links are not a substitute for the required post-deployment inbox test.

```bash
npm ci
npm run typecheck
npm run build
node scripts/verify-export.mjs
node scripts/generate-route-catalogue.mjs
```

For interactive QA, serve `out/` on `127.0.0.1:3000`, start Chrome with a DevTools endpoint on port 9222, then run `node scripts/qa-interactions.mjs`. `scripts/qa-browser.mjs` captures viewport geometry and optional screenshots. These scripts test local UI and mock provider responses; they do not contact the real form service.
