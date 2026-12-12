import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Check, CheckCircle2, CircleHelp, Compass, ExternalLink, Globe2, Lightbulb, Mail, MessageCircle, Rocket, Smartphone, Store, Users } from "lucide-react";
import { EnquiryForm } from "@/components/enquiry-form";
import { ProjectVisual } from "@/components/project-visual";
import { projects } from "@/lib/portfolio";
import { contact, whatsappUrl } from "@/lib/site";
import "./startups.css";

export const metadata: Metadata = withPageMetadata({
  title: { absolute: "Affordable Website & App Development for Startups | Clientoza" },
  description: "Starting a business? Explore basic business website development from ₹3,999 and mobile app development from ₹7,999, with practical guidance from Clientoza Digital.",
  alternates: { canonical: "/startups/" },
  openGraph: { title: "Startup Website & App Packages | Clientoza Digital", description: "A practical digital beginning for entrepreneurs: business websites from ₹3,999 and basic mobile apps from ₹7,999, subject to scope.", url: "/startups/" },
});

const packages = [
  {
    name: "Business Website", price: "₹3,999", icon: Globe2,
    description: "Take your business online with a professional website that introduces your brand, showcases your services and makes it easy for customers to contact you.",
    items: ["Business website", "Mobile-responsive layout", "Business introduction", "Services section", "Contact section", "WhatsApp contact integration", "Email contact option", "Basic on-page SEO"],
    action: "Get My Website", href: "#startup-enquiry", note: "A focused starter website. Page count, content and design are agreed before work begins.",
  },
  {
    name: "Basic Mobile App", price: "₹7,999", icon: Smartphone,
    description: "Have an app idea? Start with a basic mobile application and build towards your bigger vision as your business grows.",
    items: ["Basic mobile application interface", "Essential screens", "Simple navigation", "Agreed basic functionality", "Initial testing", "Guidance on future improvements"],
    action: "Discuss My App Idea", href: "#startup-enquiry", note: "A small first scope. Platform, features and release readiness are agreed in the quotation.",
  },
];

const audiences = [
  { icon: Lightbulb, title: "First-Time Entrepreneurs", text: "Turn an early idea into a clear first website or app plan without having to know every technical detail." },
  { icon: Rocket, title: "Early-Stage Startups", text: "Focus on the first useful version, then decide what to improve when you learn more." },
  { icon: Store, title: "Small Business Owners", text: "Introduce your offer online and give customers a straightforward way to reach you." },
  { icon: Globe2, title: "Local Shops & Service Providers", text: "Present services, location or service coverage and contact options in one dependable place." },
  { icon: Users, title: "Independent Professionals", text: "Explain your expertise and make a first conversation easier for prospective clients." },
  { icon: Compass, title: "People with New Business Ideas", text: "Talk through the concept before choosing whether a website, app or another tool makes sense." },
];

const guidance = [
  "Understand your business idea",
  "Recommend a suitable digital solution",
  "Plan your website or application",
  "Explain domain and hosting requirements",
  "Identify essential first-version features",
  "Prioritise your initial budget",
  "Discuss future improvements and scalability",
];

const journey = [
  { title: "Your Idea", text: "Discuss the business idea and understand what needs to be built." },
  { title: "Your Digital Beginning", text: "Build a basic website or application based on the agreed scope." },
  { title: "Establish Your Presence", text: "Present your business online and make it easier for customers to reach you." },
  { title: "Improve and Expand", text: "Add features based on actual business needs and feedback." },
  { title: "Grow Your Digital Business", text: "Explore software, marketing and automation as your business develops." },
];

const nextServices = [
  { title: "E-commerce Website Development", href: "/services/ecommerce-development" },
  { title: "Custom Software Development", href: "/services/custom-software" },
  { title: "Mobile Application Development", href: "/services/mobile-app-development" },
  { title: "CRM and Billing Software", href: "/services/custom-software" },
  { title: "Logo and Branding", href: "/services/branding-creative" },
  { title: "UI/UX Design", href: "/services/ui-ux-product-design" },
  { title: "SEO Services", href: "/services/search-engine-optimisation" },
  { title: "Digital Marketing", href: "/services/digital-marketing" },
  { title: "Social Media Management", href: "/services/social-media-marketing" },
];

const reasons = [
  "Affordable starting options with the scope explained upfront",
  "Practical guidance when you are still shaping your idea",
  "Recommendations based on what your business actually needs",
  "A first version without unnecessary features",
  "Clear discussions about deliverables, costs and next steps",
  "Modern technology chosen for the work at hand",
  "Room to expand when your requirements change",
  "Wider development, design and marketing services when needed",
];

