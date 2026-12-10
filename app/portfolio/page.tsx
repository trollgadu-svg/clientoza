import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { portfolioCategories, projects } from "@/lib/portfolio";

export const metadata: Metadata = { title: "Portfolio | Websites, Software & Mobile Applications", description: "Explore Clientoza Digital projects across web platforms, business software, desktop applications and mobile experiences.", alternates: { canonical: "/portfolio/" } };

export default function PortfolioPage() { return <main id="main" className="portfolio-page">
  <section className="page-hero portfolio-hero"><div className="container"><span className="section-kicker">OUR WORK</span><h1>Explore what we&apos;ve<br/><span>built and planned.</span></h1><p>Open live websites, inspect genuine captures and read the scope behind each project. Interface studies are clearly labelled wherever a public screen is unavailable.</p><div className="portfolio-hero-note">Websites <span/> Software <span/> Mobile applications</div></div></section>
  <section className="section portfolio-showcase"><div className="container"><div className="section-header"><div><span className="section-kicker">PROJECT COLLECTION</span><h2>Explore by what we built.</h2></div><p>Browse real website captures and selected interface studies. Each case study explains the work and clearly labels any illustrative visual.</p></div><PortfolioGallery projects={projects}/></div></section>
  <section className="section category-band"><div className="container"><div className="section-header"><div><span className="section-kicker">GO DEEPER</span><h2>Explore our capabilities.</h2></div></div><div className="portfolio-category-grid">{portfolioCategories.map((category,index)=><Link href={`/portfolio/${category.slug}`} key={category.slug} className="portfolio-category-card"><span>0{index+1} / COLLECTION</span><h3>{category.title}</h3><p>{category.intro}</p><ArrowUpRight size={23}/></Link>)}</div></div></section>
  <section className="portfolio-cta-strip"><div className="container"><div><span className="section-kicker">YOUR PROJECT COULD BE NEXT</span><h2>Tell us what you want to build.</h2></div><Link href="/contact" className="button button-primary">Get Free Consultation</Link></div></section>
</main>; }
