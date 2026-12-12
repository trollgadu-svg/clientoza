import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Blocks, BriefcaseBusiness, Check, CircleHelp, Code2, Compass, Globe2, HeartHandshake, Headphones, Layers3, LayoutTemplate, Megaphone, MessageCircle, PenTool, Search, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Target, Wrench } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { EnquiryForm } from "@/components/enquiry-form";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects } from "@/lib/portfolio";
import { contact, industries, services, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = withPageMetadata({
  title: { absolute: "Website & Software Development Company in Vizag | Clientoza" },
  description: "Clientoza Digital is a software company based in Visakhapatnam, offering website development, mobile app development, custom software and SEO services across India.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Clientoza Digital",
    title: "Website & Software Development Company in Vizag | Clientoza Digital",
    description: "Websites, mobile applications, custom software and SEO services from a Visakhapatnam-based team serving India.",
    url: "/",
    images: [{ url: "/og-clientoza.png", width: 1200, height: 630, alt: "Clientoza Digital — One place. Every digital solution." }],
  },
  twitter: { card: "summary_large_image", title: "Clientoza Digital | Software Company in Vizag", description: "Website, mobile app and software development plus SEO services across India.", images: ["/og-clientoza.png"] },
});

const capabilities = [
  { icon: LayoutTemplate, title: "Website development", text: "Business websites and landing pages that explain your offer and make enquiries easy.", href: "/services/website-development" },
  { icon: Smartphone, title: "Mobile application development", text: "Mobile experiences planned around the tasks your customers or team need to complete.", href: "/services/mobile-app-development" },
  { icon: Blocks, title: "Custom software development", text: "Business tools designed around your workflow, users and agreed requirements.", href: "/services/custom-software" },
  { icon: Search, title: "SEO services", text: "Technical foundations, useful pages and search planning for the people you want to reach.", href: "/services/search-engine-optimisation" },
];
const challenges = [
  { problem: "Not receiving enough enquiries?", solution: "Conversion-focused websites and landing pages", href: "/services/website-development" },
  { problem: "Your website feels outdated?", solution: "Modern redesign and mobile-first experiences", href: "/services/website-development" },
  { problem: "Manual work slowing you down?", solution: "Custom software that fits your workflow", href: "/services/custom-software" },
  { problem: "Customers can't find you online?", solution: "Search visibility and SEO planning", href: "/services/search-engine-optimisation" },
  { problem: "Campaigns not bringing quality leads?", solution: "Purposeful digital marketing", href: "/services/digital-marketing" },
  { problem: "Need one team to connect it all?", solution: "Build, creative, growth and support", href: "/services" },
];
const why = [
  { icon: Target, title: "Business-focused thinking", text: "Every recommendation starts with the outcome you want." },
  { icon: PenTool, title: "Custom design", text: "A visual experience shaped for your brand and audience." },
  { icon: Code2, title: "Modern technology", text: "Practical tools chosen to suit the job, not a trend." },
  { icon: Smartphone, title: "Mobile-first approach", text: "Clear journeys across phones, tablets and desktops." },
  { icon: Search, title: "Search-ready foundations", text: "Structure and content planned for discoverability." },
  { icon: MessageCircle, title: "Clear communication", text: "Straightforward discussions and defined next steps." },
  { icon: ShieldCheck, title: "Reliable delivery", text: "Thoughtful planning, testing and launch preparation." },
  { icon: Wrench, title: "After-launch support", text: "Room to refine and improve as needs change." },
];
const process = [
  { title: "Discovery & consultation", text: "We listen to your goals, audience and current challenges." },
  { title: "Analysis & planning", text: "We turn requirements into a practical approach." },
  { title: "Proposal & scope", text: "You get a clear view of the work and deliverables." },
  { title: "Design & development", text: "We shape and build the approved experience." },
  { title: "Testing & launch", text: "We review usability, responsiveness and readiness." },
  { title: "Support & growth", text: "We help plan the improvements that come next." },
];
const faqs = [
  { q: "What services does Clientoza Digital offer?", a: "We offer websites, e-commerce, mobile applications, custom software, product design, SEO, digital marketing, social media, content, branding and technical support." },
  { q: "Where is Clientoza based, and do you serve clients across India?", a: "We are based in Visakhapatnam, Andhra Pradesh, and work with businesses throughout India. Contact us to discuss the right consultation and delivery arrangement; we do not have a public office for walk-in visits." },
  { q: "Can you help if I'm not sure what I need yet?", a: "Yes. Tell us the business problem or goal, and a discovery conversation can help define the right scope." },
  { q: "How does a project start?", a: "It starts with a consultation. We then review your requirements and share a proposal with the recommended scope and next steps." },
  { q: "Do you support projects after launch?", a: "Support and improvement planning can be included in the project scope. We can discuss the right arrangement for your needs." },
  { q: "How much will my project cost?", a: "A limited-scope business website starts at ₹3,999 and a basic mobile app starts at ₹7,999. Final pricing depends on the agreed features and requirements. Domain, hosting, backend, third-party services, app-store publishing and maintenance are quoted separately unless included in your proposal." },
  { q: "Can your SEO services guarantee a first-place Google ranking?", a: "No. Search rankings depend on many factors outside any agency's control. We can review your site and target searches, improve relevant pages and technical foundations, and measure progress after launch." },
];

