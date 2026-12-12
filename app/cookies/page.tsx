import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/lib/site";

export const metadata: Metadata = withPageMetadata({ title: "Cookie Policy", description: "How browser storage and optional analytics are used on the Clientoza Digital website.", alternates: { canonical: "/cookies/" } });

export default function CookiesPage() {
  const provider = contact.web3FormsAccessKey ? "Web3Forms" : "FormSubmit";
  return <main id="main"><section className="page-hero legal-hero"><div className="container"><span className="section-kicker">WEBSITE INFORMATION</span><h1>Cookie Policy<span className="page-hero-dot">.</span></h1><p>How browser storage relates to this website.</p></div></section><div className="container legal-content">
    <section><h2>Analytics choice</h2><p>{contact.gaMeasurementId ? "Google Analytics 4 is available on this website but does not load until you allow analytics. Your choice is saved in your browser's local storage so we can respect it on later visits. You can reopen the choice using Analytics settings in the footer." : "Google Analytics is not active because no measurement ID is configured. No analytics cookies are set by Clientoza Digital at present. If analytics is configured later, it will load only after you allow it."}</p></section>
    <section><h2>External services</h2><p>Our enquiry form uses {provider} to process submissions and help prevent spam. A CAPTCHA may load on form pages, depending on the configured provider. The site also requests fonts from Google Fonts. External project links, WhatsApp and social sites may use their own browser storage when you visit them.</p></section>
    <section><h2>Managing storage</h2><p>Most browsers let you inspect, block or remove cookies and local storage in their settings. Blocking a provider&apos;s storage can affect its form or CAPTCHA behavior.</p></section>
    <section><h2>Questions</h2><p>Email <a href={`mailto:${contact.email}`}>{contact.email}</a> with questions. Read our <Link href="/privacy">Privacy Policy</Link> for information about enquiries.</p></section>
  </div></main>;
}
