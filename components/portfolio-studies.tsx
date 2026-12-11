import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, Bell, CalendarDays, ChevronRight, CircleCheck, CreditCard, FileText, Mail, Menu, MessageCircle, MoreHorizontal, Play, Plus, Search, ShoppingBag, SlidersHorizontal, Users, Video } from "lucide-react";
import type { Project } from "@/lib/portfolio";
import { PortfolioConcept } from "@/components/portfolio-concepts";

function Storefront() {
  const products = [
    { name: "Olive sofa", category: "Living room", price: "₹24,900", src: "/portfolio/study-assets/sofa.jpg" },
    { name: "Form vase", category: "Home accents", price: "₹1,490", src: "/portfolio/study-assets/vase.jpg" },
    { name: "Lounge chair", category: "Seating", price: "₹12,900", src: "/portfolio/study-assets/chair.jpg" },
  ];
  return <div className="study-store"><div className="study-store-promo">Explore considered furniture for contemporary living</div><div className="study-store-nav"><strong>FORM &amp; HOME<span>.</span></strong><nav>Shop <span>Collections</span> <span>Our story</span></nav><div><Search/><ShoppingBag/></div></div><div className="study-store-hero"><div><small>CONSIDERED LIVING</small><h3>Objects for the way you live.</h3><p>Browse a curated home collection.</p><b>Explore collection <ArrowRight/></b></div><div className="study-store-hero-photo"><Image src="/portfolio/study-assets/sofa.jpg" alt="Real furniture photograph used in a sample store design" width={600} height={400}/></div></div><div className="study-store-products"><div className="study-store-products-head"><strong>Featured pieces</strong><span>View all <ArrowRight/></span></div><div className="study-store-product-grid">{products.map(p=><div className="study-store-product" key={p.name}><Image src={p.src} alt={`${p.name} stock photograph in a sample storefront`} width={300} height={200}/><div><small>{p.category}</small><strong>{p.name}</strong><span>{p.price}</span></div></div>)}</div></div></div>;
}

function ResumeEditor() {
  return <div className="study-resume"><div className="study-app-top"><strong>ResumeCraft</strong><span>Untitled resume <ChevronRight/> Edit</span><b>Download PDF</b></div><div className="study-resume-layout"><aside><div className="study-step is-active">01 <span>Profile</span><CircleCheck/></div><div className="study-step">02 <span>Experience</span></div><div className="study-step">03 <span>Education</span></div><div className="study-step">04 <span>Skills</span></div><div className="study-step">05 <span>Template</span></div></aside><div className="study-resume-form"><small>STEP 01 / PROFILE</small><h3>Let&apos;s start with the basics.</h3><p>Your contact details sit at the top of your resume.</p><div className="study-form-row"><label>First name<strong>Alex</strong></label><label>Last name<strong>Morgan</strong></label></div><label>Email address<strong>alex.morgan@example.com</strong></label><label>Professional title<strong>Product Designer</strong></label><span className="study-next">Continue to experience <ArrowRight/></span></div><div className="study-resume-preview"><span>LIVE PREVIEW · SAMPLE DATA</span><div className="study-resume-paper"><h4>Alex Morgan</h4><small>PRODUCT DESIGNER</small><p>alex.morgan@example.com · Bengaluru, India</p><hr/><strong>PROFILE</strong><p>Designer focused on clear digital experiences and practical product decisions.</p><strong>EXPERIENCE</strong><p>Product design · Interface systems · Research</p><hr/><strong>EDUCATION</strong><p>Design and communication</p></div></div></div></div>;
}

function CareerSite() {
  return <div className="study-career"><div className="study-web-nav"><strong>u2nxt<span>.</span></strong><nav>Services <span>Our approach</span> <span>Resources</span></nav><b>Talk to us</b></div><div className="study-career-main"><div><small>CAREER SUPPORT</small><h3>Make your next career move with clarity.</h3><p>Resume writing, ATS guidance and practical career support in one place.</p><b>Explore services <ArrowRight/></b></div><div className="study-career-side"><span>START WITH WHAT YOU NEED</span><div><FileText/><strong>Resume writing</strong><ChevronRight/></div><div><Search/><strong>ATS review</strong><ChevronRight/></div><div><MessageCircle/><strong>Career guidance</strong><ChevronRight/></div></div></div><div className="study-career-bottom"><span>01 / Understand your goal</span><span>02 / Shape the story</span><span>03 / Prepare your next step</span></div></div>;
}

