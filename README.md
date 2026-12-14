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

The enquiry form uses [Web3Forms](https://web3forms.com/) with the public browser access key supplied by the business owner. `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` can override the key in `lib/site.ts`; a rebuild and redeployment are required after changing it. All enquiry forms share this configuration, including the homepage, contact, startup and location pages. The form includes required-field and phone validation, hCaptcha, a honeypot, rapid duplicate prevention, a 20-second request timeout, inline status, and preserves entered data on errors. Enable hCaptcha in the Web3Forms dashboard to enforce CAPTCHA verification on the server as well. Only explicit provider acceptance clears the form. The hidden access-key field also supports native form submission. **Inbox delivery still needs confirmation with a live browser submission after deployment.**

Run `node --test --test-isolation=none scripts/form-submission.test.mjs` to check provider acceptance, activation errors, rate limits, HTML outages, network failures and timeouts without sending email. The primary deployed host is `https://www.clientoza.in`; use this value for `NEXT_PUBLIC_SITE_URL` in Vercel.
