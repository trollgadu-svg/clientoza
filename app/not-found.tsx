import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "Page Not Found", description: "The page you requested could not be found on Clientoza Digital.", robots: { index: false, follow: true } };

export default function NotFoundPage() {
  return <main id="main"><section className="page-hero"><div className="container"><span className="section-kicker">404 / PAGE NOT FOUND</span><h1>Let&apos;s get you back<br/><span>on the right path.</span></h1><p>This page may have moved or the address may be incorrect. Explore our services or tell us what you need.</p><div className="hero-actions"><Link href="/services" className="button button-primary">Explore Services <ArrowUpRight size={17}/></Link><Link href="/contact" className="button button-outline">Contact Our Team</Link></div></div></section></main>;
}
