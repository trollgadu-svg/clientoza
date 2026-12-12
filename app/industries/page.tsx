import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/site";

export const metadata: Metadata = withPageMetadata({ title: "Industries", description: "Explore industry-focused websites, software, mobile applications and digital growth solutions from Clientoza Digital.", alternates: { canonical: "/industries/" } });
export default function IndustriesPage() { return <main id="main"><section className="page-hero"><div className="container"><span className="section-kicker">INDUSTRIES</span><h1>Built around your<br/><span>business context.</span></h1><p>Every industry has its own customers, workflows and decisions. Explore the digital solutions that can fit yours.</p></div></section><section className="section"><div className="container directory-grid">{industries.map((i,index)=><Link className="directory-card" href={`/industries/${i.slug}`} id={i.slug} key={i.slug}><span className="directory-index">0{index+1} / INDUSTRY</span><h2>{i.title}</h2><p>{i.description}</p><span>Explore industry <ArrowUpRight size={18}/></span></Link>)}</div></section></main> }
