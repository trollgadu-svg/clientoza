import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceUrl, subservices } from "@/lib/service-catalogue";
import { services } from "@/lib/site";

export const metadata: Metadata = withPageMetadata({
  title: "Digital Services and Solutions",
  description: "Explore website, e-commerce, mobile app, software, SEO, marketing and branding services from Clientoza Digital in Visakhapatnam, available across India.",
  alternates: { canonical: "/services/" },
});

export default function ServicesPage() {
  const catalogue = services.filter(service => subservices.some(item => item.parentSlug === service.slug));
  return <main id="main">
    <section className="page-hero"><div className="container"><span className="section-kicker">WHAT WE DO</span><h1>Digital services with<br/><span>your goals in mind.</span></h1><p>Based in Visakhapatnam and serving businesses across India, we build stronger digital presences, useful products and clearer customer communication.</p><nav className="service-catalogue-nav" aria-label="Jump to service category">{catalogue.map(service => <a key={service.slug} href={`#${service.slug}`}>{service.title}</a>)}</nav></div></section>
    {catalogue.map((service, index) => <section className="service-catalogue-group" id={service.slug} key={service.slug}><div className="container"><div className="service-catalogue-header"><div><span className="section-kicker">{String(index + 1).padStart(2, "0")} / {service.category.toUpperCase()}</span><h2>{service.title}</h2><Link href={`/services/${service.slug}`} className="text-link">Explore the full service area <ArrowUpRight size={18}/></Link></div><p>{service.short}</p></div><div className="subservice-link-grid">{subservices.filter(item => item.parentSlug === service.slug).map(item => <Link href={serviceUrl(item)} key={item.slug}>{item.title}<ArrowUpRight size={16}/></Link>)}</div></div></section>)}
    <section className="portfolio-cta-strip"><div className="container"><div><span className="section-kicker">LET'S TALK</span><h2>Need help choosing the right scope?</h2></div><Link href="/contact" className="button button-primary">Get Free Consultation</Link></div></section>
  </main>;
}