const process = [
  { title: "Share Your Idea", text: "Tell us what you want to start or improve." },
  { title: "Understand Requirements", text: "We ask about your audience, tasks and priorities." },
  { title: "Choose the Right Solution", text: "We recommend a useful starting scope." },
  { title: "Agree on Scope & Pricing", text: "You review the deliverables, costs and assumptions." },
  { title: "Build and Review", text: "We create the agreed first version and review it together." },
  { title: "Launch & Plan Next Steps", text: "We discuss handover, launch needs and possible improvements." },
];

const faqs = [
  { q: "Can I get a business website starting at ₹3,999?", a: "Yes, a focused business website can start at ₹3,999 when the requested scope fits the basic package. We confirm pages, content, design and functionality in a written quotation before work starts." },
  { q: "What is included in the basic website package?", a: "The suggested starting scope includes a mobile-responsive business introduction, services and contact information, WhatsApp and email contact options, and basic on-page SEO. The exact pages and deliverables are agreed for your project." },
  { q: "Can you develop a mobile application starting at ₹7,999?", a: "A small app project can start at ₹7,999 if its screens and functionality fit a basic agreed scope. Advanced features, backend systems, integrations and production release work are assessed and quoted separately." },
  { q: "What is included in the basic mobile app package?", a: "The suggested scope includes an initial interface, essential screens, simple navigation, agreed basic functionality, initial testing and a discussion of future improvements. We define the platform and exact deliverables in your quotation." },
  { q: "Do I need to know technology before contacting you?", a: "No. Tell us what you are trying to do and who it is for. We can explain the options in plain language and help identify a practical first step." },
  { q: "Can you help me decide whether I need a website or mobile application?", a: "Yes. We will discuss your audience, the tasks they need to complete and your budget before recommending a website, app or another starting point." },
  { q: "Can I add more features later?", a: "Often, yes. We can discuss a structure that leaves room for later improvements. New features are scoped and quoted separately when you are ready." },
  { q: "Are domain and hosting charges included?", a: "Domain and hosting charges are quoted separately unless your written proposal explicitly includes them. Backend, third-party API, app-store publishing and maintenance costs are also separate unless stated in the agreed scope." },
  { q: "Do you offer e-commerce development?", a: "Yes. We can plan and build e-commerce websites. Product catalogues, payments, shipping and other store requirements need their own scope and quotation." },
  { q: "Do you work with businesses across India?", a: "Yes. Clientoza Digital is based in Visakhapatnam, Andhra Pradesh, and works with businesses throughout India. Contact us to discuss online or local consultation options." },
  { q: "Can I discuss my idea before deciding?", a: "Yes. You can send an enquiry or message us on WhatsApp to explain your idea. A first discussion helps us understand the right next step." },
  { q: "How do I receive a quotation?", a: "Share your idea, goals, desired features and approximate budget. We will review the requirements and provide a quotation with the proposed scope and price." },
];

const selectedProjects = ["loveverse", "resumecraft", "devpawn", "outdoor-project-calculator", "lumo-mobile", "mailflow"].map(slug => projects.find(project => project.slug === slug)!);

function StartupVisual() {
  return <div className="startup-visual" role="img" aria-label="Illustrative upright website and mobile application interfaces for a new business">
    <div className="startup-browser"><div className="startup-browser-bar"><span className="startup-browser-dots"><i/><i/><i/></span><span>newbusiness.example</span></div><div className="startup-browser-content"><div className="startup-browser-nav"><strong>YOUR BUSINESS</strong><span>About&nbsp;&nbsp;&nbsp; Services&nbsp;&nbsp;&nbsp; Contact</span></div><div className="startup-browser-hero"><div><small>A NEW BUSINESS BEGINS HERE</small><strong>Make a strong<br/>first impression.</strong><span>A clear place to introduce what you do and how to reach you.</span><b>Get in touch <ArrowUpRight size={11}/></b></div><div className="startup-browser-panel"><span>YOUR SERVICES</span><i/><i/><i/><small>Simple. Clear. Ready to grow.</small></div></div><div className="startup-browser-bottom"><span>About the business</span><span>What we offer</span><span>Contact us</span></div></div></div>
    <div className="startup-phone"><div className="startup-phone-notch"/><small>9:41</small><strong>Hello, welcome.</strong><p>Find what you need in one place.</p><div className="startup-phone-card"><span>Explore services</span><ArrowUpRight size={16}/></div><div className="startup-phone-row"><span>About us</span><span>Contact</span></div><div className="startup-phone-button">Start here</div></div><span className="startup-visual-caption">Illustrative website and app concepts</span>
  </div>;
}