export default function Home() {
  return <main id="main">
    <section className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow"><span className="eyebrow-line"/> VISAKHAPATNAM BASED · WORKING ACROSS INDIA</span><h1>Website, Mobile App &amp; <span>Software Development</span> That Moves Your Business Forward.</h1><p>Clientoza Digital is a software company based in Visakhapatnam, serving businesses across India. We build websites, mobile applications and custom software, and provide SEO services to help the right people find you. Tell us what you need and we&apos;ll help define the right scope.</p><div className="hero-actions"><Link href="/contact" className="button button-primary">Discuss Your Project</Link><Link href="/portfolio" className="button button-outline">See Our Work</Link></div><div className="hero-foot"><span>Explore live projects, then talk directly with our team.</span></div></div><HeroVisual/></div></section>

    <section className="home-proof" aria-label="Why start a conversation with Clientoza"><div className="container home-proof-grid"><div><strong>See the work</strong><span>Inspect live websites and the scope behind each project.</span></div><div><strong>Get a clear proposal</strong><span>Discuss requirements, deliverables and pricing before work begins.</span></div><div><strong>Speak directly</strong><span>Reach us on WhatsApp, email or through the enquiry form.</span></div></div></section>

    <section className="capabilities section-tight"><div className="container"><div className="capabilities-intro"><span className="section-kicker">CORE SERVICES</span><h2>Build what matters.<br/><span>Help people find it.</span></h2></div><div className="capability-grid">{capabilities.map(item=><Link href={item.href} className="capability-card" key={item.title}><div className="icon-box"><item.icon size={25} strokeWidth={1.8}/></div><h3>{item.title}</h3><p>{item.text}</p><span className="capability-link">Explore service <ArrowUpRight size={15}/></span></Link>)}</div></div></section>

    <section className="section challenges-section"><div className="container challenges-layout"><div className="section-intro sticky-intro"><span className="section-kicker">THE CHALLENGES WE SOLVE</span><h2>Your Business Deserves More Than Just a Website.</h2><p>Disconnected tools and unclear marketing can hold good businesses back. Start with the challenge. Then choose the digital solution that helps solve it.</p><Link href="/contact" className="text-link">Talk through your challenge <ArrowUpRight size={18}/></Link></div><div className="challenge-list">{challenges.map((item,index)=><Link href={item.href} className="challenge-row" key={item.problem}><span className="challenge-number">0{index+1}</span><span><strong>{item.problem}</strong><small>{item.solution}</small></span><ArrowUpRight size={22}/></Link>)}</div></div></section>

    <section className="section services-section"><div className="container"><div className="section-header"><div><span className="section-kicker">WHAT WE DO</span><h2>Everything you need to<br/><span>move forward.</span></h2></div><p>Build a stronger foundation, reach the right audience and keep improving. Explore the services that fit your goals.</p></div><div className="services-grid">{services.map((service,index)=>{const icons=[LayoutTemplate,Smartphone,Blocks,ShoppingBag,PenTool,Search,Megaphone,Globe2,MessageCircle,Sparkles,Headphones];const Icon=icons[index];return <Link href={`/services/${service.slug}`} className="service-card" key={service.slug}><span className="service-icon"><Icon size={27} strokeWidth={1.7}/></span><span className="service-category">{service.category}</span><h3>{service.title}</h3><p>{service.short}</p><span className="service-link">Explore service <ArrowUpRight size={18}/></span></Link>})}</div><div className="section-end"><Link href="/services" className="button button-dark">View All Services</Link></div></div></section>

    <section className="section why-section"><div className="container why-layout"><div className="why-panel"><span className="section-kicker">WHY CLIENTOZA</span><h2>Good digital work starts with understanding your business.</h2><p>Design, development and marketing should work together to support a clear purpose. That belief shapes how we approach every conversation and project.</p><Link href="/about" className="button button-primary">Get to Know Us</Link></div><div className="why-grid">{why.map(item=><article key={item.title}><span className="why-icon"><item.icon size={22}/></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>

    <section className="section process-section"><div className="container"><div className="section-center"><span className="section-kicker">HOW WE WORK</span><h2>A clear path from idea to impact.</h2><p>Each stage gives your project direction, with room for the right questions and decisions along the way.</p></div><div className="process-grid">{process.map((step,index)=><article className="process-card" key={step.title}><span className="process-number">0{index+1}</span><div className="process-line"/><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section>

    <section className="section portfolio-section home-portfolio"><div className="container"><div className="section-header"><div><span className="section-kicker">SELECTED WORK</span><h2>From Ideas to Digital Products<br/><span>— Explore Our Work.</span></h2></div><p>Discover websites, web platforms, custom software and mobile applications developed to solve practical business and technology challenges.</p></div><div className="project-grid">{featuredProjects.map(project=><ProjectCard project={project} key={project.slug}/>)}</div><div className="section-end"><Link href="/portfolio" className="button button-primary">Explore All Projects <ArrowUpRight size={18}/></Link></div></div></section>

    <section className="section industries-section"><div className="container"><div className="section-header"><div><span className="section-kicker">INDUSTRIES WE SERVE</span><h2>Different industries.<br/><span>One thoughtful approach.</span></h2></div><p>Every market has its own customer journey. We shape the digital experience around the people and decisions that matter to you.</p></div><div className="industries-grid">{industries.map((industry,index)=>{const icons=[ShoppingBag,Layers3,HeartHandshake,BriefcaseBusiness,Compass,Globe2,Blocks,Code2];const Icon=icons[index];return <Link href={`/industries/${industry.slug}`} key={industry.slug} className="industry-card"><Icon size={30} strokeWidth={1.6}/><h3>{industry.title}</h3><p>{industry.description}</p><ArrowUpRight size={19} className="industry-arrow"/></Link>})}</div></div></section>

    <section className="coverage-section"><div className="container coverage-inner"><div className="coverage-icon"><Globe2 size={32}/></div><div><span className="section-kicker">SERVICE COVERAGE</span><h2>Based in {contact.baseLocation}. Serving businesses across {contact.serviceArea}.</h2><p>Visakhapatnam is our home base, and we take on digital projects throughout India. <Link href="/locations/visakhapatnam">Explore our Vizag service page</Link> or tell us where your business is based.</p></div><Link href="/contact" className="button button-primary">Start a Conversation</Link></div></section>

    <section className="section faq-section"><div className="container faq-layout"><div><span className="section-kicker">FREQUENTLY ASKED QUESTIONS</span><h2>Answers before<br/>we get started.</h2><p>Have a different question? Send us a message and we&apos;ll be glad to talk it through.</p><Link href="/contact" className="text-link">Ask us anything <ArrowUpRight size={18}/></Link></div><div className="faq-list">{faqs.map((faq,index)=><details key={faq.q} open={index===0}><summary><CircleHelp size={19}/>{faq.q}<span className="faq-plus">+</span></summary><p>{faq.a}</p></details>)}</div></div></section>

    <section className="section final-cta"><div className="container cta-layout"><div className="cta-copy"><span className="section-kicker">YOUR NEXT STEP STARTS HERE</span><h2>Let&apos;s Build Something That Moves Your Business Forward.</h2><p>Tell us about your idea, challenge or next project. We&apos;ll help you take the first step with clarity.</p><div className="cta-contact">{contact.whatsapp && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/>Chat on WhatsApp <ArrowUpRight size={16}/></a>}{contact.email && <a href={`mailto:${contact.email}`}><span>✉</span>{contact.email} <ArrowUpRight size={16}/></a>}</div></div><div className="cta-form"><span className="form-kicker">START A CONVERSATION</span><h3>Tell us what you have in mind.</h3><EnquiryForm compact source="homepage"/></div></div></section>
  </main>;
}
