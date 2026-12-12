import { withPageMetadata } from "@/lib/page-metadata";
import { serviceGuides } from "@/lib/service-guides";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { ServiceVisual } from "@/components/service-visual";
import { projects } from "@/lib/portfolio";
import { serviceUrl, subservices } from "@/lib/service-catalogue";
import { services, contact, whatsappUrl } from "@/lib/site";

export const dynamicParams=false;
export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
const serviceSeoTitles: Record<string, string> = {
  "website-development": "Website Development Services in India",
  "mobile-app-development": "Mobile App Development Services in India",
  "custom-software": "Custom Software Development in India",
  "ecommerce-development": "E-commerce Website Development in India",
  "ui-ux-product-design": "UI/UX & Product Design Services in India",
  "search-engine-optimisation": "SEO Services for Businesses in India",
  "digital-marketing": "Digital Marketing Services in India",
  "social-media-marketing": "Social Media Marketing Services in India",
  "content-communication-marketing": "Content Marketing Services in India",
  "branding-creative": "Branding & Creative Services in India",
  "technical-support": "Website & Technical Support Services in India",
};
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const service=services.find(s=>s.slug===slug);return service ? withPageMetadata({title:serviceSeoTitles[slug] || `${service.title} in India`,description:serviceGuides[slug]?.description || `${service.short} Based in Visakhapatnam, Clientoza Digital serves businesses across India.`,alternates:{canonical:`/services/${slug}/`}}) : {};}

