import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/portfolio";
export const metadata: Metadata = withPageMetadata({title:"Mobile Applications Portfolio",description:"Explore Clientoza Digital mobile app work and development concepts.",alternates:{canonical:"/portfolio/mobile-applications/"}});
export default function Page(){const items=projects.filter(p=>p.groups.includes("mobile-applications"));return <main id="main" className="portfolio-page"><section className="page-hero"><div className="container"><Link className="back-link" href="/portfolio">← All projects</Link><span className="section-kicker">PORTFOLIO / MOBILE</span><h1>Mobile ideas,<br/><span>made tangible.</span></h1><p>Communication, discovery and streaming projects across mobile application work and concepts.</p></div></section><section className="section"><div className="container"><p className="filter-count">{items.length} projects in this collection</p><div className="project-grid">{items.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div></section></main>}
