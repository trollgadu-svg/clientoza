import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/portfolio";
export const metadata: Metadata = withPageMetadata({title:"Software Applications Portfolio",description:"Explore Clientoza Digital custom software, backend and desktop application work.",alternates:{canonical:"/portfolio/software-applications/"}});
export default function Page(){const items=projects.filter(p=>p.groups.includes("software-applications"));return <main id="main" className="portfolio-page"><section className="page-hero"><div className="container"><Link className="back-link" href="/portfolio">← All projects</Link><span className="section-kicker">PORTFOLIO / SOFTWARE</span><h1>Software built for<br/><span>real workflows.</span></h1><p>Business management systems, backend services and desktop applications shaped around practical needs.</p></div></section><section className="section"><div className="container"><p className="filter-count">{items.length} projects in this collection</p><div className="project-grid">{items.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div></section></main>}
