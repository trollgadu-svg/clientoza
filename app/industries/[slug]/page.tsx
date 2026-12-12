import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/portfolio";
import { contact, industries, services } from "@/lib/site";

const useCases:Record<string,string[]>={
  "retail-ecommerce":["A store page that helps shoppers compare product options before checkout","A catalogue with clear categories for a large product range","A campaign landing page that connects an advert to a specific offer"],
  "education-elearning":["A course page that answers eligibility and enrolment questions","A guided practice experience for repeat learners","An enquiry flow that captures the course or service a visitor needs"],
  healthcare:["A service directory that makes the right department easier to find","A mobile contact path for appointment enquiries","Plain-language information pages for common visitor questions"],
  "real-estate-construction":["A project gallery with scope, location and enquiry details","A simple estimator for an early project conversation","Service pages for distinct construction or property offers"],
  "finance-professional-services":["Service pages that explain who a professional offer serves","An intake form that collects useful context before a consultation","An internal tool for invoices or repeated administrative steps"],
  "travel-hospitality":["Experience pages that show options, availability context and next steps","A mobile discovery flow for places and activities","Campaign pages for a seasonal offer"],
  "startups-small-businesses":["A focused first website for a new offer","A product prototype to test the central user journey","A launch plan that connects brand, site and lead capture"],
  "manufacturing-business-services":["Capability pages organised by buyer need","An enquiry form that captures the product or service category","A CRM workflow for follow-up and business records"],
};

export const dynamicParams=false;
export function generateStaticParams(){return industries.map(i=>({slug:i.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const i=industries.find(item=>item.slug===slug);return i ? withPageMetadata({title:`${i.title} Digital Solutions`,description:i.description,alternates:{canonical:`/industries/${slug}/`}}) : {};}
export default async function IndustryPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const industry=industries.find(i=>i.slug===slug);if(!industry)notFound();const related=industry.projects.map(id=>projects.find(p=>p.slug===id)).filter(p=>p!==undefined);
const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:`${contact.websiteUrl}/`},{"@type":"ListItem",position:2,name:"Industries",item:`${contact.websiteUrl}/industries/`},{"@type":"ListItem",position:3,name:industry.title,item:`${contact.websiteUrl}/industries/${slug}/`}]};
return <main id="main"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb)}}/><section className="page-hero"><div className="container"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/industries">Industries</Link><span>/</span><span aria-current="page">{industry.title}</span></nav><span className="section-kicker">INDUSTRY SOLUTIONS</span><h1>{industry.title}<span className="page-hero-dot">.</span></h1><p>{industry.description}</p><div className="hero-actions"><Link href="/contact" className="button button-primary">Discuss Your Project</Link></div></div></section>
<section className="section"><div className="container industry-intro"><div><span className="section-kicker">THE INDUSTRY CONTEXT</span><h2>Digital work shaped around real decisions.</h2></div><p>{industry.overview}</p></div></section>
<section className="section industry-challenges"><div className="container two-column-list"><div><span className="section-kicker">COMMON CHALLENGES</span><h2>Where friction shows up.</h2>{industry.challenges.map((c,n)=><div className="numbered-row" key={c}><span>0{n+1}</span><p>{c}</p></div>)}</div><div><span className="section-kicker">POSSIBLE SOLUTIONS</span><h2>Where digital can help.</h2>{industry.solutions.map(s=><div className="solution-row" key={s}><Check size={19}/><p>{s}</p></div>)}</div></div></section>
<section className="section"><div className="container"><div className="section-header"><div><span className="section-kicker">PRACTICAL USE CASES</span><h2>What this can look like.</h2></div><p>These are examples of possible solutions, scoped to a business's actual needs. They are not claims of completed client work.</p></div><div className="highlight-grid">{useCases[slug].map((useCase,index)=><div key={useCase}><span>0{index+1}</span><Check size={21}/><h3>{useCase}</h3></div>)}</div></div></section>
<section className="section"><div className="container"><div className="section-header"><div><span className="section-kicker">RELEVANT SERVICES</span><h2>Explore the right capabilities.</h2></div></div><div className="directory-grid">{industry.services.map(id=>{const s=services.find(item=>item.slug===id);return s?<Link className="directory-card" href={`/services/${s.slug}`} key={s.slug}><span className="directory-index">{s.category}</span><h3>{s.title}</h3><p>{s.short}</p><span>Explore service <ArrowUpRight size={18}/></span></Link>:null})}</div></div></section>
{related.length>0&&<section className="section related-section"><div className="container"><div className="section-header"><div><span className="section-kicker">RELATED WORK</span><h2>Projects in this space.</h2></div></div><div className="project-grid">{related.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div></section>}
<section className="portfolio-cta-strip"><div className="container"><div><span className="section-kicker">LET'S WORK TOGETHER</span><h2>Tell us about your business.</h2></div><Link href="/contact" className="button button-primary">Get Free Consultation</Link></div></section></main>}