export default async function ServicePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const service=services.find(s=>s.slug===slug);if(!service)notFound();
  const offerings=subservices.filter(s=>s.parentSlug===slug);
  const guide=serviceGuides[slug];
  const related=guide ? guide.related.map(id=>services.find(s=>s.slug===id)!) : services.filter(s=>s.slug!==slug).slice(0,3);
  const faqs=guide?.faqs || [
    {question:`What can ${service.title.toLowerCase()} include?`,answer:`Depending on your goals, the scope may include ${service.deliverables.slice(0,3).join(", ").toLowerCase()}. We agree deliverables before the project starts.`},
    {question:"How do you decide the right scope?",answer:"We review the business need, the people using the result and the priorities that matter most. The proposal sets out what will be delivered and reviewed."},
    {question:"Can I discuss a project that is still at idea stage?",answer:"Yes. A consultation can help turn the idea into a practical brief and identify the next decision."},
  ];
  const relatedProjects=projects.filter(p=>p.services.includes(slug)).sort((a,b)=>Number(b.imageType==="actual")-Number(a.imageType==="actual")).slice(0,3);
  const problem=offerings[0]?.problem||"A digital experience needs a clear plan and a dependable route for improvement.";
  const audience=offerings.slice(0,3).map(s=>s.audience).join(", ")||"businesses planning digital improvements";
  const starterOffer=slug==="website-development"
    ? { price:"₹3,999", type:"business website" }
    : slug==="mobile-app-development"
      ? { price:"₹7,999", type:"basic mobile app" }
      : null;
  const localServiceLink=["website-development","mobile-app-development","custom-software","search-engine-optimisation","digital-marketing"].includes(slug);
  const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:`${contact.websiteUrl}/`},{"@type":"ListItem",position:2,name:"Services",item:`${contact.websiteUrl}/services/`},{"@type":"ListItem",position:3,name:service.title,item:`${contact.websiteUrl}/services/${slug}/`}]};
  const serviceSchema={"@context":"https://schema.org","@type":"Service",name:service.title,description:service.detail,provider:{"@id":`${contact.websiteUrl}/#organization`},areaServed:{"@type":"Country",name:contact.serviceArea},url:`${contact.websiteUrl}/services/${slug}/`};
  return <main id="main"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}}/>
    <section className="page-hero service-page-hero"><div className="container service-hero-grid"><div><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span aria-current="page">{service.title}</span></nav><span className="section-kicker">{service.category.toUpperCase()} / CLIENTOZA DIGITAL</span><h1>{guide?.heading || service.title}<span className="page-hero-dot">.</span></h1><p>{service.short} Based in Visakhapatnam, we work with businesses across India.</p><div className="hero-actions"><Link href="/contact" className="button button-primary">Discuss Your Project</Link>{contact.whatsapp&&<a href={whatsappUrl} className="button button-outline" target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>WhatsApp Us</a>}</div></div><ServiceVisual title={service.title} parentSlug={slug} items={service.deliverables}/></div></section>
    <section className="section service-detail-section"><div className="container service-detail-columns"><div><span className="section-kicker">THE BUSINESS NEED</span><h2>Start with the problem.</h2><p>{problem}</p><p>We use discovery to understand the people affected, the current experience and the outcome you want to achieve.</p></div><div><span className="section-kicker">OUR APPROACH</span><h2>Make the work useful.</h2><p>{service.detail}</p><Link href="/contact" className="text-link">Talk through your goals <ArrowUpRight size={18}/></Link></div></div></section>
    {guide&&<section className="section"><div className="container"><div className="section-header"><div><span className="section-kicker">CHOOSE YOUR STARTING POINT</span><h2>What does your business need?</h2></div><p>{guide.intro}</p></div><div className="directory-grid">{guide.choices.map(choice=><article className="directory-card" key={choice.title}><h3>{choice.title}</h3><p>{choice.text}</p></article>)}</div><div className="service-audience"><h3>What to share for a useful quotation</h3>{guide.preparation.map((item,index)=><div className="numbered-row" key={item}><span>0{index+1}</span><p>{item}</p></div>)}<Link href="/contact" className="text-link">Tell us about your requirements <ArrowUpRight size={18}/></Link></div></div></section>}
    {offerings.length>0&&<section className="section related-section"><div className="container"><div className="section-header"><div><span className="section-kicker">SERVICE SPECIALISMS</span><h2>Explore {service.title.toLowerCase()} in detail.</h2></div><p>Choose a focused service to see its scope, business fit and practical next steps.</p></div><div className="subservice-link-grid">{offerings.map(item=><Link href={serviceUrl(item)} key={item.slug}>{item.title}<ArrowUpRight size={17}/></Link>)}</div></div></section>}
    <section className="section"><div className="container"><div className="section-header"><div><span className="section-kicker">WHAT WE CAN PLAN</span><h2>Scope that fits the goal.</h2></div><p>We confirm the actual deliverables in a written project proposal.</p></div><div className="service-deliverable-grid">{service.deliverables.map(item=><div key={item}><Check size={19}/>{item}</div>)}</div><div className="service-audience"><h3>Who this can help</h3><p>{audience.charAt(0).toUpperCase()+audience.slice(1)}.</p>{starterOffer&&<p>Starting with a smaller scope? Our <Link href="/startups">startup {starterOffer.type} package starts at {starterOffer.price}</Link>. The final quote depends on the agreed features and excludes separately quoted costs listed on the package page.</p>}{localServiceLink&&<p>Based nearby? See how we work with <Link href="/locations/visakhapatnam">businesses in Visakhapatnam (Vizag)</Link>.</p>}</div></div></section>
    <section className="section related-section"><div className="container"><div className="section-header"><div><span className="section-kicker">HOW WE WORK</span><h2>A clear path from brief to delivery.</h2></div></div><div className="service-step-grid"><article><span>01</span><h3>Discover</h3><p>Understand the challenge, users and existing setup.</p></article><article><span>02</span><h3>Define</h3><p>Agree the scope, priorities and review points.</p></article><article><span>03</span><h3>Create</h3><p>Produce the agreed {service.title.toLowerCase()} work.</p></article><article><span>04</span><h3>Review</h3><p>Check the work against the brief and plan the next step.</p></article></div></div></section>
    {relatedProjects.length>0&&<section className="section project-service-section"><div className="container"><div className="section-header"><div><span className="section-kicker">RELATED PORTFOLIO</span><h2>Explore relevant work.</h2></div><p>These projects show broader work in this service area. Each case page identifies the confirmed scope.</p></div><div className="project-grid">{relatedProjects.map(p=><ProjectCard project={p} key={p.slug}/>)}</div></div></section>}
    <section className="section related-section"><div className="container"><div className="section-header"><div><span className="section-kicker">FREQUENTLY ASKED QUESTIONS</span><h2>Before we begin.</h2></div></div><div className="service-faqs">{faqs.map(faq=><details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></div></section>
    <section className="section"><div className="container"><div className="section-header"><div><span className="section-kicker">EXPLORE MORE</span><h2>Services that work together.</h2></div></div><div className="directory-grid">{related.map(s=><Link className="directory-card" href={`/services/${s.slug}`} key={s.slug}><span className="directory-index">{s.category}</span><h3>{s.title}</h3><p>{s.short}</p><span>Explore service <ArrowUpRight size={18}/></span></Link>)}</div></div></section>
    <section className="portfolio-cta-strip"><div className="container"><div><span className="section-kicker">LET'S TALK</span><h2>Tell us what you need to build.</h2></div><Link href="/contact" className="button button-primary">Get Free Consultation</Link></div></section>
  </main>;
}