function ConstructionSite() {
  return <div className="study-construction"><div className="study-web-nav"><strong>PR <span>CONSTRUCTIONS</span></strong><nav>Home <span>About</span> <span>Services</span> <span>Contact</span></nav><b>Enquire now</b></div><div className="study-construction-main"><div><small>CONSTRUCTION &amp; PROJECT SERVICES</small><h3>Built on thoughtful planning.</h3><p>From planning to completion, discover our construction services and start a project conversation.</p><b>Explore services <ArrowRight/></b></div><div className="study-construction-photo"><div className="study-construction-lines"><i/><i/><i/><i/><i/></div><span>PROJECT PRESENTATION AREA</span></div></div><div className="study-construction-bottom"><span>Company overview</span><span>Service details</span><span>Project enquiry</span></div></div>;
}

function BillingWorkspace() {
  const rows = [["INV-001", "Sample customer A", "12 Dec 2026", "₹12,500", "Draft"], ["INV-002", "Sample customer B", "10 Dec 2026", "₹8,750", "Review"], ["INV-003", "Sample customer C", "08 Dec 2026", "₹5,200", "Draft"]];
  return <div className="study-workspace study-billing"><aside><strong>ledger<span>.</span></strong><small>WORKSPACE</small><div className="is-active">▦ <span>Overview</span></div><div>▤ <span>Invoices</span></div><div>▣ <span>Customers</span></div><div>▥ <span>Reports</span></div></aside><main><header><div><small>BILLING WORKSPACE / SAMPLE DATA</small><h3>Invoices</h3></div><b><Plus/> New invoice</b></header><div className="study-billing-stats"><div><small>Draft invoices</small><strong>03</strong><span>Waiting to be sent</span></div><div><small>For review</small><strong>01</strong><span>Needs a final check</span></div><div><small>Customer records</small><strong>12</strong><span>Organised in one place</span></div></div><div className="study-table"><div className="study-table-head"><strong>Recent invoices</strong><span>Filter <SlidersHorizontal/></span></div><div className="study-table-colheads"><span>NUMBER</span><span>CUSTOMER</span><span>DATE</span><span>AMOUNT</span><span>STATUS</span></div>{rows.map(row=><div className="study-table-row" key={row[0]}>{row.map(cell=><span key={cell}>{cell}</span>)}</div>)}</div></main></div>;
}

function CrmWorkspace() {
  const lanes = [{name:"New enquiries",items:["Website redesign","Service enquiry"]},{name:"In discussion",items:["Product planning","Content workflow"]},{name:"Proposal",items:["CRM setup","Support scope"]}];
  return <div className="study-workspace study-crm"><aside><strong>workspace<span>.</span></strong><small>BUSINESS TOOLS</small><div className="is-active">▦ <span>Pipeline</span></div><div>▣ <span>Customers</span></div><div>▤ <span>Content</span></div><div>▥ <span>Settings</span></div></aside><main><header><div><small>CRM / SAMPLE RECORDS</small><h3>Customer pipeline</h3></div><b><Plus/> New record</b></header><div className="study-crm-toolbar"><span><Search/> Search records</span><span>All owners <ChevronRight/></span><span>Current view <ChevronRight/></span></div><div className="study-crm-lanes">{lanes.map((lane,i)=><div className="study-crm-lane" key={lane.name}><strong><i/> {lane.name} <small>0{lane.items.length}</small></strong>{lane.items.map((item,j)=><div key={item}><small>DEMO-{i+1}{j+1}</small><b>{item}</b><span>Next step: review brief <ArrowRight/></span></div>)}</div>)}</div></main></div>;
}

