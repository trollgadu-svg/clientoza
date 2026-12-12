# Clientoza Digital: SEO and lead generation plan

Research snapshot: 7 December 2026. Clientoza is based in Visakhapatnam, Andhra Pradesh, and serves businesses throughout India. Vizag is the main local focus. Clientoza also provides offline service but has no public customer-facing office address. Whether offline work includes visits to customers during stated business hours is being confirmed.

## Final technical review

The 12 December 2026 review found a domain access blocker: Google Public DNS returned NXDOMAIN for both `clientoza.in` and `www.clientoza.in`. Confirm registration, nameservers and Vercel DNS before checking live indexing. The local production build and expanded SEO checker pass. See [SEO_AUDIT.md](SEO_AUDIT.md) for exact counts, implemented fixes and remaining limitations.

## Keyword research status

The map below is **provisional**. Live search results show service pages and local agencies competing for these queries, which supports commercial intent. Search volume, CPC, keyword difficulty and Clientoza rankings are **unknown**: no Clientoza Search Console, Google Ads Keyword Planner or OpenSEO project is connected. Do not publish numeric demand or difficulty claims. Revisit the map with first-party query data and market metrics before assigning final primary keywords.

Observed competition includes [Nithish Software Solutions](https://nssorg.com/) and [Web Technologies India](https://wtindia.co.in/) for Vizag web services, [JS Marketing & Co](https://www.jayasrirammarketing.com/) and [AVR Web Consulting](https://avrwebconsulting.com/) for local marketing, and [OGEN Infosystem](https://www.ogeninfo.com/mobile-app-development/) for national app development. These are examples from live search results, not a complete ranking audit. Clientoza's page should describe its genuine local availability without implying that clients can visit a public office.

## Provisional page and intent map

| Page | Primary theme and intent | Secondary phrases to answer on the same page |
| --- | --- | --- |
| `/` | Clientoza Digital brand and software company in Visakhapatnam; navigational/commercial | Based in Visakhapatnam, websites, software, digital marketing across India |
| `/locations/visakhapatnam/` | Web development and digital marketing services in Visakhapatnam; local commercial | Website development company in Vizag, web design in Visakhapatnam, digital marketing agency in Vizag, SEO services in Vizag |
| `/services/website-development/` | Website development services across India; commercial | Business websites, redesign, responsive design |
| `/services/website-development/web-application-development/` | Web application development; commercial | Browser-based workflow tools, interactive web apps |
| `/services/website-development/wordpress-development/` | WordPress development; commercial | CMS websites, WordPress redesign and support |
| `/services/ecommerce-development/` | E-commerce website development; commercial | Store design, product catalogues, checkout journeys |
| `/services/mobile-app-development/` | Mobile app development; commercial | Android, iOS, cross-platform apps |
| `/services/custom-software/` | Custom software development; commercial | CRM, business workflow tools, dashboards |
| `/services/search-engine-optimisation/` | SEO services; commercial | Technical SEO, on-page SEO, audits |
| `/services/digital-marketing/` | Digital marketing services; commercial | Campaign planning, paid media, measurement |
| `/services/digital-marketing/google-ads-management/` | Google Ads management; commercial | Search campaigns, landing pages, conversion tracking |
| `/services/digital-marketing/performance-marketing/` | Performance marketing services; commercial | Paid campaign review and optimization |
| `/services/social-media-marketing/` | Social media marketing services; commercial | Account management, content calendars, social advertising |
| `/insights/` and articles | Business questions; informational | Link contextually to relevant commercial service pages |

The homepage and parent service pages represent nationwide availability. The Visakhapatnam page explains the real home base and local options, with links to the relevant services. The service pages use India in their titles and `areaServed` schema where appropriate, while the Vizag page has a city-specific title and City `areaServed` schema. Do not create near-identical pages for other cities merely to target more keywords. Add a city page only if there is a genuine service reason, distinct useful information and evidence for it. Keep national service pages focused on each service so the local hub and service pages answer different needs. [Google's people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) favors useful, original information over mass-produced keyword pages.

## Measurement and account setup

1. Publish the static export on the canonical `https://clientoza.in/` domain with HTTPS and one preferred host. Set the `www` redirect in Vercel's domain settings. Add redirects for known historical URLs only if a migration list exists.
2. Create and verify a Google Search Console **Domain property** for `clientoza.in` through DNS, or use a URL-prefix property and set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Submit `https://clientoza.in/sitemap.xml`, inspect the homepage, Visakhapatnam page, top service pages and a few articles, then request indexing for priority pages where available. [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
3. Add the site to Bing Webmaster Tools, preferably by importing the verified Search Console property, or use its meta verification code in `NEXT_PUBLIC_BING_SITE_VERIFICATION`. Submit the same sitemap. [Bing verification guidance](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b).
4. Create a GA4 web data stream and set `NEXT_PUBLIC_GA_MEASUREMENT_ID`. Analytics loads only after a visitor accepts the site notice. Test page views and the `generate_lead`, `whatsapp_click`, `email_click` and `consultation_cta_click` events in GA4 DebugView; mark `generate_lead` as a key event after confirming it fires only on provider-accepted submissions. [GA4 recommended lead event](https://support.google.com/analytics/answer/9267735).
5. Review actual Search Console queries and landing-page enquiries monthly. Add search-volume and competition metrics from a Clientoza-owned Keyword Planner or SEO project before finalizing the keyword map.

## Form launch checks

The form sends to the verified `clientozadigital@gmail.com` address through FormSubmit AJAX unless a Web3Forms access key is configured. FormSubmit requires the mailbox owner to confirm the first activation email. If switching to Web3Forms, create an access key for the verified mailbox, add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, enable hCaptcha in the Web3Forms dashboard, and submit a live test. The Web3Forms access key is designed to be public in browser forms; do not put unrelated private credentials in public environment variables. [Web3Forms API reference](https://docs.web3forms.com/getting-started/api-reference), [hCaptcha setup](https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha), [FormSubmit activation help](https://formsubmit.co/help).

For both providers, verify the inbox receives the full field set, subject and reply-to, and test a provider error and a network failure. `hello@clientoza.in` remains a placeholder until that mailbox is created and verified; update the single contact configuration only then.

## Local search and Google Business Profile

The earlier online-only description was incorrect: Clientoza also provides offline service and has no public customer-facing office. Under [Google's current eligibility rules](https://support.google.com/business/answer/13763036), a business must make in-person contact with customers during its stated hours. A business that travels to customers at their physical locations can have one service-area Business Profile without a storefront; it should [hide its address and specify the genuine service area](https://support.google.com/business/answer/3038177). Confirm that Clientoza's offline work includes those customer visits before creating a profile. Do not invent an office or use a virtual office. Keep the site's Visakhapatnam copy accurate about available online and offline arrangements; no public address is needed in the page or structured data.

## Ongoing organic growth

- Build trust on the nationwide service pages with verified project scope, actual screenshots, specific deliverables and clear explanations of who each service is for. Update case studies as client permissions and outcomes become available.
- Add genuine Vizag details to the local page when available, such as confirmed local project examples or how local consultations work; do not claim a public office or published address.
- Publish useful service-specific explainers that answer buyer questions, then link to the relevant service page. Start with website scope, app first-release planning, e-commerce checkout and software workflow discovery.
- Add industry articles only where Clientoza can give practical, accurate examples. Use the existing industry pages as the destination for industry context.
- Improve genuine project case studies when client permission, screenshots, technology details and verified outcomes become available. Keep concept work labelled as concept work.
- Maintain the single Visakhapatnam page with accurate service availability and genuine local examples if they become available. Avoid mass-produced city pages.
- Seek relevant partnerships, local business directories and citations only with accurate business details. Ask real customers for honest feedback when there is a completed relationship; do not create fake reviews or buy links.
- Review form completion, contact clicks, search queries, indexed pages, broken links and image performance each month. Adjust content and calls to action based on actual enquiries, not traffic alone.
