import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/portfolio";
export const metadata: Metadata = withPageMetadata({title:"Websites & Web Platforms Portfolio",description:"Explore Clientoza Digital website, web application and web platform projects.",alternates:{canonical:"/portfolio/websites-platforms/"}});
export default function Page(){const items=projects.filter(p=>p.groups.includes("websites-platforms"));return <main id="main" className="portfolio-page"><section className="page-hero"><div className="container"><Link className="back-link" href="/portfolio">← All projects</Link><span className="section-kicker">PORTFOLIO / WEB</span><h1>Websites &amp;<br/><span>Web Platforms.</span></h1><p>From business websites to content platforms and custom applications, explore the range of our web work.</p></div></section><section className="section"><div className="container"><p className="filter-count">{items.length} projects in this collection</p><div className="project-grid">{items.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div></section></main>}