function MailFlowWorkspace() {
  return <div className="study-workspace study-mailflow"><aside><strong>MailFlow</strong><small>DESKTOP WORKSPACE</small><div className="is-active"><Mail/> <span>Workflows</span></div><div><FileText/> <span>Templates</span></div><div><Bell/> <span>Activity</span></div><div><Users/> <span>Contacts</span></div></aside><main><header><div><small>EMAIL AUTOMATION / UI PREVIEW</small><h3>Build a workflow</h3></div><b><Plus/> New workflow</b></header><div className="study-mailflow-stage"><div className="study-mailflow-steps"><div><small>01 · TRIGGER</small><strong>When a new email arrives</strong><span>Choose a connected account and conditions.</span></div><i/><div><small>02 · ACTION</small><strong>Prepare a response</strong><span>Use a template with the right context.</span></div><i/><div><small>03 · REVIEW</small><strong>Check before sending</strong><span>Keep a person in control of the final step.</span></div></div><aside><strong>Workflow details</strong><span>Name</span><b>New enquiry response</b><span>Account</span><b>Connect an account</b><span>Status</span><b>Draft</b></aside></div></main></div>;
}

function Phone({ children, title, dark = false }: { children: ReactNode; title: string; dark?: boolean }) {
  return <div className={`study-phone ${dark ? "is-dark" : ""}`}><div className="study-phone-status">9:41 <span>●●●  ▰</span></div><div className="study-phone-content">{children}</div><div className="study-phone-nav"><span>⌂</span><span>▤</span><span>♡</span><span>☻</span></div><span className="study-phone-title">{title}</span></div>;
}

function LumoMobile() {
  return <div className="study-lumo-scene">
    <div className="study-lumo-copy"><small>LUMOMEET / MOBILE INTERFACE</small><h3>Meet from anywhere.</h3><p>Home, meetings and contacts shown in a UI preview based on screens shared by the project owner.</p><div><span>Video calls</span><span>Scheduling</span><span>Contacts</span></div></div>
    <div className="study-lumo-phones">
      <div className="study-lumo-phone"><div className="study-lumo-status">10:23 <span>▴ ▣ 82%</span></div><div className="study-lumo-brand"><Video/> <b>LumoMeet</b></div><h4>Hi Sairam,</h4><p>Start or join a meeting in seconds</p><div className="study-lumo-actions"><div className="active"><Video/><strong>New Meeting</strong></div><div><Users/><strong>Join Meeting</strong></div><div><CalendarDays/><strong>Schedule</strong></div><div><Play/><strong>Share Screen</strong></div></div><h5>Recent Meetings</h5><div className="study-lumo-meeting"><span>◉</span><div><b>Team Sync</b><small>Today, 10:00 AM · 30 min</small></div></div><div className="study-lumo-meeting"><span>◉</span><div><b>Project Review</b><small>Today, 4:00 PM · 45 min</small></div></div><div className="study-lumo-bottom"><span>⌂</span><span>▦</span><span>♙</span><span>⚙</span></div></div>
      <div className="study-lumo-phone study-lumo-phone-second"><div className="study-lumo-status">10:23 <span>▴ ▣ 82%</span></div><div className="study-lumo-brand"><Video/> <b>LumoMeet</b></div><h4>Meetings</h4><p>Manage upcoming and past meetings</p><div className="study-lumo-tabs"><b>Upcoming</b><span>Past</span><span>Recordings</span></div><div className="study-lumo-meeting"><span>▦</span><div><b>Team Sync</b><small>Today, 10:00 AM · 30 min</small><small>Meeting ID: 764 382 910</small></div></div><div className="study-lumo-meeting"><span>▦</span><div><b>Project Review</b><small>Today, 4:00 PM · 45 min</small><small>Meeting ID: 891 234 556</small></div></div><div className="study-lumo-schedule">+ Schedule Meeting</div><div className="study-lumo-bottom"><span>⌂</span><span>▦</span><span>♙</span><span>⚙</span></div></div>
    </div>
  </div>;
}

function RestaurantApp() {
  return <div className="study-mobile-scene study-restaurant"><div className="study-mobile-copy"><small>VENUE DISCOVERY · CONCEPT</small><h3>Find a place that fits the plan.</h3><p>Sample mobile flows for exploring nearby places and comparing options.</p><div><span>Discover</span><span>Filter</span><span>Save</span></div></div><div className="study-mobile-phones"><Phone title="DISCOVER"><strong>Where to next?</strong><span className="study-phone-search"><Search/> Search restaurants</span><div className="study-venue-map"><i/><i/><i/><i/></div><small>NEARBY PICKS</small><div className="study-venue-row"><b>Garden café</b><span>Café · Nearby</span></div><div className="study-venue-row"><b>Harbour table</b><span>Dining · Nearby</span></div></Phone><Phone title="VENUE"><strong>Garden café</strong><div className="study-venue-cover">A PLACE TO MEET</div><small>CAFÉ · SAMPLE LISTING</small><p>Opening details, menu and directions in one place.</p><span className="study-phone-button">Save this place</span></Phone></div></div>;
}