export default function StartupsPage() {
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${contact.websiteUrl}/` }, { "@type": "ListItem", position: 2, name: "Startup Solutions", item: `${contact.websiteUrl}/startups/` }] };
  return <main id="main" className="startup-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}/>
    <section className="startup-hero"><div className="container startup-hero-grid"><div className="startup-hero-copy"><span className="section-kicker">BUILT FOR STARTUPS, ENTREPRENEURS &amp; SMALL BUSINESSES</span><h1>Your Business Idea Deserves a Digital Beginning. <span>Start Small. Build Smart. Grow Big.</span></h1><p>Starting a business? Planning your first startup? You don&apos;t need a huge investment to take your first digital step. Clientoza Digital helps entrepreneurs and small businesses turn ideas into professional websites and mobile applications with affordable starting packages and practical guidance.</p><div className="hero-actions"><Link href="#startup-packages" className="button button-primary">Explore Startup Packages <ArrowRight size={17}/></Link><Link href="#startup-enquiry" className="button button-outline">Talk to Our Team</Link></div><div className="startup-hero-note"><CheckCircle2 size={18}/> Clear scope before work begins</div></div><StartupVisual/></div></section>

    <section id="startup-packages" className="section startup-packages"><div className="container"><div className="startup-heading"><span className="section-kicker">A PRACTICAL FIRST STEP</span><h2>Choose a starting point.<br/><span>Shape it around your idea.</span></h2><p>These entry-level packages are starting options. We agree on the exact scope and price before development begins.</p></div><div className="startup-package-grid">{packages.map((pkg, index) => <article className="startup-package" key={pkg.name}><div className="startup-package-top"><span className="startup-package-icon"><pkg.icon size={27}/></span><span className="startup-package-index">0{index + 1} / STARTER PACKAGE</span></div><h3>{pkg.name}</h3><p>{pkg.description}</p><div className="startup-price"><small>Starting at</small><strong>{pkg.price}<span>/-</span></strong></div><div className="startup-package-list-title">Suggested basic deliverables</div><ul>{pkg.items.map(item => <li key={item}><Check size={17}/>{item}</li>)}</ul><p className="startup-package-note">{pkg.note}</p><Link href={pkg.href} className={`button ${index === 0 ? "button-primary" : "button-dark"}`}>{pkg.action}<ArrowUpRight size={17}/></Link></article>)}</div><div className="startup-price-terms"><BadgeCheck size={22}/><div><strong>Starting prices. Final pricing depends on features, functionality, design and project requirements.</strong><p>Domain, hosting, backend, third-party APIs, app-store publishing and maintenance are quoted separately unless explicitly included in your written proposal. Advanced websites and production app releases need a separately agreed scope.</p></div></div></div></section>

    <section className="section startup-audience"><div className="container"><div className="section-center"><span className="section-kicker">WHO IT IS FOR</span><h2>Built for People Taking Their First Business Step.</h2><p>Whether you have an offer ready or only the beginning of an idea, we can help you decide what should come first.</p></div><div className="startup-audience-grid">{audiences.map(item => <article key={item.title}><span className="startup-audience-icon"><item.icon size={23}/></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>

    <section id="startup-guidance" className="section startup-guidance"><div className="container startup-guidance-grid"><div className="startup-guidance-copy"><span className="section-kicker">GUIDANCE FROM THE FIRST CONVERSATION</span><h2>We Don&apos;t Just Build Your Website. <span>We Help You Get Started.</span></h2><p>Not sure what your business needs? That&apos;s completely okay. Tell us your idea, and we&apos;ll help you understand the right digital solution for your current stage.</p><div className="startup-guidance-message"><Lightbulb size={25}/><span>You do not need to understand technology before you talk to us.</span></div><Link href="#startup-enquiry" className="button button-primary">Tell Us Your Idea <ArrowUpRight size={17}/></Link></div><div className="startup-guidance-list"><span className="startup-guidance-list-label">HOW WE CAN HELP</span>{guidance.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><CheckCircle2 size={19}/></div>)}</div></div></section>

    <section id="startup-journey" className="section startup-journey"><div className="container"><div className="startup-heading"><span className="section-kicker">START SMALL, GROW BIG</span><h2>Your First Version Is Just the Beginning.</h2><p>Build what is useful now and make later decisions from real needs, feedback and available budget.</p></div><div className="startup-timeline">{journey.map((stage, index) => <article key={stage.title}><span className="startup-timeline-number">0{index + 1}</span><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div></div></section>

    <section className="section startup-more-services"><div className="container"><div className="section-header"><div><span className="section-kicker">ROOM TO EXPAND</span><h2>Everything You May Need<br/><span>as Your Business Grows.</span></h2></div><p>These services are available when the time is right and are quoted separately based on requirements.</p></div><div className="startup-service-grid">{nextServices.map((service, index) => <Link href={service.href} key={service.title}><span>0{index + 1}</span><strong>{service.title}</strong><ArrowUpRight size={20}/></Link>)}</div></div></section>

    <section className="section startup-why"><div className="container startup-why-grid"><div><span className="section-kicker">WHY WORK WITH US</span><h2>A useful first version, with room for what comes next.</h2><p>Good early decisions save time and make the work easier to understand. We start with your goals and the scope you can support today.</p><Link href="#startup-enquiry" className="text-link">Start a conversation <ArrowUpRight size={18}/></Link></div><div className="startup-why-list">{reasons.map(reason => <div key={reason}><CheckCircle2 size={20}/><span>{reason}</span></div>)}</div></div></section>

    <section className="section startup-process"><div className="container"><div className="section-center"><span className="section-kicker">OUR STARTUP PROCESS</span><h2>Clear steps from first chat to first version.</h2><p>We make the decisions visible, so you know what is being planned, built and quoted.</p></div><div className="startup-process-grid">{process.map((step, index) => <article key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section>

    <section className="section startup-projects"><div className="container"><div className="section-header"><div><span className="section-kicker">SELECTED WORK</span><h2>Digital Solutions<br/><span>We&apos;ve Built.</span></h2></div><p>Explore project stories and scope. Public website captures appear where available; other entries use clearly labelled interface studies.</p></div><div className="startup-project-grid">{selectedProjects.map(project => <article key={project.slug}><Link href={`/portfolio/${project.slug}`} className="startup-project-image"><ProjectVisual project={project}/></Link><div><span>{project.category}</span><h3><Link href={`/portfolio/${project.slug}`}>{project.name}</Link></h3><Link href={`/portfolio/${project.slug}`} className="text-link">View Project <ArrowUpRight size={16}/></Link></div></article>)}</div><div className="section-end"><Link href="/portfolio" className="button button-dark">Explore Our Portfolio <ArrowUpRight size={17}/></Link></div></div></section>

    <section className="section startup-faq"><div className="container startup-faq-grid"><div><span className="section-kicker">STARTUP FAQs</span><h2>Questions before you begin?</h2><p>Here are the practical details behind the starting packages. If your idea does not fit neatly into one, tell us what you are planning.</p><Link href="#startup-enquiry" className="text-link">Ask about your project <ArrowUpRight size={18}/></Link></div><div className="faq-list">{faqs.map(item => <details key={item.q}><summary><CircleHelp size={18}/>{item.q}<span className="faq-plus" aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div></div></section>

    <section id="startup-enquiry" className="section startup-enquiry"><div className="container startup-enquiry-grid"><div><span className="section-kicker">START THE CONVERSATION</span><h2>Tell Us About Your Business Idea.</h2><p>Even if you haven&apos;t figured out everything yet, that&apos;s okay. Tell us what you are planning, and we&apos;ll help you understand the next step.</p><div className="startup-enquiry-contact"><a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={21}/> Chat on WhatsApp <ExternalLink size={15}/></a><a href={`mailto:${contact.email}`}><Mail size={21}/> {contact.email}</a></div></div><div className="startup-enquiry-form"><h3>Let&apos;s plan the first step.</h3><EnquiryForm startup source="startups"/></div></div></section>

    <section className="startup-final"><div className="container startup-final-inner"><span className="section-kicker">A GOOD IDEA NEEDS A FIRST STEP</span><h2>Your Business Journey Doesn&apos;t Have to Start Big.</h2><p>Start with what you need today. We&apos;ll help you make the right decisions, build your digital foundation and explore the next steps when you&apos;re ready.</p><strong>You don&apos;t need everything figured out. You just need the right first step. Let&apos;s build it together.</strong><div className="hero-actions"><Link href="#startup-enquiry" className="button button-primary">Start Your Business Journey <ArrowRight size={17}/></Link><a href={whatsappUrl} className="button button-outline" target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/>Chat with Us on WhatsApp</a></div></div></section>
  </main>;
}
