# Clientoza Digital SEO audit

## Live deployment review: 14 December 2026

**The domain is connected.** Public DNS now resolves the apex and www hosts. HTTPS works, and Vercel permanently redirects the apex to https://www.clientoza.in/. This supersedes the 12 December DNS finding below.

### Main finding and correction

All **178 live sitemap pages return HTTP 200**, but every page declares the non-www URL as canonical while the actual final URL uses www. The sitemap and social URLs also use the redirecting host. The shared default site URL and environment example now use **https://www.clientoza.in**, aligning canonical tags, structured data, social URLs, robots and sitemap output with the existing Vercel redirect. These are local changes and require deployment. If Vercel has NEXT_PUBLIC_SITE_URL set, change it to https://www.clientoza.in before rebuilding.

Google recommends consistent preferred URLs across redirects, canonical tags and sitemap entries. This correction removes conflicting host signals; it does not guarantee a particular rank. [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

### Live checks

| Check | Result on 14 December |
| --- | --- |
| DNS and HTTPS | Both hosts resolve; HTTPS is reachable. |
| Host and protocol redirects | HTTP to HTTPS and apex to www return 308. |
| Sitemap pages | 178 of 178 return HTTP 200 after redirects. |
| Titles/descriptions | Present and unique across the 178 pages. |
| H1/indexability | One H1 per sitemap page; no unexpected noindex found. |
| Canonical/social URLs | Host mismatch on 178 pages; corrected in local configuration. |
| Structured data | JSON-LD parses on the live pages. |
| Referenced assets | All 43 distinct checked live assets return HTTP 200. |
| Missing page | A nonexistent URL returns HTTP 404 with noindex. |
| Thank-you page | Returns 200 with noindex, nofollow; absent from sitemap. |
| Robots | Allows crawling; sitemap reference will use www after redeployment. |
| Local rebuilt export | 182 HTML files, 178 sitemap URLs, 15,766 internal links and 44 assets pass the export checker. |
| Build and types | Production build and TypeScript checks pass. |

The live checks used direct HTTPS requests to every sitemap URL, checked page metadata and JSON-LD, and fetched referenced assets. Search Console index coverage, Google positions, keyword volumes and field Core Web Vitals were not available. A reachable page is not proof of Google indexing. The earlier content review still applies: improve genuine evidence on the priority service pages and review the 100 repetitive subservice pages before expanding the sitemap.

### Enquiry delivery

The production form validates correctly in Chrome, but the hosted FormSubmit POST did not respond within the diagnostic window. Direct tests timed out after 20 and 30 seconds, while the browser remained on Sending enquiry. Browser preflight requests returned HTTP 200 with appropriate CORS headers. Therefore a preflight rejection was not observed. On 12 December, the provider had explicitly reported that mailbox activation was required; the owner now reports that the activation link does not open. Current activation and inbox delivery remain unverified.

The local form now aborts after 20 seconds, distinguishes activation/rate-limit/network/provider errors, preserves inputs, and offers the entered details via WhatsApp or email. It records the actual page origin for local and live tests, and explains the 20-character message minimum. No automatic resubmission is performed because a timed-out request may still have been processed. Six automated provider-response tests pass. Browser checks passed for Contact, Startups, homepage and Vizag forms at 390px: validation, activation errors, HTML outages, success/reset, duplicate prevention and network recovery. A stalled request also aborted after 20 seconds, re-enabled the submit button and preserved the message. These fixes prevent an indefinite Sending state; they do not repair an unavailable external provider or activate a mailbox.

### Next actions

1. Deploy the local form and host corrections; use NEXT_PUBLIC_SITE_URL=https://www.clientoza.in if that variable exists in Vercel.
2. Complete FormSubmit activation and confirm a real inbox delivery, or configure the existing Web3Forms integration with a public key created for the business inbox.
3. Verify Search Console and submit https://www.clientoza.in/sitemap.xml. Inspect the homepage, Vizag page, startups page and main service pages after deployment.

## Previous review: 12 December 2026

The following is the historical pre-deployment review. Its DNS and deployment status have been superseded by the live check above.

**Final review:** 12 December 2026

**Market:** Visakhapatnam (Vizag), with services across India

**Scope:** production static export, all-page technical checks, content sampling, public DNS and qualitative web search. This is not a measured Google ranking report.

## Verdict

**Resolve the public domain first.** Google's public DNS resolver returned `Status: 3` (NXDOMAIN) for both `clientoza.in` and `www.clientoza.in`, with no address answers. Local DNS also returned `ENOTFOUND`, and HTTPS fetches failed. The site cannot be crawled at these hosts while that condition persists. This does not establish whether the domain was previously indexed, or whether its registration has expired: check registration and DNS delegation with the registrar.

The local production export passes the checks below. That makes it technically prepared for deployment; it does not establish live indexing, search positions or enquiries. Google's [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) explicitly says there is no automatic way to rank first.

## What was fixed in this review

- Added a shared page metadata helper across all 178 indexable pages. Each page now has its own social title, description and preferred URL, with an available preview image. Previously most service pages shared the homepage social URL and title; the Vizag and startup pages had no Open Graph image.
- Kept the existing page titles, descriptions and canonical URLs, with more specific descriptions for the five priority services. A canonical identifies the preferred address for a page.
- Replaced SVG article social previews with the existing PNG brand card. The original vector article covers remain on the pages; actual portfolio screenshots remain their own social images where available.
- Expanded website development, mobile application development, custom software, SEO and digital marketing pages with distinct scope choices, quotation inputs and service-specific FAQs. Their H1 headings now explicitly name the service.
- Added relevant related-service links instead of recommending the same first three services on every priority page. Added the Vizag link to the custom software page as well.
- Preserved the accurate starter prices: website from ₹3,999 and basic mobile app from ₹7,999, with limited scope and separately quoted costs.
- Extended the static export checker to validate page-specific social metadata, referenced images, stylesheets, scripts and icons alongside the existing SEO checks.

## Verified results

| Check | Final result |
| --- | --- |
| TypeScript | Passed `npm run typecheck`; production build's TypeScript pass also succeeded. |
| Production build | Passed `npm run build`; 185 generated routes including metadata and special routes. |
| Exported HTML | 182 files checked: 178 indexable pages, thank-you and three not-found outputs. |
| Titles and descriptions | Present and unique on the normal pages checked; special not-found outputs are excluded from uniqueness checks. |
| Main heading | Exactly one H1 on every normal page checked. |
| Internal links | 15,766 links resolve to exported files. |
| Sitemap | 178 unique URLs, matching the indexable page set and excluding thank-you/not-found pages. |
| Robots and canonicals | Crawl permission and matching sitemap reference; correct preferred URLs on indexable pages; thank-you is noindex. |
| Structured data | JSON parses; Organization and WebSite exist globally; Service exists on service pages; local Service and Breadcrumb exist on the Vizag page. No LocalBusiness claim or invented public office was added. This is not a Google Rich Results Test. |
| Social previews | Page-specific titles, URLs, descriptions and available raster preview images pass on every indexable page. |
| Referenced assets | 44 distinct HTML-referenced local assets exist, including image sources, social images, CSS, JavaScript and icons. This does not count every lazy-loaded or CSS-referenced asset. |
| Image accessibility | All static HTML image elements have an alt attribute. This checks presence, not the editorial quality of every description. |
| Layout sample | Website scope cards fit a 390px mobile viewport; SEO scope cards fit a 1440px desktop viewport, with no document horizontal overflow in either check. |
| Domain | Public DNS returned NXDOMAIN for apex and www; public HTTPS unavailable during this review. |
| Google visibility and speed | Rankings, index coverage, live Core Web Vitals and conversion performance are not established. |

The first build attempt failed while Next.js tried to remove a OneDrive reparse directory in its generated cache. No Node process was running. Clearing only the verified workspace `.next` directory and rebuilding resolved it; no source or website content was deleted.

## Priority 1: domain, deployment and measurement

1. Check that `clientoza.in` is registered, active and using the intended nameservers. Add the domain to the correct Vercel project and use the exact DNS records Vercel provides. This review did not alter DNS or deploy the site.
2. Publish with HTTPS at `https://clientoza.in/`. Configure the `www` host to redirect to the preferred host. Check the homepage, a service page, the sitemap, robots file and a nonexistent URL on the live deployment; the nonexistent route must return HTTP 404.
3. Verify a Search Console Domain property through DNS. Submit `https://clientoza.in/sitemap.xml` and inspect the homepage, Vizag page, five priority services and `/startups/`. A sitemap helps discovery but does not guarantee indexing. [Google's sitemap documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
4. Configure GA4 if wanted, verify the consent flow and test real enquiries. The hosted form is configured, but inbox delivery/provider activation is not proven by HTML checks. Record qualified enquiries alongside impressions and clicks.

**Why this is first:** useful content cannot attract search visits on a host that currently does not resolve. Another round of keyword copy changes cannot address that access problem.

## Priority 2: strengthen evidence on the priority pages

The five priority service pages now explain scope and buyer decisions. Their next improvement needs genuine business evidence:

- Add one approved, relevant case study per service: the actual problem, work delivered, real screens and any outcome that was measured. A website screenshot does not prove an SEO or advertising result.
- Add real founder/team names and roles to About if the business wants them public; do not invent credentials, headcount or experience.
- Keep concept portfolio work identified as concepts. Do not present prototype screens as a released client system or invent testimonials.
- On the Vizag page, explain the actual arrangement for local consultation when confirmed. Do not add a walk-in office, address, local client list or travel commitment without evidence.

These additions can help visitors judge the offer and establish first-hand experience. Their ranking impact is unknown. Google's [helpful-content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) emphasizes original information, substantial coverage and clear evidence of expertise.

## Priority 3: review the 100 subservice pages before expanding

The existing subservice pages contain different introductions, problems and deliverables, but repeat the same process and FAQ structure. The reviewed business-website and technical-SEO pages give relatively little distinct decision support compared with the expanded parent pages. This is a content-quality opportunity, not proof of a penalty or indexing exclusion.

Review the most relevant subservices first: business websites, redesigns, web applications, WordPress, cross-platform apps, CRM workflows and technical/on-page SEO. Add concrete scope decisions and approved examples where available. Merge overlapping pages only after considering their distinct purpose and any live Search Console data; do not blanket-noindex or redirect 100 pages without that review. Avoid adding near-identical city pages.

## Query-to-page map

These are intent themes, not measured keyword volumes or Google positions.

| Search intent | Main destination | Status / next step |
| --- | --- | --- |
| Software company in Vizag / Visakhapatnam | `/` | Company positioning and four main service links already present; add verified people and work evidence. |
| Website developer / digital marketing / SEO in Vizag | `/locations/visakhapatnam/` | Genuine base and local service information, scope links and FAQs present; clarify real consultation arrangements. |
| Website development services India | `/services/website-development/` | Added scope choices, starter-price context, editing, launch and maintenance answers. |
| Mobile application development India | `/services/mobile-app-development/` | Added platform, backend, entry-price and release-scope guidance. |
| Custom software development India | `/services/custom-software/` | Added workflow, integration, rollout, pricing and handover guidance. |
| SEO services India | `/services/search-engine-optimisation/` | Added technical/local/content work, measurement and realistic expectations. |
| Digital marketing services India | `/services/digital-marketing/` | Added campaign scope, ad-spend separation and qualified-enquiry measurement. |
| Affordable / low-cost website and app development | `/startups/` | Keep ₹3,999/₹7,999 scope and exclusions prominent; no unsupported all-inclusive promise. |

## Other findings and decisions

| Area | Finding | Decision |
| --- | --- | --- |
| New price guides | Starter page and expanded service FAQs answer the immediate price questions. | Runner-up: deepen these pages and verify demand after launch before adding another similar page. Domain access is the demonstrated blocker. |
| Homepage | Software-company positioning, local base, India coverage and service links are already crawlable. | Preserve the design; no extra keyword blocks added. |
| Industries | Retail and education samples have different contexts and use cases, but limited verified industry-specific evidence. | Add approved examples as available; do not invent industry client experience. |
| Insights | Launch-checklist and product-choice samples offer practical guidance and organisational authorship. | Keep useful guides; review displayed publication dates at actual launch, as current dates record content preparation. |
| Portfolio | LoveVerse and DevPawn samples describe scope and show public captures; concepts are separate in the project data. | Preserve accurate claims; add measured results only when supplied. |
| Structured data | Core Organization/WebSite/Service/Breadcrumb markup already exists. | No invented ratings, FAQs-as-ranking-promises or public address added. |
| Local Business Profile | User confirmed offline service, but customer-premises visits during stated hours remain unconfirmed. | Check eligibility before creating a service-area profile; keep address hidden if eligible. [Google's rules](https://support.google.com/business/answer/3038177). |
| Performance | Static assets exist and sampled layouts fit; no live field data is available. | Measure the deployed site; do not claim a Lighthouse score or Core Web Vitals pass from these checks. |

## Evidence and limitations

- Repository checks cover every exported HTML page with `node scripts/verify-export.mjs`. Content was inspected across homepage, Vizag, startup, parent and nested services, industry, portfolio and insight page families. No claim is made that every paragraph received a separate editorial review.
- On 12 December 2026, GET requests to Google's DNS-over-HTTPS JSON endpoint for `clientoza.in` and `www.clientoza.in`, type A, returned HTTP 200 with DNS status 3 and empty answers. Local lookup returned ENOTFOUND. HTTP success from the resolver is not a successful DNS answer. [Google's DNS API documentation](https://developers.google.com/speed/public-dns/docs/doh/json).
- Web checks of homepage, robots and sitemap failed. Search queries included `site:clientoza.in`, `website development company Visakhapatnam SEO services` and `affordable website development India mobile app development`. These were qualitative discovery queries, not a location-controlled Google top-20 ranking capture. No numerical rank, keyword volume, backlink deficit or traffic forecast is asserted.
- OpenSEO connection was available but had no Clientoza project. Project creation was left pending the connector's requested confirmation; no paid crawl or keyword research was run, and no other project's data was used.
- Search Console, GA4, real form delivery and live hosting settings were not verified. No rankings or enquiry increases can be attributed to these edits yet.