function StreamingApp() {
  return <div className="study-mobile-scene study-stream"><div className="study-mobile-copy"><small>LIVE VIDEO · CONCEPT</small><h3>A clearer way to watch and share.</h3><p>Sample views for browsing a stream and preparing a broadcast.</p><div><span>Discover</span><span>Watch</span><span>Go live</span></div></div><div className="study-mobile-phones"><Phone title="DISCOVER" dark><strong>Live now</strong><span className="study-phone-search"><Search/> Search streams</span><div className="study-stream-feature"><span>● LIVE</span><b>Creative session</b><small>Sample broadcast preview</small></div><div className="study-venue-row"><b>Browse categories</b><span>Explore more →</span></div></Phone><Phone title="BROADCAST" dark><strong>Start a stream</strong><div className="study-stream-preview"><Video/></div><small>SETUP</small><p>Add a title, choose your audience and check your camera.</p><span className="study-phone-button">Continue setup</span></Phone></div></div>;
}

function TechnicalDiagram({ type }: { type: "lumo" | "wynn" }) {
  const lumo = type === "lumo";
  const nodes = lumo ? ["Mobile client", "Call session service", "Signalling", "App data"] : ["Application", "Build artefact", "Release pipeline", "Production host"];
  return <div className={`study-technical ${lumo ? "study-technical-lumo" : "study-technical-wynn"}`}><div className="study-technical-head"><div><small>{lumo ? "COMMUNICATION SERVICES" : "DEPLOYMENT INFRASTRUCTURE"}</small><h3>{lumo ? "Behind the video call." : "From build to production."}</h3></div><span>{lumo ? "SYSTEM SCOPE" : "RELEASE SCOPE"}</span></div><div className="study-technical-body"><div className="study-technical-flow">{nodes.map((node,i)=><div key={node}><small>0{i+1}</small><strong>{node}</strong><span>{lumo ? ["User experience","Session coordination","Connection events","Service records"][i] : ["Backend service","Versioned output","Deployment steps","Runtime checks"][i]}</span></div>)}</div><div className="study-technical-footer"><span><CircleCheck/> Scope illustration based on supplied project details</span><span>{lumo ? "No private infrastructure shown" : "No redesign claim"}</span></div></div></div>;
}

export function PortfolioStudy({ project, detail }: { project: Project; detail: boolean }) {
  const visual = project.conceptOnly ? <PortfolioConcept slug={project.slug}/> : (() => {
    switch (project.slug) {
      case "ecommerce-websites": return <Storefront/>;
      case "resumecraft": return <ResumeEditor/>;
      case "u2nxt": return <CareerSite/>;
      case "pr-constructions": return <ConstructionSite/>;
      case "billing-software": return <BillingWorkspace/>;
      case "custom-crm-cms": return <CrmWorkspace/>;
      case "mailflow": return <MailFlowWorkspace/>;
      case "restaurant-matching-app": return <RestaurantApp/>;
      case "lumo-mobile": return <LumoMobile/>;
      case "live-streaming-platform": return <StreamingApp/>;
      case "lumo-backend": return <TechnicalDiagram type="lumo"/>;
      case "wynn-palace": return <TechnicalDiagram type="wynn"/>;
      default: return <div className="study-unavailable"><Menu/><strong>{project.name}</strong><span>Visual study pending verified project material</span></div>;
    }
  })();
  const technical = ["wynn-palace", "lumo-backend"].includes(project.slug);
  const label = technical ? "Scope diagram" : project.conceptOnly ? "Product concept" : "UI preview";
  const description = technical ? "scope diagram based on supplied project details" : project.conceptOnly ? "original product concept with sample content, not a released client product" : "UI preview based on supplied project scope, not a released product screenshot";
  return <div className={`portfolio-study portfolio-study--${project.slug}${detail ? " portfolio-study--detail" : ""}`} aria-label={`${project.name}: ${description}`}><span className="portfolio-study-label">{label}</span><div className="portfolio-study-canvas">{visual}</div></div>;
}
